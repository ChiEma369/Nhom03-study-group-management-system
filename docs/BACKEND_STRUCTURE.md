# BACKEND STRUCTURE

## 1. Tổng quan

Backend sử dụng Node.js, Express.js và Supabase.

Backend chịu trách nhiệm xử lý nghiệp vụ, xác thực người dùng, phân quyền và giao tiếp với cơ sở dữ liệu.

## 2. Cấu trúc thư mục

### config/
Chứa cấu hình kết nối và thiết lập các dịch vụ bên ngoài.

- `supabase.js`: Khởi tạo Supabase client.

### middlewares/
Chứa các middleware xử lý trung gian.

- `auth.middleware.js`: Kiểm tra xác thực người dùng.
- `role.middleware.js`: Kiểm tra quyền truy cập.
- `error.middleware.js`: Xử lý lỗi tập trung.

### modules/
Chứa các module nghiệp vụ.

| Module | Chức năng |
|---|---|
| auth | Đăng ký, đăng nhập, đăng xuất |
| profiles | Quản lý thông tin cá nhân |
| subjects | Quản lý môn học |
| groups | Tạo, xem, sửa, xóa nhóm học tập |
| group-members | Quản lý thành viên trong nhóm |
| join-requests | Gửi và xử lý yêu cầu tham gia nhóm |

Mỗi module (nếu có đủ các file) được tổ chức như sau:

- `*.routes.js`: Khai báo API.
- `*.controller.js`: Tiếp nhận request và trả response.
- `*.service.js`: Xử lý nghiệp vụ.
- `*.model.js`: Truy vấn cơ sở dữ liệu.

### utils/
Chứa các hàm tiện ích dùng chung.

- `response.js`: Các hàm hỗ trợ định dạng response.

### Các file gốc

- `app.js`: Khởi tạo Express và đăng ký middleware, routes.
- `server.js`: Khởi động Backend server.
- `package.json`: Quản lý dependencies và scripts.
- `.env`: Chứa biến môi trường, không đưa lên GitHub.
- `.env.example`: Mẫu cấu hình biến môi trường.

## 3. Quy tắc làm việc

1. Viết code đúng module phụ trách.
2. Không tự ý thay đổi cấu trúc chung khi chưa thống nhất.
3. Không viết truy vấn Supabase trực tiếp trong Controller.
4. Khi thêm API, cập nhật API_DOCUMENTATION.md.
5. Khi thay đổi cấu trúc, cập nhật tài liệu này.

**Lưu ý:** Đây là mô tả kiến trúc và trách nhiệm dự kiến. Cần cập nhật lại nếu triển khai thực tế có thay đổi.