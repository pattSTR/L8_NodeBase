// Импортируем нашу функцию сортировки из папки modules
const sortStrings = require('./modules/string-sorter.js');

// Создаем тестовый массив строк с пробелами
const names = [
    ' Анна ',
    'Виктор',
    '  Григорий',
    'Борис'
];

console.log('Исходный массив:', names);

// Сортируем массив с помощью нашей функции
const sortedNames = sortStrings(names);

console.log('Отсортированный массив:', sortedNames);
