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


## Bản online hiện tại

- Frontend: https://ths-english-vn.vercel.app
- Backend: https://ths-english-api.onrender.com
- Health: https://ths-english-api.onrender.com/healthz

Production dùng hai URL công khai trong `.env.production` và Environment của Vercel. `.env` dành cho phát triển local vẫn có thể trỏ localhost. Không đưa khóa Gemini/JWT/MongoDB vào frontend.

Backend chạy gói Render Free; yêu cầu đầu tiên sau khi ngủ có thể mất khoảng 50 giây hoặc hơn. Frontend chờ tối đa 70 giây cho API thông thường, 90 giây cho AI để tránh báo lỗi quá sớm khi backend đang khởi động.

Bộ đề minh họa được nạp vào database riêng `doan4_demo_render`. Đã kiểm thử đăng ký, đăng nhập, lưu/nộp bài, quyền xem kết quả, kết bạn, chat Socket.IO/lịch sử chat và Gemini qua các endpoint online.

Địa chỉ chính hiện tại: https://ths-english-vn.vercel.app. Domain đã thêm vào project Vercel để theo production; link cũ vẫn được giữ. Render FRONTEND_URL dùng địa chỉ mới, CORS_ORIGINS cho phép chính xác cả địa chỉ mới và cũ. Ví nạp/mua trong bản demo là mô phỏng, không chuyển tiền thật.
