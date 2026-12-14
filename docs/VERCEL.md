# Triển khai frontend THS English lên Vercel

Repository: `nguyenthaison2408/english-study`. Chọn framework **Vite**, output **build**, build `npm run build`, install `npm ci --include=dev`, Node **22.x**. File `vercel.json` đã cấu hình SPA rewrite để tải lại đường dẫn như `/login` hoặc `/exams`.

Khi có backend online, thêm hai biến public trong Vercel trước khi build:

```dotenv
VITE_API_URL=https://<backend-host>/api
VITE_SOCKET_URL=https://<backend-host>
```

Cập nhật backend `FRONTEND_URL` và `CORS_ORIGINS` bằng URL Vercel thực (không có dấu `/` cuối) rồi restart backend. Backend hiện vẫn cần host riêng đã chuẩn bị trong [hướng dẫn Render](RENDER.md). Không đưa JWT secret, Gemini key, VNPay key hoặc MongoDB URI vào frontend/Vercel env của frontend.

Nếu chưa cấu hình backend online, trang giao diện tĩnh vẫn hiển thị, còn đăng nhập, bài thi, chat và gửi góp ý chưa hoạt động trên Internet. Đây chưa phải bản demo đầy đủ chức năng.

Vercel CLI hỗ trợ `vercel deploy --temporary` không cần tài khoản. Link tạm có hạn dùng do Vercel thông báo lúc triển khai. Claim URL là liên kết quản lý riêng: chủ dự án mở và đăng nhập để nhận dự án, giữ bản deploy. Không đăng claim URL lên Git hoặc chia sẻ cho người xem website. Xem [tài liệu chính thức](https://vercel.com/docs/deployments/deploy-without-logging-in).
