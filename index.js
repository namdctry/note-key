#!/usr/bin/env node

const KeyboardLogger = require('./keyboardLogger');
const path = require('path');
const fs = require('fs');

class KeyboardLoggerApp {
    constructor() {
        this.logger = null;
        this.setupSignalHandlers();
    }

    setupSignalHandlers() {
        // Xử lý các tín hiệu hệ thống
        process.on('SIGTERM', () => {
            console.log('\nReceived SIGTERM, stopping logger...');
            if (this.logger) {
                this.logger.stop();
            }
        });

        process.on('SIGBREAK', () => {
            console.log('\nReceived SIGBREAK, stopping logger...');
            if (this.logger) {
                this.logger.stop();
            }
        });
    }

    parseArguments() {
        const args = process.argv.slice(2);
        const options = {
            logFile: 'keystrokes.txt',
            showHelp: false
        };

        for (let i = 0; i < args.length; i++) {
            const arg = args[i];
            
            switch (arg) {
                case '-f':
                case '--file':
                    if (i + 1 < args.length) {
                        options.logFile = args[i + 1];
                        i++;
                    }
                    break;
                case '-h':
                case '--help':
                    options.showHelp = true;
                    break;
                default:
                    if (!arg.startsWith('-') && i === 0) {
                        options.logFile = arg;
                    }
                    break;
            }
        }

        return options;
    }

    showHelp() {
        console.log(`
╔══════════════════════════════════════════════════════════════╗
║                    KEYBOARD LOGGER                           ║
║           Ghi lại tất cả các thao tác trên bàn phím          ║
╚══════════════════════════════════════════════════════════════╝

CÁCH SỬ DỤNG:
    node index.js [tên_file]              # Bắt đầu ghi lại phím
    node index.js -f <tên_file>           # Ghi lại vào file chỉ định
    node index.js --help                  # Hiển thị trợ giúp

THAM SỐ:
    -f, --file    Tên file log (mặc định: keystrokes.txt)
    -h, --help    Hiển thị thông tin trợ giúp

VÍ DỤ:
    node index.js                                    # Ghi vào keystrokes.txt
    node index.js mylog.txt                          # Ghi vào mylog.txt
    node index.js -f logs/keyboard_$(date).txt       # Ghi vào file có đường dẫn

ĐIỀU KHIỂN:
    • Nhấn CTRL+C để dừng ghi lại
    • Tất cả các phím sẽ được ghi lại theo thời gian thực
    • File log sẽ được cập nhật sau mỗi 10 phím nhấn

LƯU Ý QUAN TRỌNG:
    • Chương trình cần quyền Administrator để ghi lại phím toàn cục
    • Hãy chạy cmd/PowerShell với quyền Administrator
    • Chỉ sử dụng cho mục đích hợp pháp và giáo dục

CẤU TRÚC FILE LOG:
    [YYYY-MM-DD HH:mm:ss.SSS] ACTION: KEY_NAME
    
    Ví dụ:
    [2024-01-15 10:30:45.123] PRESSED: A
    [2024-01-15 10:30:45.156] RELEASED: A
    [2024-01-15 10:30:45.234] PRESSED: SPACE

TÁC GIẢ: Keyboard Logger v1.0.0
        `);
    }

    checkPrerequisites() {
        // Kiểm tra xem đang chạy trên Windows hay không
        const platform = process.platform;
        if (platform !== 'win32') {
            console.log('⚠️  WARNING: This program is optimized for Windows.');
            console.log('   On other platforms, you may need additional setup.');
        }

        // Kiểm tra quyền administrator (chỉ trên Windows)
        if (platform === 'win32') {
            try {
                // Thử ghi vào thư mục Windows để kiểm tra quyền admin
                const testPath = path.join(process.env.WINDIR || 'C:\\Windows', 'temp_admin_test.txt');
                fs.writeFileSync(testPath, 'test');
                fs.unlinkSync(testPath);
            } catch (error) {
                console.log('⚠️  WARNING: Administrator privileges may be required.');
                console.log('   Please run this program as Administrator for best results.');
                console.log('   Right-click cmd/PowerShell and select "Run as administrator"\n');
            }
        }
    }

    start(options) {
        if (options.showHelp) {
            this.showHelp();
            return;
        }

        // Hiển thị thông tin khởi động
        console.log('╔══════════════════════════════════════════════════════════════╗');
        console.log('║                    KEYBOARD LOGGER                           ║');
        console.log('║           Bắt đầu ghi lại các thao tác trên bàn phím         ║');
        console.log('╚══════════════════════════════════════════════════════════════╝');
        console.log('');

        // Kiểm tra các điều kiện tiên quyết
        this.checkPrerequisites();

        // Tạo logger
        try {
            this.logger = new KeyboardLogger(options.logFile);
            
            // Hiển thị thông tin
            console.log('📁 File log:', path.resolve(options.logFile));
            console.log('⏰ Thời gian bắt đầu:', new Date().toLocaleString('vi-VN'));
            console.log('🔧 Buffer size: 10 keystrokes');
            console.log('');
            
            // Bắt đầu ghi lại
            this.logger.start();
            
        } catch (error) {
            console.error('❌ Lỗi khi khởi tạo keyboard logger:', error.message);
            console.error('');
            console.error('Các giải pháp có thể:');
            console.error('1. Chạy chương trình với quyền Administrator');
            console.error('2. Kiểm tra xem có chương trình khác đang sử dụng keyboard không');
            console.error('3. Cài đặt lại các dependencies: npm install');
            console.error('');
            process.exit(1);
        }
    }
}

// Chạy ứng dụng
if (require.main === module) {
    const app = new KeyboardLoggerApp();
    const options = app.parseArguments();
    app.start(options);
}

module.exports = KeyboardLoggerApp;