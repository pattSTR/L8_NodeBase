// Функция, которая сортирует массив строк, игнорируя пробелы
function sortStringsIgnoringSpaces(arr) {
    return arr.sort((a, b) => {
        // Убираем пробелы перед сравнением
        const aTrimmed = a.replace(/\s+/g, '');
        const bTrimmed = b.replace(/\s+/g, '');
        return aTrimmed.localeCompare(bTrimmed);
    });
}

// Экспортируем функцию, чтобы ее можно было использовать в других файлах
module.exports = sortStringsIgnoringSpaces;
