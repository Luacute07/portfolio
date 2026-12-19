# Nguyễn Thị Lụa · Kình Ngư & Hồ Điệp

Portfolio Flask với hai chế độ Mặt biển và Biển sâu.

## Chạy trên Windows

Giải nén, mở PowerShell trong thư mục chứa app.py rồi chạy:

```powershell
py -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m flask --app app run
```

Mở http://127.0.0.1:5000 và thử đổi giao diện bằng nút trên menu.
Chủ đề được lưu trong trình duyệt, dùng chung cho trang chủ và trang chi tiết.

## Cập nhật nội dung

- Sửa dự án trong data/projects.json.
- Sửa giới thiệu, thông tin liên hệ và khung chữ L trong templates/index.html.
- Đặt ảnh thật trong static/images/ rồi dùng url_for('static', filename='images/TEN_ANH') trong template.
- Cập nhật bảng màu đầu file static/css/site.css.
- Thêm GitHub, email và CV vào phần Liên hệ khi có thông tin thật.

Bản đầu dùng ảnh minh họa tĩnh cho cảnh cá voi và hồ điệp, cùng khung
minh họa đơn giản cho ảnh dự án. Mô hình 3D tương tác thuộc bước tiếp theo.
