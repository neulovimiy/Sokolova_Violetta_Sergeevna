// Формирует src/data/directions.js (для браузера) из src/data/directions.json. Запуск: node scripts/build_data.js
const fs = require('fs');
const path = require('path');
const dir = path.join(__dirname, '..', 'src', 'data');
const json = fs.readFileSync(path.join(dir, 'directions.json'), 'utf8');
JSON.parse(json); // проверка корректности
fs.writeFileSync(path.join(dir, 'directions.js'), '// Сгенерировано из directions.json (демонстрационные данные)\nwindow.DIRS = ' + json.trim() + ';\n');
console.log('directions.js обновлён');
