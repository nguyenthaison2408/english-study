# Website revision — 15/12/2026

Giữ trang chủ làm mốc thiết kế, ưu tiên website trên máy tính và responsive trên điện thoại.

- Phát âm từ bằng Web Speech API, giọng tiếng Anh; bấm lại để dừng. Có thông báo khi trình duyệt không hỗ trợ. Bỏ nút lưu thừa và sửa modal từ vựng bị lệch.
- Bài viết/chat tải tệp từ máy, hiển thị tên/dung lượng và tải xuống. Chat hỗ trợ tin chỉ có tệp, bảng emoji có tìm kiếm và nút gửi nhanh 👍.
- Diễn đàn có bài mẫu kèm minh họa. Avatar thành viên cố định 36 px. Nhắn tin mở đúng người; xem bài viết lọc tác giả; danh sách mở rộng thực sự.
- Hồ sơ có thẻ thành viên, minh họa, XP/cấp độ/lịch sử thật và nút thanh toán QR. QR mô phỏng ghi rõ không chuyển tiền; VNPay thật giữ nguyên luồng xác minh chữ ký.
- Dark mode mặc định, lựa chọn sáng/tối lưu vào `ths-theme`. Khởi tạo theme trước React để tránh chớp nền sáng.

Rà lại đoạn chat bị usage limit đêm 14–15/12: phần dừng đang kiểm thử `ws` và MongoDB driver. Bản vá đã được nối tiếp tại commit frontend `b84ec4f` và backend `15accbb`; các luồng API/Socket/Atlas online đã được kiểm thử lại. VNPay thật vẫn phụ thuộc cấu hình sandbox, nên dùng chế độ mô phỏng theo lựa chọn đã xác nhận.

Giới hạn kiểm chứng: kiểm tra responsive bằng trình duyệt, chưa kiểm tra phần bàn phím/safe area trên điện thoại thật. Giọng phát âm phụ thuộc các giọng tiếng Anh mà hệ điều hành/trình duyệt cung cấp.
