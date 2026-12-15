import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Pencil,
  ArrowUpRight,
  Users,
  Mail,
  CalendarDays,
  BookOpen,
  LogOut,
} from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import SideBar from "./SideBar";
import Avatar from "../UI/Avatar";
import UpdateProfileModal from "./UpdateProfileModal";
import "./UserProfile.scss";
export default function UserProfile() {
  const { user, updateProfile, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const update = async (data) => {
    const result = await updateProfile(data);
    if (!result.success) throw new Error(result.error);
    return result;
  };
  return (
    <div className="ths-profile">
      <SideBar />
      <main>
        <p className="ths-eyebrow">THÔNG TIN CÁ NHÂN</p>
        <h1>Góc nhỏ của bạn.</h1>
        <p className="ths-profile__intro">
          Quản lý hồ sơ và tiếp tục hành trình học tập.
        </p>
        {user ? (
          <>
            <section className="ths-profile__card">
              <Avatar user={user} size={80} />
              <div>
                <h2>{user.name || "Học viên"}</h2>
                <p>
                  <Mail size={14} />
                  {user.email}
                </p>
                <p>
                  <CalendarDays size={14} />
                  Tham gia{" "}
                  {user.createdAt
                    ? new Date(user.createdAt).toLocaleDateString("vi-VN")
                    : "THS English"}
                </p>
              </div>
              <button
                className="ths-button ths-button--light"
                onClick={() => setOpen(true)}
              >
                <Pencil size={16} /> Sửa hồ sơ
              </button>
            </section>
            <section className="ths-profile__stats">
              <div>
                <span>Điểm kinh nghiệm</span>
                <strong>
                  {Number(user.xpPoints || 0).toLocaleString("vi-VN")}{" "}
                  <small>XP</small>
                </strong>
              </div>
              <div>
                <span>Cấp độ hiện tại</span>
                <strong>{user.level || 1}</strong>
              </div>
            </section>
            <div className="ths-profile__links">
              <Link to="/homepage">
                <BookOpen size={25} />
                <h3>Hành trình học tập</h3>
                <p>Xem bài luyện gần đây và kết quả của bạn.</p>
                <span>
                  Vào góc học tập <ArrowUpRight size={17} />
                </span>
              </Link>
              <Link to="/forum">
                <Users size={25} />
                <h3>Tìm thêm bạn học</h3>
                <p>Kết nối trong cộng đồng, cùng học và chia sẻ.</p>
                <span>
                  Khám phá cộng đồng <ArrowUpRight size={17} />
                </span>
              </Link>
            </div>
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
