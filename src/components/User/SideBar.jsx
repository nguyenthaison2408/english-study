import UserName from "../UI/UserName";
import { WalletButton } from "../../contexts/WalletContext";
import ThemeToggle from "../UI/ThemeToggle";
import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Offcanvas } from "react-bootstrap";
import {
  LayoutDashboard,
  MessageCircle,
  BookOpen,
  Users,
  UserRound,
  ClipboardList,
  MessageSquareText as Sparkles,
  Menu,
  ArrowUpRight,
} from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import Brand from "../UI/Brand";
import Avatar from "../UI/Avatar";
import "./SideBar.scss";
const items = [
  ["/homepage", "Tổng quan", LayoutDashboard],
  ["/exams", "Luyện thi TOEIC", ClipboardList],
  ["/vocab2", "Từ vựng TOEIC", BookOpen],
  ["/chatpage", "Trợ lý AI", Sparkles],
  ["/chatapp", "Trò chuyện", MessageCircle],
  ["/forum", "Cộng đồng", Users],
  ["/userprofile", "Tài khoản", UserRound],
];
export default function SideBar() {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const content = (
    <>
      <Brand />
      <p className="learner-sidebar__eyebrow">Góc luyện TOEIC</p>
      <nav aria-label="Điều hướng học tập">
        {items.map(([to, label, Icon]) => (
          <NavLink key={to} to={to} onClick={() => setOpen(false)}>
            <Icon size={18} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="learner-sidebar__tip">
        <Sparkles size={22} />
        <strong>Luyện TOEIC theo Part</strong>
        <p>Một bài luyện hôm nay là một bước tiến cho ngày mai.</p>
        <Link to="/exams">
          Chọn bài luyện <ArrowUpRight size={14} />
        </Link>
      </div>
      <WalletButton />
      <ThemeToggle />
      <Link className="learner-sidebar__user" to="/userprofile">
        <Avatar user={user} />
        <span>
          <strong>
            <UserName user={user} />
          </strong>
          <small>Hồ sơ học tập</small>
        </span>
      </Link>
    </>
  );
  return (
    <>
      <aside className="learner-sidebar">{content}</aside>
      <div className="learner-mobile-bar">
        <Brand />
        <ThemeToggle compact />
        <button onClick={() => setOpen(true)} aria-label="Mở menu học tập">
          <Menu size={22} />
        </button>
      </div>
      <Offcanvas
        className="learner-drawer"
        show={open}
        onHide={() => setOpen(false)}
      >
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>Menu học tập</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>{content}</Offcanvas.Body>
      </Offcanvas>
    </>
  );
}
