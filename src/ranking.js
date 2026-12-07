/**
 * Модуль ранжирования направлений обучения (ядро системы поддержки решений).
 * Метод: взвешенная сумма нормированных критериев с проверкой допустимости.
 */
const SUBJECTS = {
  math: 'Математика (профиль)', rus: 'Русский язык', inf: 'Информатика', phys: 'Физика',
  soc: 'Обществознание', hist: 'История', eng: 'Иностранный язык', bio: 'Биология', chem: 'Химия'
};
const INTERESTS = { it: 'Техника и ИТ', econ: 'Экономика и управление', people: 'Работа с людьми', art: 'Творчество', nature: 'Естественные науки' };
const MIN_SCORE = 40; // условный минимальный балл ЕГЭ по предмету

/** Сумма баллов по трём предметам направления или null, если направление недоступно. */
function examSum(dir, scores) {
  let sum = 0;
  for (const s of dir.exams.required) {
    if (!(scores[s] >= MIN_SCORE)) return null;
    sum += scores[s];
  }
  const choice = dir.exams.choice.map(s => scores[s] || 0).filter(v => v >= MIN_SCORE);
  if (!choice.length) return null;
  return sum + Math.max(...choice);
}

/** Шанс поступления: 0..1, логистическая функция от разницы с проходным баллом. */
function admissionChance(sum, pass) {
  return 1 / (1 + Math.exp(-(sum - pass) / 8));
}

/** Соответствие интересам: косинусная мера между профилем абитуриента и направления. */
function interestMatch(user, profile) {
  const keys = Object.keys(INTERESTS);
  let dot = 0, a = 0, b = 0;
  for (const k of keys) { dot += (user[k] || 0) * profile[k]; a += (user[k] || 0) ** 2; b += profile[k] ** 2; }
  return a && b ? dot / Math.sqrt(a * b) : 0;
}

/**
 * Ранжирование.
 * @param dirs   справочник направлений
 * @param input  { scores: {math: 78, ...}, interests: {it: 5, ...}, weights: {chance, interest, demand, budget} }
 */
function rank(dirs, input) {
  const w = Object.assign({ chance: 0.4, interest: 0.35, demand: 0.15, budget: 0.10 }, input.weights || {});
  const total = w.chance + w.interest + w.demand + w.budget;
  const maxBudget = Math.max(...dirs.map(d => d.budget));
  const out = [];
  for (const d of dirs) {
    const sum = examSum(d, input.scores);
    if (sum === null) continue;
    const c = admissionChance(sum, d.pass);
    const i = interestMatch(input.interests, d.profile);
    const dm = d.demand / 5;
    const bg = d.budget / maxBudget;
    const score = (w.chance * c + w.interest * i + w.demand * dm + w.budget * bg) / total;
    out.push({ code: d.code, name: d.name, sum, pass: d.pass, chance: c, interest: i, score,
      why: `сумма ЕГЭ ${sum} при проходном ${d.pass}; соответствие интересам ${(i * 100).toFixed(0)} %` });
  }
  return out.sort((x, y) => y.score - x.score);
}

if (typeof module !== 'undefined') module.exports = { rank, examSum, admissionChance, interestMatch, SUBJECTS, INTERESTS };
