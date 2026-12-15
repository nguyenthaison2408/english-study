import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowUpRight,
  RefreshCw,
  BarChart3,
  Wallet,
  Users,
  BookOpen,
  ClipboardList,
  CreditCard,
} from "lucide-react";
import api from "../../../utils/axios.config";
import UserName from "../../UI/UserName";
import { formatMoney } from "../../../contexts/WalletContext";
import "./DashBoard.scss";
function ActivityChart({ series = [] }) {
  const [table, setTable] = useState(false),
    max = Math.max(1, ...series.map((d) => d.attempts)),
    x = (i) => 44 + (i * 650) / Math.max(1, series.length - 1),
    y = (v) => 180 - (v / max) * 140,
    points = series.map((d, i) => `${x(i)},${y(d.attempts)}`).join(" ");
  return (
    <>
      <div className="growth-chart">
        <svg
          viewBox="0 0 720 220"
          role="img"
          aria-label="Số lượt làm bài đã nộp theo ngày"
        >
          {[0, 0.5, 1].map((t) => (
            <g key={t}>
              <line
                x1="44"
                x2="694"
                y1={y(t * max)}
                y2={y(t * max)}
                stroke="var(--site-line)"
              />
              <text
                x="32"
                y={y(t * max) + 4}
                textAnchor="end"
                fill="var(--site-muted)"
                fontSize="12"
              >
                {Number((t * max).toFixed(1))}
              </text>
            </g>
          ))}
          {series.length > 0 && (
            <>
              <polygon
                points={`44,180 ${points} ${x(series.length - 1)},180`}
                fill="var(--site-accent)"
                opacity=".08"
              />
              <polyline
                points={points}
                fill="none"
                stroke="var(--site-accent)"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              {series.map((d, i) => (
                <g key={d.date}>
                  <circle
                    cx={x(i)}
                    cy={y(d.attempts)}
                    r="4"
                    fill="var(--site-accent)"
                  >
                    <title>
                      {d.date}: {d.attempts} lượt làm bài
                    </title>
                  </circle>
                  {(i === 0 ||
                    i === series.length - 1 ||
                    i % Math.ceil(series.length / 5) === 0) && (
                    <text
                      x={x(i)}
                      y="208"
                      textAnchor="middle"
                      fill="var(--site-muted)"
                      fontSize="11"
                    >
                      {d.date.slice(8)}/{d.date.slice(5, 7)}
                    </text>
                  )}
                </g>
              ))}
            </>
          )}
        </svg>
      </div>
      <button
        type="button"
        className="growth-table-toggle"
        aria-expanded={table}
        onClick={() => setTable((v) => !v)}
      >
        {table ? "Ẩn" : "Xem"} bảng số liệu
      </button>
      {table && (
        <div className="table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th>Ngày</th>
                <th>Lượt làm bài</th>
                <th>Học viên mới</th>
                <th>Tỉ lệ đúng TB</th>
              </tr>
            </thead>
            <tbody>
              {series.map((d) => (
                <tr key={d.date}>
                  <td>{d.date}</td>
                  <td>{d.attempts}</td>
                  <td>{d.registrations}</td>
                  <td>{d.accuracy == null ? "—" : d.accuracy + "%"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
export default function Dashboard() {
  const navigate = useNavigate(),
    [days, setDays] = useState(14),
    [stats, setStats] = useState(null),
    [busy, setBusy] = useState(true),
    [error, setError] = useState(""),
    [retry, setRetry] = useState(0);
  useEffect(() => {
    let alive = true;
    setBusy(true);
    setError("");
    api
      .get("/dashboard/stats", { params: { days } })
      .then((res) => {
        if (alive) setStats(res.data.data);
      })
      .catch(() => {
        if (alive) setError("Chưa tải được số liệu thống kê.");
      })
      .finally(() => {
        if (alive) setBusy(false);
      });
    return () => {
      alive = false;
    };
  }, [days, retry]);
  const overview = stats?.overview || {},
    growth = stats?.growth || {},
    wallet = growth.walletDemo || {};
  const totalParts = Math.max(1, overview.totalQuizzes || 0);
  return (
    <div className="admin-dashboard-container growth-dashboard">
      <header className="growth-heading">
        <div>
          <p className="ths-eyebrow">THS English / Tổng quan</p>
          <h1>Nhịp học TOEIC</h1>
          <p>
            Lượt luyện tập, học viên và ví mô phỏng trong cùng một góc nhìn.
          </p>
        </div>
        <button
          className="growth-refresh"
          type="button"
          disabled={busy}
          onClick={() => setRetry((v) => v + 1)}
        >
          <RefreshCw size={16} />
          {busy ? "Đang tải…" : "Làm mới"}
        </button>
      </header>
      {error && (
        <p role="alert" className="wallet-error">
          {error}
        </p>
      )}
      <section className="growth-kpis" aria-label="Tổng quan hệ thống">
        {[
          [Users, "Học viên", overview.totalStudents],
          [BookOpen, "Đề luyện TOEIC", overview.totalQuizzes],
          [ClipboardList, "Lượt bài đã nộp", overview.totalResults],
          [CreditCard, "Giao dịch VNPay", formatMoney(overview.totalRevenue)],
        ].map(([Icon, label, value]) => (
          <article key={label}>
            <span>
              <Icon size={17} strokeWidth={1.5} />
              {label}
            </span>
            <strong>
              {stats
                ? typeof value === "number"
                  ? value.toLocaleString("vi-VN")
                  : value
                : "—"}
            </strong>
            <small>
              {label === "Giao dịch VNPay"
                ? "Không gồm ví mô phỏng"
                : "Tổng tích lũy"}
            </small>
          </article>
        ))}
      </section>
      <div className="growth-main-grid">
        <section className="growth-panel growth-activity">
          <header>
            <div>
              <h2>Luyện tập theo ngày</h2>
              <p>
                {growth.totals?.attempts || 0} lượt nộp bài ·{" "}
                {growth.totals?.registrations || 0} học viên mới trong {days}{" "}
                ngày
              </p>
            </div>
            <div className="growth-ranges" aria-label="Khoảng thống kê">
              {[7, 14, 30].map((value) => (
                <button
                  type="button"
                  key={value}
                  aria-pressed={days === value}
                  onClick={() => setDays(value)}
                >
                  {value} ngày
                </button>
              ))}
            </div>
          </header>
          <ActivityChart series={growth.series || []} />
          <p className="growth-chart-note">
            Dữ liệu thực từ lịch sử làm bài · múi giờ Việt Nam
          </p>
        </section>
        <section className="growth-panel growth-wallet">
          <header>
            <Wallet size={22} strokeWidth={1.5} />
            <h2>Ví mô phỏng</h2>
          </header>
          <p className="growth-demo-label">
            Dữ liệu kiểm thử · không phải doanh thu tiền thật
          </p>
          <dl>
            <div>
              <dt>Số dư hiện tại</dt>
              <dd>{formatMoney(wallet.currentBalance)}</dd>
            </div>
            <div>
              <dt>Nạp trong {days} ngày</dt>
              <dd>{formatMoney(wallet.topups)}</dd>
            </div>
            <div>
              <dt>Mua đề trong {days} ngày</dt>
              <dd>{formatMoney(wallet.spending)}</dd>
            </div>
          </dl>
          <footer>
            {wallet.topupCount || 0} lượt nạp · {wallet.purchaseCount || 0} lượt
            mua · {wallet.accounts || 0} ví
          </footer>
        </section>
        <section className="growth-panel growth-recent">
          <header>
            <h2>Lượt thi gần đây</h2>
            <button
              type="button"
              onClick={() => navigate("/admin/manage-quiz")}
            >
              Quản lý đề
              <ArrowUpRight size={16} />
            </button>
          </header>
          <div className="table-responsive">
            <table className="table">
              <thead>
                <tr>
                  <th>Học viên</th>
                  <th>Bài luyện</th>
                  <th>Điểm</th>
                  <th>Thời gian</th>
                </tr>
              </thead>
              <tbody>
                {!stats?.recentActivities?.length ? (
                  <tr>
                    <td colSpan={4}>Chưa có lượt làm bài</td>
                  </tr>
                ) : (
                  stats.recentActivities.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <UserName
                          userId={item.userId}
                          name={item.userName}
                          level={item.userLevel}
                        />
                      </td>
                      <td>
                        <strong>{item.quizTitle}</strong>
                        <small>{item.part}</small>
                      </td>
                      <td>{item.score}</td>
                      <td>
                        {new Date(item.completedAt).toLocaleString("vi-VN", {
                          day: "2-digit",
                          month: "2-digit",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
        <section className="growth-panel growth-parts">
          <header>
            <BarChart3 size={20} />
            <h2>Kho đề theo Part</h2>
          </header>
          <ol>
            {stats?.partDistribution?.map((item) => (
              <li key={item.part}>
                <div>
                  <span>{item.part}</span>
                  <strong>{item.count} đề</strong>
                </div>
                <div className="growth-part-track">
                  <span
                    style={{ width: (item.count / totalParts) * 100 + "%" }}
                  />
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>
      <section className="growth-panel growth-leaders">
        <header>
          <h2>Tiến độ học tập</h2>
          <p>5 học viên có XP cao nhất</p>
        </header>
        <ol>
          {growth.leaders?.map((person) => (
            <li key={person.userId}>
              <UserName user={person} />
              <span>
                Cấp {person.level} · {person.xpPoints.toLocaleString("vi-VN")}{" "}
                XP
              </span>
            </li>
          ))}
        </ol>
      </section>
      <nav className="growth-quick" aria-label="Tác vụ quản trị">
        <button type="button" onClick={() => navigate("/admin/manage-quiz")}>
          Quản lý đề TOEIC
          <ArrowUpRight size={17} />
        </button>
        <button type="button" onClick={() => navigate("/admin/manage-users")}>
          Xem học viên
          <ArrowUpRight size={17} />
        </button>
        <button type="button" onClick={() => navigate("/admin/manage-pay")}>
          Lịch sử VNPay
          <ArrowUpRight size={17} />
        </button>
        <button
          type="button"
          onClick={() => navigate("/admin/manage-contacts")}
        >
          Phản hồi học viên
          <ArrowUpRight size={17} />
        </button>
      </nav>
    </div>
  );
}
