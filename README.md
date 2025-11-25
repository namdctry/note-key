# 🎹 Keyboard Logger

Chương trình ghi lại tất cả các thao tác trên bàn phím global và lưu vào file text.

## 🚀 Cài đặt

### Yêu cầu hệ thống
- Node.js >= 14.0.0
- Hệ điều hành Windows (tối ưu nhất)
- Quyền Administrator (khuyến nghị)

### Các bước cài đặt

1. **Clone hoặc tải về dự án**
   ```bash
   git clone <repository-url>
   cd keyboard-logger
   ```

2. **Cài đặt dependencies**
   ```bash
   npm install
   ```

## 📖 Hướng dẫn sử dụng

### Cách 1: Sử dụng file hiện có
```bash
node index.js
```

### Cách 2: Chỉ định file log riêng
```bash
node index.js my_custom_log.txt
```

### Cách 3: Sử dụng tham số
```bash
node index.js -f logs/keystrokes.txt
```

### Xem trợ giúp
```bash
node index.js --help
```

## ⚙️ Các tham số dòng lệnh

| Tham số | Mô tả | Ví dụ |
|---------|--------|-------|
| `-f, --file` | Chỉ định tên file log | `node index.js -f log.txt` |
| `-h, --help` | Hiển thị trợ giúp | `node index.js --help` |
| `[filename]` | File log (không cần tham số) | `node index.js mylog.txt` |

## 🛠️ Chạy với quyền Administrator

### Trên Windows
1. **Mở Command Prompt với quyền Admin:**
   - Nhấn `Win + X`
   - Chọn "Command Prompt (Admin)" hoặc "Windows PowerShell (Admin)"

2. **Di chuyển đến thư mục dự án:**
   ```cmd
   cd d:\nottttttteee
   ```

3. **Chạy chương trình:**
   ```cmd
   node index.js
   ```

### Trên Linux/Mac
```bash
sudo node index.js
```

## 📝 Cấu trúc file log

File log có định dạng như sau:

```
=== KEYBOARD LOG STARTED ===
Timestamp: 2024-01-15 10:30:00

[2024-01-15 10:30:45.123] PRESSED: A
[2024-01-15 10:30:45.156] RELEASED: A
[2024-01-15 10:30:45.234] PRESSED: SPACE
[2024-01-15 10:30:45.267] PRESSED: H
[2024-01-15 10:30:45.289] RELEASED: H
[2024-01-15 10:30:45.312] PRESSED: E
[2024-01-15 10:30:45.334] RELEASED: E
[2024-01-15 10:30:45.356] PRESSED: L
[2024-01-15 10:30:45.378] RELEASED: L
[2024-01-15 10:30:45.401] PRESSED: L
[2024-01-15 10:30:45.423] RELEASED: L
[2024-01-15 10:30:45.445] PRESSED: O
[2024-01-15 10:30:45.467] RELEASED: O

=== KEYBOARD LOG STOPPED ===
Timestamp: 2024-01-15 10:35:00
```

## 🎮 Điều khiển chương trình

### Bắt đầu ghi lại
- Chạy lệnh `node index.js`
- Chương trình sẽ tự động bắt đầu ghi lại tất cả các phím

### Dừng ghi lại
- Nhấn `CTRL + C` để dừng chương trình một cách an toàn
- Chương trình sẽ tự động ghi tất cả dữ liệu còn lại vào file log trước khi thoát

## 🔧 Tính năng

- **Global Keyboard Listening**: Ghi lại tất cả các phím trên hệ thống
- **Real-time Logging**: Ghi dữ liệu theo thời gian thực
- **Buffered Writing**: Tối ưu hiệu suất với buffer 10 phím
- **Timestamp Logging**: Ghi lại thời gian chính xác đến mili giây
- **Key Name Mapping**: Chuyển đổi mã phím thành tên dễ đọc
- **Safe Shutdown**: Dừng an toàn và lưu tất cả dữ liệu
- **Custom Log File**: Cho phép chỉ định file log tùy chỉnh

## 📋 Các phím được hỗ trợ

- **Chữ cái**: A-Z
- **Số**: 0-9
- **Phím chức năng**: F1-F12
- **Phím điều khiển**: Enter, Space, Tab, Escape
- **Phím mũi tên**: Left, Right, Up, Down
- **Phím chỉnh sửa**: Backspace, Delete, Insert, Home, End
- **Phím đặc biệt**: Shift, Ctrl, Alt, Win, Menu
- **Phím lock**: Caps Lock, Num Lock, Scroll Lock

