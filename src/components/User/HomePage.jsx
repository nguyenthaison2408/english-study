import FloatingAssistant from "../Home/FloatingAssistant";
import UserName from "../UI/UserName";
import LearningArt from "../UI/LearningArt";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Clock3,
  MessageSquareText as Sparkles,
  Headphones,
  ArrowRight,
} from "lucide-react";
import SideBar from "./SideBar";
import { useAuth } from "../../hooks/useAuth";
import { getAllQuiz, getQuizHistory } from "../../services/quizService";
import "./HomePage.scss";
const rows = (res) => {
  const a = res?.DT || res?.data || res;
  return Array.isArray(a) ? a : [];
};
export default function HomePage() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    let current = true;
    setError("");
    Promise.all([getAllQuiz(), getQuizHistory()])
      .then(([q, h]) => {
        if (current)
          setData({
            quizzes: rows(q),
            history: rows(h).sort(
              (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
            ),
          });
      })
      .catch(() => {
        if (current)
          setError("Chưa tải được dữ liệu học tập. Bạn có thể thử lại.");
      });
    return () => {
      current = false;
    };
  }, [retry]);
  return (
    <div className="learner-dashboard">
      <SideBar />
      <FloatingAssistant />
      <main>
        <div className="dashboard-topline">
          <span>Góc học tập</span>
          <Link to="/userprofile">
            Hồ sơ của tôi <ArrowUpRight size={15} />
          </Link>
        </div>
        <header className="dashboard-heading">
          <LearningArt />
          <p className="ths-eyebrow">Hành trình luyện TOEIC</p>
          <h1>
            Góc luyện TOEIC
            <br />
            <span>
              <UserName user={user} />
            </span>
          </h1>
          <p>
            Luyện Listening, Reading theo từng Part và nhìn lại kết quả sau mỗi
            bài TOEIC.
          </p>
        </header>
        <div className="dashboard-stats">
          <div>
            <BookOpen size={20} />
            <strong>{data ? data.quizzes.length : "—"}</strong>
            <span>Đề luyện có sẵn</span>
          </div>
          <div>
            <CheckCircle2 size={20} />
            <strong>{data ? data.history.length : "—"}</strong>
            <span>Bài đã hoàn thành</span>
          </div>
          <div>
            <Clock3 size={20} />
            <strong>
              {data
                ? Math.floor(
                    data.history.reduce(
                      (sum, h) => sum + (h.timeSpent || 0),
                      0,
                    ) / 60,
                  ).toLocaleString("vi-VN")
                : "—"}
            </strong>
            <span>Phút luyện tập</span>
          </div>
        </div>
        {error && (
          <div className="dashboard-error" role="alert">
            {error}{" "}
            <button onClick={() => setRetry((n) => n + 1)}>Thử lại</button>
          </div>
        )}
        <div className="learning-card-grid">
          <section className="dashboard-start">
            <span className="dashboard-start__icon">
              <Headphones size={28} />
            </span>
            <p className="ths-eyebrow">Luyện Listening & Reading</p>
            <h2>
              Mỗi lần luyện,
              <br />
              thêm một chút tự tin.
            </h2>
            <p>
              Luyện riêng từng Part hoặc thử sức với đề đầy đủ. Kết quả được lưu
              để bạn xem lại.
            </p>
            <Link className="ths-button" to="/exams">
              Khám phá kho đề <ArrowUpRight size={17} />
            </Link>
          </section>
          <section className="dashboard-ai">
            <Sparkles size={27} />
            <p className="ths-eyebrow">Trợ lý học tập</p>
            <h2>
              Còn điều gì
              <br />
              chưa rõ?
            </h2>
            <p>
              Hỏi ngữ pháp, luyện hội thoại hoặc tìm cách diễn đạt tự nhiên hơn.
            </p>
            <Link to="/chatpage">
              Trò chuyện với AI <ArrowUpRight size={18} />
            </Link>
          </section>
        </div>
        <section className="dashboard-history">
          <div className="dashboard-section-head">
            <div>
              <p className="ths-eyebrow">Kết quả luyện tập</p>
              <h2>Bài luyện gần đây</h2>
            </div>
            <Link to="/exams">
              Xem kho đề <ArrowUpRight size={15} />
            </Link>
          </div>
          {!data && !error ? (
            <p role="status">Đang tải lịch sử học tập…</p>
          ) : data?.history.length ? (
            <div>
              {data.history.slice(0, 4).map((h, i) => (
                <Link
                  className="dashboard-history-row"
                  key={h._id || i}
                  to={"/quiz-result/" + h._id}
                >
                  <span className="dashboard-history-icon">
                    <BookOpen size={19} />
                  </span>
                  <div>
                    <strong>
                      {h.quizData?.title ||
                        h.quizId?.title ||
                        h.quizTitle ||
                        "Bài luyện TOEIC"}
                    </strong>
                    <small>
                      {h.createdAt
                        ? new Date(h.createdAt).toLocaleDateString("vi-VN")
                        : "Chưa có ngày"}
                    </small>
                  </div>
                  <span>
                    {h.answers?.filter((a) => a.isCorrect).length ??
                      h.totalCorrect ??
                      0}{" "}
                    / {h.answers?.length || h.totalQuestions || 0} câu
                  </span>
                  <ArrowUpRight size={17} />
                </Link>
              ))}
            </div>
          ) : !error ? (
            <div className="dashboard-empty">
              <BookOpen size={28} />
              <h3>Trang đầu tiên vẫn đang chờ bạn.</h3>
              <p>
                Hoàn thành bài luyện đầu tiên để bắt đầu lưu lại hành trình học.
              </p>
              <Link to="/exams">
                Chọn bài luyện đầu tiên <ArrowRight size={16} />
              </Link>
            </div>
          ) : null}
        </section>
      </main>
    </div>
  );
}
