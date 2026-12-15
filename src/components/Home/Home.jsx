import UserName from "../UI/UserName";
import FloatingAssistant from "./FloatingAssistant";
import ToeicArt from "../UI/ToeicArt";
import "./ToeicIdentity.scss";
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ArrowRight,
  Headphones,
  BookOpen,
  MessageSquareText as Sparkles,
  Check,
  CheckCircle2,
} from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import ContactForm from "./ContactForm";
import "./Home.scss";
const samples = [
  {
    text: "She has been working here ___ 2020.",
    options: ["for", "since", "during", "until"],
    correct: 1,
    note: "“Since” đi với một mốc thời gian: since 2020.",
  },
  {
    text: "Please ___ the attached document before the meeting.",
    options: ["review", "reviewing", "reviewed", "reviews"],
    correct: 0,
    note: "Sau “please”, dùng động từ nguyên mẫu: please review.",
  },
  {
    text: "The train arrives ___ 8:30 every morning.",
    options: ["on", "in", "at", "by"],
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
          <span className="warmup-dot" /> TOEIC Reading
        </span>
        <span>
          {index + 1} / {samples.length}
        </span>
      </div>
      <div className="warmup-card__body">
        <span className="warmup-part">Part 5 · Hoàn thành câu</span>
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
                  ? "Đúng đáp án"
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
    label: "Listening · Part 1–4",
    text: "Luyện nghe từ mô tả tranh đến hội thoại và bài nói ngắn.",
    part: 1,
    color: "sage",
  },
  {
    Icon: BookOpen,
    title: "Đọc hiểu, không chỉ đọc qua.",
    label: "Reading · Part 5–7",
    text: "Củng cố ngữ pháp, mở rộng từ vựng và luyện đọc theo ngữ cảnh.",
    part: 5,
    color: "sand",
  },
  {
    Icon: Sparkles,
    title: "Có thắc mắc? Cứ hỏi AI.",
    label: "Trợ lý học tập",
    text: "Trao đổi bằng tiếng Anh, giải thích điểm ngữ pháp còn vướng.",
    to: "/chatpage",
    color: "lilac",
  },
];
export default function Home() {
  const { isAuthenticated, user } = useAuth();
  return (
    <div className="ths-home">
      <FloatingAssistant />
      <section className="ths-hero ths-hero--toeic">
        <div className="ths-hero__copy">
          <p className="ths-eyebrow">
            <span /> Website luyện thi TOEIC online
          </p>
          <h1>
            Luyện TOEIC
            <br />
            <em>
              Vững từng
              <br className="hero-break" /> kỹ năng
            </em>
          </h1>
          <p className="ths-hero__description">
            Luyện TOEIC Listening & Reading theo từng Part, củng cố từ vựng và
            ngữ pháp. Làm bài, xem lời giải và theo dõi kết quả ngay trên
            website.
          </p>
          <div className="ths-hero__actions">
            <Link className="ths-button" to="/exams">
              Luyện TOEIC ngay <ArrowUpRight size={18} />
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
              <CheckCircle2 size={15} /> Listening · Part 1–4
            </span>
            <span>
              <CheckCircle2 size={15} /> Reading · Part 5–7
            </span>
            <span>
              <CheckCircle2 size={15} /> Kết quả & lời giải
            </span>
          </div>
        </div>
        <ToeicArt />
      </section>
      {isAuthenticated && (
        <div className="ths-resume">
          <div>
            <span className="ths-eyebrow">Tiếp tục luyện TOEIC</span>
            <h2>
              Bài luyện tiếp theo của <UserName user={user} />
            </h2>
          </div>
          <Link className="ths-button ths-button--light" to="/homepage">
            Góc học tập của tôi <ArrowUpRight size={17} />
          </Link>
        </div>
      )}
      <section className="toeic-try" aria-labelledby="toeic-try-title">
        <div className="toeic-try__copy">
          <p className="ths-eyebrow">Thử một câu TOEIC</p>
          <h2 id="toeic-try-title">
            Bắt nhịp Part 5
            <br />
            Ngay từ câu đầu tiên
          </h2>
          <p>
            Chọn đáp án để xem giải thích ngắn. Đây là câu hỏi minh họa; bạn có
            thể vào kho đề để luyện thêm từng Part.
          </p>
          <Link to="/exams" state={{ part: 5 }}>
            Luyện thêm Part 5 <ArrowUpRight size={17} />
          </Link>
        </div>
        <Warmup />
      </section>
      <section className="ths-paths">
        <div className="ths-section-heading">
          <div>
            <p className="ths-eyebrow">Luyện TOEIC theo từng Part</p>
            <h2>Chọn kỹ năng TOEIC bạn muốn luyện</h2>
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
          <p className="ths-eyebrow">Luyện tập theo nhịp của bạn</p>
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
          <p className="ths-eyebrow">Góp ý cho THS English</p>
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