## 🚨 Lưu ý quan trọng

### Về quyền và tính hợp pháp
- **Chỉ sử dụng cho mục đích hợp pháp**: Giám sát hệ thống của chính bạn, giáo dục, hoặc nghiên cứu
- **Không sử dụng để theo dõi người khác mà không có sự đồng ý**
- **Kiểm tra laws và regulations của quốc gia bạn trước khi sử dụng**

### Về kỹ thuật
- **Quyền Administrator**: Cần thiết để lắng nghe phím toàn cục
- **Hiệu suất**: Chương trình được tối ưu để không ảnh hưởng đến hệ thống
- **Bảo mật**: File log chứa thông tin nhạy cảm, hãy bảo vệ kỹ
- **Storage**: File log có thể lớn nhanh, hãy quản lý không gian lưu trữ

## 🔍 Gỡ lỗi

### Lỗi thường gặp

1. **"Access Denied" hoặc "Permission Denied"**
   - **Giải pháp**: Chạy chương trình với quyền Administrator

2. **"Module not found"**
   - **Giải pháp**: Chạy `npm install` để cài đặt dependencies

3. **"Cannot read property of undefined"**
   - **Giải pháp**: Kiểm tra phiên bản Node.js và cập nhật nếu cần

4. **Chương trình không ghi lại phím**
   - **Giải pháp**: 
     - Chạy với quyền Administrator
     - Kiểm tra xem có chương trình antivirus đang chặn không
     - Khởi động lại Command Prompt với quyền Admin

### Kiểm tra hoạt động
```bash
# Kiểm tra phiên bản Node.js
node --version

# Kiểm tra dependencies đã cài đặt chưa
npm list

# Chạy với thông tin debug
DEBUG=* node index.js
```

## 📊 Thông tin hiệu suất

- **Memory Usage**: ~10-20 MB
- **CPU Usage**: <1% khi idle
- **Disk I/O**: Ghi batch mỗi 10 phím
- **Latency**: <1ms cho mỗi phím

## 🔄 Scripts hữu ích

### Script khởi động nhanh (start.bat)
```batch
@echo off
echo Starting Keyboard Logger...
cd /d "%~dp0"
node index.js
pause
```

### Script khởi động với Admin (start_admin.bat)
```batch
@echo off
echo Requesting Administrator privileges...
powershell -Command "Start-Process cmd -ArgumentList '/c cd /d \"%~dp0\" && node index.js' -Verb RunAs"
```

### Script dọn dẹp log (cleanup.sh)
```bash
#!/bin/bash
# Xóa file log cũ hơn 7 ngày
find . -name "*.txt" -mtime +7 -delete
echo "Cleaned up old log files"
```

## 🤝 Đóng góp

Nếu bạn muốn đóng góp vào dự án này:
1. Fork dự án
2. Tạo branch mới
3. Thực hiện thay đổi
4. Submit pull request

## 📄 License

MIT License - xem file [LICENSE](LICENSE) để biết thêm chi tiết

## ⚠️ Disclaimer

Chương trình này được cung cấp cho mục đích giáo dục và nghiên cứu. Người dùng chịu trách nhiệm hoàn toàn cho việc sử dụng chương trình và phải tuân thủ các laws hiện hành. Tác giả không chịu trách nhiệm cho bất kỳ việc sử dụng sai mục đích nào.

---

**Version**: 1.0.1
**Author**: Keyboard Logger Team
**Last Updated**: 2025-11-25

## 🐛 Lỗi đã sửa

### Version 1.0.1 (2025-11-25)
- **Sửa lỗi "OBJECT OBJECT"**: Thêm xử lý cho object key từ `node-global-key-listener`
- **Cải thiện error handling**: Thêm try-catch blocks và xử lý lỗi graceful
- **Virtual Key support**: Thêm mapping cho virtual key codes
- **Object structure detection**: Tự động phát hiện và xử lý các thuộc tính khác nhau của key object

### Debug tools
- [`debug_keys.js`](debug_keys.js) - Script debug để xem cấu trúc object key
- [`test_logger.js`](test_logger.js) - File test kiểm tra chức năng

Nếu gặp vấn đề với hiển thị key, chạy `node debug_keys.js` để xem cấu trúc thực tế của object từ library.