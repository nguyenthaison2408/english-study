import { useNavigate } from "react-router-dom";
import {
  Layers,
  Image,
  CircleHelp,
  MessagesSquare,
  Mic,
  PenLine,
  FileText,
  BookOpen,
  ArrowUpRight,
} from "lucide-react";
import "./ManageQuiz.scss";
const groups = [
  ["Bài thi đầy đủ", [[0, "Full Test", "Listening & Reading", Layers]]],
  [
    "Listening",
    [
      [1, "Part 1", "Mô tả hình ảnh", Image],
      [2, "Part 2", "Hỏi và trả lời", CircleHelp],
      [3, "Part 3", "Hội thoại ngắn", MessagesSquare],
      [4, "Part 4", "Bài nói ngắn", Mic],
    ],
  ],
  [
    "Reading",
    [
      [5, "Part 5", "Hoàn thành câu", PenLine],
      [6, "Part 6", "Hoàn thành đoạn", FileText],
      [7, "Part 7", "Đọc hiểu", BookOpen],
    ],
  ],
];
export default function ManageQuiz() {
  const navigate = useNavigate();
  return (
    <section className="manage-quiz-container">
      <h1 className="page-title">Quản lý đề TOEIC</h1>
      <p className="admin-page-description">
        Chọn một Part để xem, tạo và chỉnh sửa đề luyện.
      </p>
      {groups.map(([label, parts]) => (
        <section className="quiz-section" key={label}>
          <h2 className="section-title">{label}</h2>
          <div className="quiz-grid">
            {parts.map(([part, title, description, Icon]) => (
              <button
                type="button"
                key={part}
                className={"quiz-card" + (part === 0 ? " full-test-card" : "")}
                onClick={() =>
                  navigate("/admin/manage-quiz/part/" + part, {
                    state: { part },
                  })
                }
              >
                <div className="card-content">
                  <Icon size={20} strokeWidth={1.5} />
                  <h3 className="part-title">{title}</h3>
                  <p>{description}</p>
                  <span className="admin-part-action">
                    Xem danh sách
                    <ArrowUpRight size={16} />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      ))}
    </section>
  );
}
