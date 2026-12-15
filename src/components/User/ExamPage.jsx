import { WalletButton } from "../../contexts/WalletContext";
import UserName from "../UI/UserName";
import ThemeToggle from "../UI/ThemeToggle";
import Brand from "../UI/Brand";
import React, { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  CheckCircle,
  Clock,
  Headphones,
  History,
  Loader,
  Lock,
  Search,
} from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { getAllQuiz, getQuizHistory } from "../../services/quizService";
import { usePayment } from "../../hooks/usePayment";
import { useAuth } from "../../hooks/useAuth";
import "./ExamPage.scss";

const partNames = [
  "Bài thi đầy đủ",
  "Mô tả tranh",
  "Hỏi và đáp",
  "Hội thoại",
  "Bài nói ngắn",
  "Hoàn thành câu",
  "Hoàn thành đoạn văn",
  "Đọc hiểu",
];
const money = (value) => `${Number(value).toLocaleString("vi-VN")} ₫`;
const date = (value) =>
  value
    ? new Date(value).toLocaleString("vi-VN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "—";

const ExamPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, user } = useAuth();
  const { initiatePayment, checkPaymentStatus } = usePayment();
  const [activeTab, setActiveTab] = useState("exams");
  const [selectedPart, setSelectedPart] = useState(
    location.state?.part ?? null,
  );
  const [exams, setExams] = useState([]);
  const [historyList, setHistoryList] = useState([]);
  const [search, setSearch] = useState("");
  const [access, setAccess] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);
  const [busyId, setBusyId] = useState(null);
  const [paymentStatuses, setPaymentStatuses] = useState({});

  useEffect(() => {
    setPaymentStatuses({});
  }, [user?.userId]);
  useEffect(() => {
    const paid = (event) =>
      setPaymentStatuses((old) => ({ ...old, [event.detail.quizId]: true }));
    window.addEventListener("payment:completed", paid);
    return () => window.removeEventListener("payment:completed", paid);
  }, []);
  useEffect(() => {
    let current = true;
    if (activeTab === "history" && !isAuthenticated) {
      setError("");
      setLoading(false);
      return;
    }
    setLoading(true);
    setError("");
    (activeTab === "exams" ? getAllQuiz() : getQuizHistory())
      .then((res) => {
        if (!current) return;
        const rows = res?.DT || res?.data || res || [];
        const data = Array.isArray(rows) ? rows : [];
        if (activeTab === "exams") setExams(data);
        else
          setHistoryList(
            [...data].sort(
              (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
            ),
          );
      })
      .catch(() => {
        if (current) setError("Chưa thể tải dữ liệu. Vui lòng thử lại.");
      })
      .finally(() => {
        if (current) setLoading(false);
      });
    return () => {
      current = false;
    };
  }, [activeTab, user?.userId, isAuthenticated, retry]);

  const startExam = async (exam) => {
    if (busyId) return;
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }
    const id = exam.id || exam._id;
    if (!id) return;
    setBusyId(id);
    try {
      if (String(exam.vip) === "1") {
        let paid = paymentStatuses[id];
        if (paid === undefined) {
          const result = await checkPaymentStatus(id);
          paid = result.hasPaid;
          setPaymentStatuses((old) => ({ ...old, [id]: paid }));
        }
        if (!paid) {
          const result = await initiatePayment(id, exam.title || exam.name);
          if (!result.success) toast.error("Không thể khởi tạo thanh toán");
          return;
        }
      }
      navigate(
        Number(exam.part) === 0
          ? `/test-full/${id}`
          : `/test-part${exam.part}/${id}`,
      );
    } catch {
      toast.error("Không thể mở đề thi. Vui lòng thử lại.");
    } finally {
      setBusyId(null);
    }
  };

  const visible = exams.filter(
    (exam) =>
      (selectedPart === null || Number(exam.part) === selectedPart) &&
      (access === "all" ||
        (access === "vip"
          ? String(exam.vip) === "1"
          : String(exam.vip) !== "1")) &&
      (exam.title || exam.name || "")
        .toLocaleLowerCase("vi")
        .includes(search.trim().toLocaleLowerCase("vi")),
  );
  const resetFilters = () => {
    setSearch("");
    setAccess("all");
    setSelectedPart(null);
  };

  return (
    <div className="exam-library">
      <aside className="library-sidebar">
        <Brand />
        <Link className="library-home" to={isAuthenticated ? "/homepage" : "/"}>
          <ArrowLeft size={16} />{" "}
          {isAuthenticated ? "Góc học tập của bạn" : "Về trang chủ"}
        </Link>
        <p className="sidebar-eyebrow">Luyện thi TOEIC</p>
        <nav aria-label="Lọc phần thi">
          <button
            className={`library-part ${selectedPart === null ? "active" : ""}`}
            aria-pressed={selectedPart === null}
            onClick={() => {
              setSelectedPart(null);
              setActiveTab("exams");
            }}
          >
            <BookOpen size={18} />
            <span>Tất cả đề thi</span>
            <small>{exams.length}</small>
          </button>
          {partNames.map((name, part) => (
            <button
              key={part}
              className={`library-part ${selectedPart === part ? "active" : ""}`}
              aria-pressed={selectedPart === part}
              onClick={() => {
                setSelectedPart(part);
                setActiveTab("exams");
              }}
            >
              <span className="part-index">{part === 0 ? "F" : part}</span>
              <span>
                {part === 0 ? "Full Test" : `Part ${part}`}
                <em>{name}</em>
              </span>
              <small>
                {exams.filter((exam) => Number(exam.part) === part).length}
              </small>
            </button>
          ))}
        </nav>
        <div className="sidebar-tip">
          <Headphones size={23} />
          <strong>Mỗi ngày một bước tiến</strong>
          <p>Chọn một phần để luyện tập, hoặc thử sức với bài thi đầy đủ.</p>
        </div>
      </aside>
      <main className="library-main">
        <div className="library-topbar">
          <ThemeToggle compact />
          <WalletButton compact />
          <span>Không gian luyện tập</span>
          <Link to={isAuthenticated ? "/userprofile" : "/login"}>
            {isAuthenticated ? (
              <UserName user={user} name="Tài khoản" />
            ) : (
              "Đăng nhập"
            )}{" "}
            <ArrowUpRight size={16} />
          </Link>
        </div>
        <header className="library-heading">
          <div>
            <p className="library-eyebrow">TOEIC Listening & Reading</p>
            <h1>
              {activeTab === "exams" ? "Kho đề TOEIC" : "Lịch sử luyện TOEIC"}
            </h1>
            <p>
              {activeTab === "exams"
                ? "Luyện từng kỹ năng, làm quen cấu trúc đề và tự tin bước vào kỳ thi TOEIC."
                : "Xem kết quả, đọc lại lời giải và tìm ra phần cần luyện thêm."}
            </p>
          </div>
          <div className="library-heading-icon" aria-hidden="true">
            <BookOpen size={42} />
          </div>
        </header>
        <div className="library-tabs" aria-label="Kho đề và lịch sử">
          <button
            aria-pressed={activeTab === "exams"}
            className={activeTab === "exams" ? "active" : ""}
            onClick={() => setActiveTab("exams")}
          >
            <BookOpen size={18} /> Kho đề thi
          </button>
          <button
            aria-pressed={activeTab === "history"}
            className={activeTab === "history" ? "active" : ""}
            onClick={() => setActiveTab("history")}
          >
            <History size={18} /> Lịch sử làm bài
          </button>
        </div>
        <section
          aria-label={
            activeTab === "exams" ? "Danh sách đề thi" : "Lịch sử làm bài"
          }
        >
          {activeTab === "exams" && (
            <>
              <div className="library-toolbar">
                <label className="library-search">
                  <Search size={19} />
                  <span className="visually-hidden">Tìm đề thi</span>
                  <input
                    type="search"
                    placeholder="Tìm theo tên đề thi…"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </label>
                <label className="library-access">
                  <span className="visually-hidden">Loại đề thi</span>
                  <select
                    value={access}
                    onChange={(e) => setAccess(e.target.value)}
                  >
                    <option value="all">Tất cả loại đề</option>
                    <option value="free">Miễn phí</option>
                    <option value="vip">Đề VIP</option>
                  </select>
                </label>
              </div>
              <div className="library-section-heading">
                <h2>
                  {selectedPart === null
                    ? "Khám phá kho đề"
                    : selectedPart === 0
                      ? "Full Test"
                      : `Part ${selectedPart} · ${partNames[selectedPart]}`}
                </h2>
                <span aria-live="polite">{visible.length} đề thi</span>
              </div>
            </>
          )}
          {loading ? (
            <div className="library-state" role="status">
              <Loader className="library-spinner" size={30} />
              <h3>Đang tải dữ liệu…</h3>
            </div>
          ) : error ? (
            <div className="library-state" role="alert">
              <h3>{error}</h3>
              <button onClick={() => setRetry((n) => n + 1)}>Thử lại</button>
            </div>
          ) : activeTab === "exams" ? (
            <>
              {visible.length ? (
                <div className="library-grid">
                  {visible.map((exam) => {
                    const id = exam._id || exam.id,
                      part = Number(exam.part),
                      vip = String(exam.vip) === "1";
                    const paid =
                      exam.hasPaid === true || paymentStatuses[id] === true;
                    return (
                      <article
                        className={`library-card ${vip ? "is-vip" : ""}`}
                        key={id}
                      >
                        <div className="library-card-top">
                          <span className="library-part-tag">
                            {part === 0 ? "FULL TEST" : `PART ${part}`}
                          </span>
                          <span
                            className={`library-access-tag ${vip ? "vip" : ""}`}
                          >
                            {paid ? (
                              <>
                                <CheckCircle size={13} /> Đã mở khóa
                              </>
                            ) : vip ? (
                              <>
                                <Lock size={13} /> VIP
                              </>
                            ) : (
                              "Miễn phí"
                            )}
                          </span>
                        </div>
                        <div className="library-card-icon" aria-hidden="true">
                          {part > 0 && part < 5 ? (
                            <Headphones size={27} />
                          ) : (
                            <BookOpen size={27} />
                          )}
                        </div>
                        <p className="library-card-kind">
                          {partNames[part] || "Luyện tập TOEIC"}
                        </p>
                        <h3>{exam.title || exam.name}</h3>
                        <div className="library-card-meta">
                          <span>
                            <Clock size={15} />
                            {exam.timeLimit || 120} phút
                          </span>
                          <span>
                            <BookOpen size={15} />
                            {exam.totalQuestions ??
                              exam.questions?.length ??
                              "—"}{" "}
                            câu
                          </span>
                        </div>
                        {exam.level && (
                          <span className="library-level">
                            Độ khó: {exam.level}
                          </span>
                        )}
                        <div className="library-card-footer">
                          <span>
                            {vip && !paid
                              ? money(exam.price ?? 50000)
                              : paid
                                ? "Sẵn sàng luyện tập"
                                : "Bắt đầu miễn phí"}
                          </span>
                          <button
                            disabled={busyId !== null}
                            aria-label={`${vip && !paid ? "Mở khóa" : "Làm bài"} ${exam.title || exam.name}`}
                            onClick={() => startExam(exam)}
                          >
                            {busyId === id
                              ? "Đang mở…"
                              : vip && !paid
                                ? "Mở khóa"
                                : "Làm bài"}
                            {busyId === id ? (
                              <Loader size={17} className="library-spinner" />
                            ) : (
                              <ArrowUpRight size={17} />
                            )}
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              ) : (
                <div className="library-state">
                  <Search size={32} />
                  <h3>Chưa tìm thấy đề phù hợp</h3>
                  <p>Thử từ khóa khác hoặc thay đổi bộ lọc.</p>
                  <button onClick={resetFilters}>Xóa bộ lọc</button>
                </div>
              )}
            </>
          ) : !isAuthenticated ? (
            <div className="library-state">
              <Lock size={32} />
              <h3>Đăng nhập để xem lịch sử</h3>
              <p>Kết quả luyện tập được lưu riêng cho tài khoản của bạn.</p>
              <Link to="/login">Đăng nhập</Link>
            </div>
          ) : !historyList.length ? (
            <div className="library-state">
              <History size={32} />
              <h3>Hành trình bắt đầu từ bài thi đầu tiên</h3>
              <p>Chọn một đề để luyện tập và theo dõi tiến bộ tại đây.</p>
              <button onClick={() => setActiveTab("exams")}>
                Khám phá kho đề
              </button>
            </div>
          ) : (
            <div className="library-history">
              <table>
                <caption className="visually-hidden">
                  Lịch sử làm bài TOEIC
                </caption>
                <thead>
                  <tr>
                    <th>Đề thi</th>
                    <th>Ngày làm</th>
                    <th>Thời gian</th>
                    <th>Số câu đúng</th>
                    <th>
                      <span className="visually-hidden">Xem kết quả</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {historyList.map((item, index) => {
                    const total =
                        item.answers?.length || item.totalQuestions || 0,
                      correct = item.answers
                        ? item.answers.filter((a) => a.isCorrect).length
                        : item.totalCorrect || 0;
                    return (
                      <tr key={item._id || index}>
                        <td>
                          <strong>
                            {item.quizData?.title ||
                              item.quizId?.title ||
                              item.quizTitle ||
                              `Bài thi ${index + 1}`}
                          </strong>
                        </td>
                        <td>{date(item.createdAt)}</td>
                        <td>
                          {Math.floor((item.timeSpent || 0) / 60)}p{" "}
                          {(item.timeSpent || 0) % 60}s
                        </td>
                        <td>
                          <span className="library-result-count">
                            {correct} / {total}
                          </span>
                        </td>
                        <td>
                          <Link to={`/quiz-result/${item._id}`}>
                            Xem kết quả <ArrowUpRight size={15} />
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
};
export default ExamPage;
