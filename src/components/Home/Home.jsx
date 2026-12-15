import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ArrowRight,
  Headphones,
  BookOpen,
  Sparkles,
  Check,
  CheckCircle2,
} from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import ContactForm from "./ContactForm";
import "./Home.scss";
const samples = [
  {
    text: "She has been working here ___ 2020.",
    options: ["for", "since", "during"],
    correct: 1,
    note: "“Since” đi với một mốc thời gian: since 2020.",
  },
  {
    text: "Please ___ the attached document before the meeting.",
    options: ["review", "reviewing", "reviewed"],
    correct: 0,
    note: "Sau “please”, dùng động từ nguyên mẫu: please review.",
  },
  {
    text: "The train arrives ___ 8:30 every morning.",
    options: ["on", "in", "at"],
    correct: 2,
    note: "Dùng “at” trước giờ cụ thể: at 8:30.",
  },
];
function Warmup() {
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState(null);
  const q = samples[index];
  return (
    <div className="warmup-card">
      <div className="warmup-card__top">
        <span>
          <span className="warmup-dot" /> MỘT CHÚT KHỞI ĐỘNG
        </span>
        <span>
          {index + 1} / {samples.length}
        </span>
      </div>
      <div className="warmup-card__body">
        <span className="warmup-part">PART 5 · HOÀN THÀNH CÂU</span>
        <h2>{q.text}</h2>
        <div className="warmup-options">
          {q.options.map((option, i) => (
            <button
              key={option}
              aria-pressed={answer === i}
              disabled={answer !== null}
              className={
                answer === null
                  ? ""
                  : i === q.correct
                    ? "is-correct"
                    : i === answer
                      ? "is-incorrect"
                      : ""
              }
              onClick={() => setAnswer(i)}
            >
              <span>{String.fromCharCode(65 + i)}</span>
              {option}
              {answer !== null && i === q.correct && <Check size={18} />}
            </button>
          ))}
        </div>
        <div className="warmup-feedback" role="status">
          {answer === null ? (
            <p>Chọn một đáp án để xem giải thích.</p>
          ) : (
            <>
              <strong>
                {answer === q.correct
                  ? "Chính xác. Làm tốt lắm!"
                  : "Thử lại trong câu tiếp theo nhé."}
              </strong>
              <p>{q.note}</p>
            </>
          )}
        </div>
      </div>
      <div className="warmup-card__bottom">
        <span>Câu hỏi minh họa</span>
        <button
          disabled={answer === null}
          onClick={() => {
            setIndex((index + 1) % samples.length);
            setAnswer(null);
          }}
        >
          Câu tiếp theo <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
const paths = [
  {
    Icon: Headphones,
    title: "Nghe rõ hơn, hiểu nhiều hơn.",
    label: "LISTENING · PART 1–4",
    text: "Luyện nghe từ mô tả tranh đến hội thoại và bài nói ngắn.",
    part: 1,
    color: "sage",
  },
  {
    Icon: BookOpen,
    title: "Đọc hiểu, không chỉ đọc qua.",
    label: "READING · PART 5–7",
    text: "Củng cố ngữ pháp, mở rộng từ vựng và luyện đọc theo ngữ cảnh.",
    part: 5,
    color: "sand",
  },
  {
    Icon: Sparkles,
    title: "Có thắc mắc? Cứ hỏi AI.",
    label: "TRỢ LÝ HỌC TẬP",
    text: "Trao đổi bằng tiếng Anh, giải thích điểm ngữ pháp còn vướng.",
    to: "/chatpage",
    color: "lilac",
  },
];
export default function Home() {
  const { isAuthenticated, user } = useAuth();
  return (
    <div className="ths-home">
      <section className="ths-hero">
        <div className="ths-hero__copy">
          <p className="ths-eyebrow">
            <span /> YOUR ENGLISH, A LITTLE BETTER EVERY DAY
          </p>
          <h1>
            Tiếng Anh tốt hơn.
            <br />
            <em>
              Khởi đầu từ
              <br className="hero-break" /> hôm nay.
            </em>
          </h1>
          <p className="ths-hero__description">
            Một nơi để luyện TOEIC, gom thêm từ mới và tự tin dùng tiếng Anh.
            Bắt đầu vừa sức, tiến bộ từng ngày.
          </p>
          <div className="ths-hero__actions">
            <Link className="ths-button" to="/exams">
              Bắt đầu luyện tập <ArrowUpRight size={18} />
            </Link>
            <Link
              className="ths-hero__secondary"
              to={isAuthenticated ? "/homepage" : "/register"}
            >
              {isAuthenticated ? "Vào góc học tập" : "Tạo tài khoản miễn phí"}{" "}
              <ArrowRight size={16} />
            </Link>
          </div>
          <div className="ths-hero__proof">
            <span>
              <CheckCircle2 size={15} /> Luyện đủ 7 Part
            </span>
            <span>
              <CheckCircle2 size={15} /> Lưu kết quả
            </span>
            <span>
              <CheckCircle2 size={15} /> Trợ lý AI
            </span>
          </div>
        </div>
        <div className="ths-hero__preview">
          <div className="warmup-stamp" aria-hidden="true">
            a little
            <br />
            <b>every day ↗</b>
          </div>
          <Warmup />
          <div className="preview-note">
            <span>↳</span> Bắt đầu bằng một câu. Bạn thử nhé?
          </div>
        </div>
      </section>
      {isAuthenticated && (
        <div className="ths-resume">
          <div>
            <span className="ths-eyebrow">CHÀO MỪNG TRỞ LẠI</span>
            <h2>{user?.name || "Bạn"} ơi, cùng học tiếp nhé.</h2>
          </div>
          <Link className="ths-button ths-button--light" to="/homepage">
            Góc học tập của tôi <ArrowUpRight size={17} />
          </Link>
        </div>
      )}
      <section className="ths-paths">
        <div className="ths-section-heading">
          <div>
            <p className="ths-eyebrow">CHỌN NHỊP HỌC CỦA BẠN</p>
            <h2>Hôm nay, mình học gì?</h2>
          </div>
          <Link to="/exams">
            Khám phá kho đề <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className="ths-path-grid">
          {paths.map(({ Icon, title, label, text, part, to, color }) => (
            <Link
              key={label}
              className={"ths-path-card " + color}
              to={to || "/exams"}
              state={part ? { part } : undefined}
            >
              <span className="ths-path-icon">
                <Icon size={24} />
              </span>
              <p className="ths-path-label">{label}</p>
              <h3>{title}</h3>
              <p>{text}</p>
              <span className="ths-path-link">
                Khám phá <ArrowUpRight size={18} />
              </span>
            </Link>
          ))}
        </div>
      </section>
      <section className="ths-method">
        <div>
          <p className="ths-eyebrow">ÍT ÁP LỰC HƠN. NHIỀU TIẾN BỘ HƠN.</p>
          <h2>
            Một thói quen nhỏ.
            <br />
            Một hành trình dài.
          </h2>
          <p>
            Không cần làm mọi thứ cùng lúc. Chọn điều bạn muốn cải thiện, luyện
            tập và nhìn lại sau mỗi lần học.
          </p>
          <Link className="ths-button" to="/exams">
            Tìm bài luyện phù hợp <ArrowUpRight size={17} />
          </Link>
        </div>
        <ol>
          {[
            [
              "01",
              "Chọn một phần để bắt đầu",
              "Luyện riêng từng Part theo kỹ năng bạn cần.",
            ],
            [
              "02",
              "Tập trung vào bài luyện",
              "Nghe, đọc và trả lời theo nhịp của chính mình.",
            ],
            [
              "03",
              "Hiểu rõ sau mỗi lần làm",
              "Xem kết quả, đọc lời giải và hỏi AI khi cần.",
            ],
          ].map(([n, t, d]) => (
            <li key={n}>
              <span>{n}</span>
              <div>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section className="ths-contact">
        <div>
          <p className="ths-eyebrow">CÙNG LÀM TỐT HƠN</p>
          <h2>
            Một ý kiến nhỏ,
            <br />
            một thay đổi hay.
          </h2>
          <p>
            Bạn gặp khó khăn khi học hoặc có điều muốn góp ý? Gửi lời nhắn cho
            THS English.
          </p>
        </div>
        <ContactForm />
      </section>
    </div>
  );
}
