require('dotenv').config();

const name = process.env.NAME;
const surname = process.env.SURNAME;
const group = process.env.GROUP;
const listNumber = process.env.LIST_NUMBER;

console.log('--- Информация о студенте ---');
console.log(`Имя: ${name}`);
console.log(`Фамилия: ${surname}`);
console.log(`Группа: ${group}`);
console.log(`Номер по списку: ${listNumber}`);
console.log('-----------------------------');

// Подключаем наш модуль os
const osModule = require('./os/index.js');

// Проверяем работу функций
osModule.checkMemory();
osModule.runWithAdminAccess(osModule.getSystemInfo);
// Подключаем наш модуль для работы с файлами
const fsModule = require('./fs_operations/index.js');

console.log('\n--- Тестирование файловой системы ---');

// Создадим тестовый файл для работы
const testFile = './test.txt';
const testCopyFile = './test-copy.txt';

// 1. Запишем что-то в файл (синхронно)
fsModule.writeFileSync(testFile, 'Привет, мир! Это синхронная запись.');

// 2. Прочитаем файл (синхронно)
fsModule.readFileSync(testFile);

// 3. Скопируем файл (синхронно)
fsModule.copyFileSync(testFile, testCopyFile);

// 4. Запишем что-то в файл (асинхронно)
fsModule.writeFileAsync(testFile, 'А это уже асинхронная запись.');

// 5. Прочитаем файл (асинхронно)
fsModule.readFileAsync(testFile);

console.log('--- Конец тестирования файловой системы ---');