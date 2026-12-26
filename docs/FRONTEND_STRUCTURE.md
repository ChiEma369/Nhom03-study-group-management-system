# FRONTEND STRUCTURE

## 1. Tổng quan

Frontend sử dụng React và Vite.

Frontend chịu trách nhiệm xây dựng giao diện người dùng, hiển thị dữ liệu và tiếp nhận các thao tác từ người dùng. Frontend giao tiếp với Backend thông qua API.

## 2. Cấu trúc thư mục

### app/
Chứa các trang (Page) và layout dùng để tổ chức giao diện.

- `(auth)/`: Chứa các trang liên quan đến xác thực.
  - `layout.jsx`: Layout dùng chung cho các trang xác thực.
  - `login/page.jsx`: Trang đăng nhập.
  - `register/page.jsx`: Trang đăng ký.
- `(main)/`: Chứa các trang chính của hệ thống.
  - `layout.jsx`: Layout dùng chung cho các trang chính.
  - `dashboard/page.jsx`: Trang tổng quan.
  - `explore-groups/page.jsx`: Trang khám phá nhóm học tập.
  - `my-groups/page.jsx`: Trang nhóm học tập của tôi.
  - `create-group/page.jsx`: Trang tạo nhóm học tập.
  - `group-detail/page.jsx`: Trang chi tiết nhóm.
  - `find-members/page.jsx`: Trang tìm kiếm thành viên.
  - `join-requests/page.jsx`: Trang quản lý yêu cầu tham gia nhóm.
  - `invites/page.jsx`: Trang quản lý lời mời.
  - `notifications/page.jsx`: Trang thông báo.
  - `profile/page.jsx`: Trang thông tin cá nhân.

### components/
Chứa các component giao diện được sử dụng trong các trang.

- `common/`: Chứa các component dùng chung ở nhiều trang.
- `layout/`: Chứa các component bố cục chung.
  - `header.jsx`: Thanh điều hướng phía trên.
  - `sidebar.jsx`: Thanh điều hướng bên.
- Các thư mục theo chức năng (`dashboard/`, `explore-groups/`, `my-groups/`, `create-group/`, `group-detail/`, `find-members/`, `join-requests/`, `invites/`, `notifications/`, `profile/`): Chứa các component phục vụ riêng cho từng trang hoặc chức năng tương ứng.

### routes/
Chứa cấu hình điều hướng giữa các trang.

- `AppRoutes.jsx`: Khai báo các đường dẫn (URL) và ánh xạ chúng tới Page tương ứng.

### assets/
Chứa các tài nguyên tĩnh phục vụ giao diện.

- Hình ảnh, biểu tượng và các tài nguyên giao diện khác.

### Các file gốc

- `App.jsx`: Component gốc của ứng dụng.
- `main.jsx`: Điểm khởi chạy React và gắn ứng dụng vào DOM.
- `App.css`: CSS dành cho component gốc hoặc phạm vi ứng dụng.
- `index.css`: CSS toàn cục.
- `package.json`: Quản lý dependencies và scripts.
- `.gitignore`: Khai báo các file và thư mục không đưa lên Git.

## 3. Quy tắc làm việc

1. Viết Page đúng thư mục chức năng trong `app/`.
2. Component chỉ phục vụ một chức năng đặt trong thư mục tương ứng của `components/`.
3. Component được sử dụng ở nhiều trang đặt trong `components/common/` hoặc `components/layout/` tùy trách nhiệm.
4. Không viết toàn bộ giao diện của một trang trong `App.jsx`; sử dụng Page và các Component tương ứng.
5. Không tự ý thay đổi cấu trúc chung khi chưa thống nhất với nhóm.
6. Khi thêm trang hoặc thay đổi đường dẫn, cập nhật `routes/AppRoutes.jsx`.
7. Khi thay đổi cấu trúc, cập nhật tài liệu này.

**Lưu ý:** Đây là mô tả kiến trúc và trách nhiệm dự kiến. Cần cập nhật lại nếu triển khai thực tế có thay đổi.