const os = require('os');

function getSystemInfo() {
    console.log('\n--- Информация о системе ---');
    console.log('Платформа:', os.platform());
    console.log('Свободная память (GB):', (os.freemem() / 1024 / 1024 / 1024).toFixed(2));
    console.log('Главная директория:', os.homedir());
    console.log('Имя хоста:', os.hostname());
    
    const networkInterfaces = os.networkInterfaces();
    console.log('Сетевые интерфейсы:');
    for (const interfaceName in networkInterfaces) {
        const interfaceInfo = networkInterfaces[interfaceName];
        for (const info of interfaceInfo) {
            if (!info.internal) {
                console.log(`  - ${interfaceName}: ${info.address}`);
            }
        }
    }
    console.log('---------------------------');
}

function checkMemory() {
    const freeMemoryGB = os.freemem() / 1024 / 1024 / 1024;
    if (freeMemoryGB > 4) {
        console.log(`\n✅ Свободной памяти достаточно: ${freeMemoryGB.toFixed(2)} GB`);
    } else {
        console.log(`\n❌ Мало свободной памяти: всего ${freeMemoryGB.toFixed(2)} GB`);
    }
}

function runWithAdminAccess(callback) {
    if (process.env.MODE === 'admin') {
        console.log('\nРежим доступа: admin. Выполняю функцию...');
        callback();
    } else {
        console.log('\nДоступ запрещен. Требуется режим admin.');
    }
}

module.exports = {
    getSystemInfo,
    checkMemory,
    runWithAdminAccess
};
