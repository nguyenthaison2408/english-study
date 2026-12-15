# THS English — website design

THS English là website học tiếng Anh, ưu tiên trải nghiệm web trên máy tính và bố cục responsive trên điện thoại. Không thiết kế theo mô hình ứng dụng di động.

Nguồn skill: https://github.com/emilkowalski/skills (22 skill đã cài vào môi trường Codex). Các nguyên tắc áp dụng: emil-design-eng, animate, mobile-native, pick-ui-library.

- Nền sáng, xanh lá đậm, lime làm điểm nhấn; màu dịu giúp đọc và làm bài lâu.
- Điều hướng bằng liên kết web, menu tài khoản và drawer trên màn hình nhỏ giữ focus/ESC bằng React Bootstrap hiện có.
- Chỉ chuyển động để phản hồi thao tác; nút nhấn 80ms, trở về 160ms, không hoạt ảnh khi chọn đáp án. Tôn trọng prefers-reduced-motion, không khóa zoom.
- Không dùng số liệu tiến độ giả. Dashboard lấy đề, lịch sử và thời gian từ API; hồ sơ chỉ hiển thị dữ liệu tài khoản.
- Input 16px trên thiết bị cảm ứng, vùng chạm rõ ràng, chiều cao dvh và safe area cho phần chat.
- Cần kiểm tra thêm trên thiết bị thật để xác nhận bàn phím, safe area và Safari; responsive browser chỉ xác nhận bố cục.
