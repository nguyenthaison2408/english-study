import UserName from "../UI/UserName";
import { WalletButton } from "../../contexts/WalletContext";
import { BadgeCollection } from "../UI/UserName";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Pencil,
  ArrowUpRight,
  Users,
  Mail,
  CalendarDays,
  BookOpen,
  LogOut,
  QrCode,
  MessageSquareText as Sparkles,
  Trophy,
  GraduationCap,
  CheckCircle2,
} from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import { usePayment } from "../../hooks/usePayment";
import { getQuizHistory } from "../../services/quizService";
import SideBar from "./SideBar";
import Avatar from "../UI/Avatar";
import LearningArt from "../UI/LearningArt";
import UpdateProfileModal from "./UpdateProfileModal";
import "./UserProfile.scss";
export default function UserProfile() {
  const { user, updateProfile, logout } = useAuth();
  const { openPaymentOptions } = usePayment();
  const [open, setOpen] = useState(false);
  const [history, setHistory] = useState(null);
  useEffect(() => {
    let alive = true;
    getQuizHistory()
      .then((res) => {
        const rows = res?.data || res?.DT || res;
        if (alive) setHistory(Array.isArray(rows) ? rows : []);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);
  const update = async (data) => {
    const result = await updateProfile(data);
    if (!result.success) throw Error(result.error);
    return result;
  };
  const xp = Number(user?.xpPoints || 0),
    level = Math.min(200, Number(user?.level || 1)),
    progress =
      level === 200 ? 100 : Math.min(100, Math.max(0, xp - (level - 1) * 100));
  return (
    <div className="ths-profile revision-profile">
      <SideBar />
      <main>
        <div className="profile-page-heading">
          <div>
            <p className="ths-eyebrow">Hồ sơ học tập</p>
            <h1>Hồ sơ học tập TOEIC</h1>
          </div>
          <button className="profile-edit" onClick={() => setOpen(true)}>
            <Pencil size={16} /> Chỉnh sửa hồ sơ
          </button>
        </div>
        {user ? (
          <>
            <section className="profile-member-cover">
              <div className="profile-member-copy">
                <span className="profile-member-badge">
                  <GraduationCap size={15} /> Học viên THS English
                </span>
                <div className="profile-member-identity">
                  <Avatar user={user} size={76} />
                  <div>
                    <h2>
                      <UserName user={user} />
                    </h2>
                    <span>
                      <Sparkles size={13} /> Level {level} · Cứ học, rồi sẽ tiến
                      bộ.
                    </span>
                  </div>
                </div>
                <p>
                  Mỗi từ mới, mỗi bài luyện đều là một phần
                  <br />
                  trong câu chuyện học tiếng Anh của bạn.
                </p>
              </div>
              <LearningArt />
            </section>
            <div className="profile-information">
              <div>
                <span className="profile-info-icon">
                  <Mail size={19} />
                </span>
                <span>
                  <small>Email tài khoản</small>
                  <strong>{user.email}</strong>
                </span>
              </div>
              <div>
                <span className="profile-info-icon">
                  <CalendarDays size={19} />
                </span>
                <span>
                  <small>Thành viên từ</small>
                  <strong>
                    {user.createdAt
                      ? new Date(user.createdAt).toLocaleDateString("vi-VN")
                      : "—"}
                  </strong>
                </span>
              </div>
            </div>
            <section className="profile-achievements">
              <article className="profile-xp">
                <span>
                  <Trophy size={22} />
                </span>
                <p>Điểm kinh nghiệm</p>
                <strong>
                  {xp.toLocaleString("vi-VN")} <small>XP</small>
                </strong>
                <small>
                  Tích lũy từ từ vựng mới và bài luyện đủ điều kiện.
                </small>
              </article>
              <article className="profile-completed">
                <span>
                  <CheckCircle2 size={22} />
                </span>
                <p>Bài luyện hoàn thành</p>
                <strong>
                  {history ? history.length : "—"} <small>bài</small>
                </strong>
                <small>Kết quả được lưu trong lịch sử học tập.</small>
              </article>
              <article className="profile-level">
                <span>
                  <Sparkles size={22} />
                </span>
                <p>Cấp độ hiện tại</p>
                <strong>Level {level}</strong>
                <div
                  className="profile-level-progress"
                  role="progressbar"
                  aria-label="Tiến độ cấp độ"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={progress}
                >
                  <span style={{ width: progress + "%" }} />
                </div>
                <small>
                  {level === 200
                    ? "Đã đạt cấp tối đa"
                    : 100 - progress + " XP nữa để tới cấp tiếp theo."}
                </small>
              </article>
            </section>
            <BadgeCollection level={level} />
            <div className="profile-wallet">
              <WalletButton />
            </div>
            <section className="profile-checkout-banner">
              <div className="profile-qr-mark">
                <QrCode size={37} />
              </div>
              <div>
                <span className="profile-mini-label">Đề luyện có phí</span>
                <h2>Thanh toán QR cho đề luyện</h2>
                <p>
                  Chọn đề, xem mã và theo dõi quyền truy cập ngay trên website.
                </p>
              </div>
              <button className="ths-button" onClick={openPaymentOptions}>
                Thanh toán QR <ArrowUpRight size={17} />
              </button>
            </section>
            <section className="profile-next">
              <header>
                <p className="ths-eyebrow">Tiếp tục học</p>
                <h2>Tiếp tục luyện TOEIC</h2>
              </header>
              <div className="ths-profile__links">
                <Link to="/homepage">
                  <BookOpen size={27} />
                  <h3>Nhìn lại tiến bộ</h3>
                  <p>Xem các bài luyện gần đây và những điều đã làm được.</p>
                  <span>
                    Vào góc học tập <ArrowUpRight size={17} />
                  </span>
                </Link>
                <Link to="/forum">
                  <Users size={27} />
                  <h3>Học cùng cộng đồng</h3>
                  <p>Chia sẻ một mẹo hay, gửi tài liệu và kết nối bạn học.</p>
                  <span>
                    Khám phá cộng đồng <ArrowUpRight size={17} />
                  </span>
                </Link>
              </div>
            </section>
            <button className="ths-profile__logout" onClick={logout}>
              <LogOut size={16} /> Đăng xuất tài khoản
            </button>
            <UpdateProfileModal
              isOpen={open}
              onClose={() => setOpen(false)}
              currentUser={user}
              onUpdate={update}
            />
          </>
        ) : (
          <p role="status">Đang tải hồ sơ…</p>
        )}
      </main>
    </div>
  );
}
