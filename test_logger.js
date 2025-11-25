const KeyboardLogger = require('./keyboardLogger');

console.log('Testing Keyboard Logger...');
console.log('This will test the fixed version without duplicates.');
console.log('Press some keys and check if duplicates are eliminated.');
console.log('Press CTRL+C to stop.');

const logger = new KeyboardLogger('test_log.txt');
logger.start();