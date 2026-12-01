import React from 'react';

export default function ExamDraftNotice({ status }) {
  if (!status.ready) return null;
  let text = status.restored ? 'Đã khôi phục bài đang làm. Hạn giờ được giữ nguyên.' : 'Đáp án được lưu trên thiết bị này khi bạn làm bài.';
  if (!status.online) text = 'Đang ngoại tuyến. Đáp án vẫn được lưu trên thiết bị; kết nối lại để nộp bài.';
  if (status.expired) text = status.online ? 'Đã hết giờ. Nếu nộp bài chưa thành công, nhấn Nộp bài để thử lại.' : 'Đã hết giờ. Bài sẽ được nộp khi thiết bị có kết nối trở lại.';
  if (status.storageError) text = 'Trình duyệt đang chặn lưu bài. Hãy giữ trang này mở để tránh mất đáp án.';
  return <p className={`exam-draft-notice ${status.storageError || !status.online ? 'warning' : ''}`} role="status">{text}</p>;
}
