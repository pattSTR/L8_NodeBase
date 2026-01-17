const fs = require('fs');
const path = require('path');

// --- СИНХРОННЫЕ ВАРИАНТЫ (блокируют выполнение программы) ---

// Функция записи в файл
function writeFileSync(filePath, content) {
    try {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`[Синхронно] Файл ${filePath} успешно записан.`);
    } catch (err) {
        console.error(`[Синхронно] Ошибка записи файла ${filePath}:`, err);
    }
}

// Функция чтения из файла
function readFileSync(filePath) {
    try {
        const data = fs.readFileSync(filePath, 'utf8');
        console.log(`[Синхронно] Содержимое файла ${filePath}:`);
        console.log(data);
        return data;
    } catch (err) {
        console.error(`[Синхронно] Ошибка чтения файла ${filePath}:`, err);
        return null;
    }
}

// Функция копирования файла
function copyFileSync(sourcePath, destinationPath) {
    try {
        fs.copyFileSync(sourcePath, destinationPath);
        console.log(`[Синхронно] Файл ${sourcePath} скопирован в ${destinationPath}`);
    } catch (err) {
        console.error(`[Синхронно] Ошибка копирования файла:`, err);
    }
}


// --- АСИНХРОННЫЕ ВАРИАНТЫ (не блокируют выполнение программы) ---

// Функция записи в файл
function writeFileAsync(filePath, content) {
    fs.writeFile(filePath, content, 'utf8', (err) => {
        if (err) {
            console.error(`[Асинхронно] Ошибка записи файла ${filePath}:`, err);
        } else {
            console.log(`[Асинхронно] Файл ${filePath} успешно записан.`);
        }
    });
}

// Функция чтения из файла
function readFileAsync(filePath) {
    fs.readFile(filePath, 'utf8', (err, data) => {
        if (err) {
            console.error(`[Асинхронно] Ошибка чтения файла ${filePath}:`, err);
        } else {
            console.log(`[Асинхронно] Содержимое файла ${filePath}:`);
            console.log(data);
        }
    });
}

// Экспортируем все функции
module.exports = {
    writeFileSync,
    readFileSync,
    copyFileSync,
    writeFileAsync,
    readFileAsync
};
