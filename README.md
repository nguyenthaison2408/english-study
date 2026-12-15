# THS English — frontend

Frontend React dùng Vite để phát triển/build, Vitest để chạy kiểm thử và ESLint để kiểm tra mã.

## Yêu cầu

- Node.js 22.12 trở lên trong nhánh 22, hoặc Node.js 24/26. Đã kiểm tra với Node.js 22.17.0.
- Dùng npm và `package-lock.json` để cài đúng dependency đã kiểm chứng.

## Chạy project

```powershell
npm ci
npm start
```

Mở http://localhost:3000. Backend chạy riêng trên cổng 5000.

## Các lệnh kiểm tra

```powershell
npm run lint
npm test
npm run build
npm audit
npm audit --omit=dev
```

- `npm test` chạy một lượt kiểm thử Vitest. `npm run test:watch` bật chế độ theo dõi.
- `npm run build` xuất ứng dụng tĩnh vào `build/` như trước.
- `npm run preview` xem bản build tại http://localhost:3000.
- Máy chủ triển khai cần chuyển các URL giao diện như `/exams` về `build/index.html` để React Router xử lý.

## Cấu hình URL

Giữ `.env` hiện có; đối chiếu `.env.example` khi cài mới:

```dotenv
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_SOCKET_URL=http://localhost:5000
```

Vite cũng hỗ trợ `VITE_API_URL` và `VITE_SOCKET_URL`; nếu có cả hai cách đặt tên, biến `VITE_` được ưu tiên. Nếu không đặt URL socket, ứng dụng dùng origin của URL API. Khởi động lại dev server sau khi sửa `.env`.

Chỉ hai URL công khai trên được đưa vào frontend. Các giá trị này được đóng vào bản build; cần build lại khi đổi môi trường. Khóa Gemini, JWT, MongoDB và VNPay thuộc cấu hình backend.

## Thay đổi công cụ

- Đã thay Create React App/react-scripts bằng Vite, bỏ lệnh `eject`.
- Các file chứa JSX dùng đuôi `.jsx`; import không ghi đuôi vẫn hoạt động.
- Đã chuyển các kiểm thử hiện có từ Jest sang Vitest, giữ nguyên các tình huống kiểm chứng.
- Không dùng override ép dependency sang API khác phiên bản lớn. Chạy lại audit sau mỗi lần nâng dependency vì dữ liệu cảnh báo có thể thay đổi.

## Triển khai demo

Xem [cấu hình Render](docs/RENDER.md). Trợ lý AI hoạt động ở `/chatpage`; góp ý được lưu vào hộp thư admin; Part 1–7 và Full Test có lưu nháp trên thiết bị.

### Ví học tập, huy hiệu và hỗ trợ website

Ví mô phỏng có số dư ở thanh điều hướng và hồ sơ, QR nạp có nhãn không chuyển tiền thật và lịch sử giao dịch. Kho đề có ba đề minh họa giá 10.000đ, 25.000đ, 50.000đ; backend kiểm tra số dư và giá, không tin số tiền từ trình duyệt. QR cũ vẫn được giữ.

Thành phần UserName hiển thị huy hiệu trước tên, lấy cấp hiện tại từ danh bạ dùng chung. Bộ huy hiệu gồm 10 mốc từ cấp 20 đến 200, 100 XP/cấp. Hỗ trợ AI bật bằng icon trên cả trang chủ và góc học tập; cần GEMINI_API_KEY ở backend. Dashboard admin dùng dữ liệu thực, biểu đồ ngày và bảng số liệu có thể mở, tách ví demo khỏi doanh thu VNPay.

Giao diện tiếp tục áp dụng **unslop**, Damir Sokolovsky (@heydamir), CC BY 4.0: https://github.com/heydamir/unslop. Giữ nhận diện TOEIC, dark mode mặc định, đính kèm và emoji chat.
