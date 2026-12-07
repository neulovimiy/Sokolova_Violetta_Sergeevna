// Запуск: node tests/test_ranking.js
const assert = require('assert');
const dirs = require('../src/data/directions.json');
const { rank, examSum, admissionChance } = require('../src/ranking.js');

// 1. Направление недоступно без обязательного предмета
assert.strictEqual(examSum(dirs.find(d => d.code === '37.03.01'), { rus: 80, math: 80 }), null);
// 2. Сумма берётся по лучшему предмету по выбору
assert.strictEqual(examSum(dirs[0], { math: 80, rus: 85, inf: 90, soc: 70 }), 255);
// 3. Шанс 50 % при сумме, равной проходному баллу
assert.ok(Math.abs(admissionChance(240, 240) - 0.5) < 1e-9);
// 4. Абитуриент-«айтишник» получает ИТ-направление на первом месте
const r = rank(dirs, { scores: { math: 82, rus: 88, inf: 90 }, interests: { it: 5, econ: 2, people: 1, art: 1, nature: 2 } });
assert.ok(['09.03.03', '09.03.01', '01.03.02'].includes(r[0].code), 'первым должно быть ИТ-направление');
// 5. Гуманитарий без математики не получает направлений, требующих математику
const h = rank(dirs, { scores: { rus: 90, soc: 85, hist: 80, eng: 75 }, interests: { it: 1, econ: 2, people: 5, art: 4, nature: 1 } });
assert.ok(h.every(x => !['09.03.03', '38.03.01'].includes(x.code)));
console.log('Все тесты пройдены:', 5);
