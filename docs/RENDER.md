# Deploy frontend Render

Dùng `render.yaml` ở thư mục gốc repo để tạo Render static site. Điền `VITE_API_URL=https://<backend-host>/api` và `VITE_SOCKET_URL=https://<backend-host>`. Chỉ đây là các biến công khai; khóa Gemini, JWT và VNPay luôn nằm ở backend.

Quy trình gồm tạo database demo, backend, frontend, cập nhật CORS rồi nạp nội dung được mô tả trong [hướng dẫn backend](https://github.com/nguyenthaison2408/english-study-backend/blob/main/docs/RENDER.md). Cấu hình có SPA rewrite và chờ CI thành công trước khi tự deploy. Chưa có service online cho đến khi chủ dự án kết nối tài khoản Render và tạo Blueprint.

Kiểm tra sau deploy: reload trang `/homepage`, `/chatpage`; đăng nhập, làm bài và reload để khôi phục đáp án; gửi góp ý; trò chuyện AI; kiểm tra Socket.IO qua HTTPS. Lưu nháp hiện chỉ trên trình duyệt/thiết bị hiện tại, theo từng tài khoản. Chế độ ẩn danh hoặc xóa dữ liệu trình duyệt có thể xóa nháp.
