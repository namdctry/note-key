const k = require('node-global-key-listener');

console.log('Starting key debug...');

const listener = new k.GlobalKeyboardListener();

let eventCount = 0;

listener.addListener((key, down) => {
    eventCount++;
    const timestamp = new Date().toISOString();
    
    console.log(`[${timestamp}] Event #${eventCount}:`);
    console.log(`  Key:`, key);
    console.log(`  Key type:`, typeof key);
    console.log(`  Down:`, down);
    console.log(`  Key string:`, JSON.stringify(key));
    console.log('---');
    
    // Dừng sau 50 sự kiện để tránh spam
    if (eventCount >= 50) {
        console.log('Stopping debug after 50 events...');
        listener.kill();
        process.exit(0);
    }
});

console.log('Press some keys... Debug will stop after 50 events.');
console.log('Press CTRL+C to stop early.');

process.on('SIGINT', () => {
    console.log('\nStopping debug...');
    listener.kill();
    process.exit(0);
});