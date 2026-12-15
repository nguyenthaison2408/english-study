import UserName from "../UI/UserName";
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  BookOpen,
  MessageSquare,
  CreditCard,
  LogOut,
} from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import Brand from "../UI/Brand";
import Avatar from "../UI/Avatar";
import "./SideBar.scss";
const links = [
  ["/admin", "Tổng quan", LayoutDashboard],
  ["/admin/manage-users", "Học viên", Users],
  ["/admin/manage-quiz", "Đề thi TOEIC", BookOpen],
  ["/admin/manage-contacts", "Phản hồi học viên", MessageSquare],
  ["/admin/manage-pay", "Lịch sử thanh toán", CreditCard],
];
export default function SideBar({ collapsed, onNavigate }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  return (
    <aside className={"sidebar" + (collapsed ? " collapsed" : "")}>
      <div className="sidebar-header">
        <Brand />
        <p>Quản trị nội dung</p>
      </div>
      <div className="sidebar-content">
        <nav className="sidebar-nav" aria-label="Điều hướng quản trị">
          {links.map(([to, label, Icon]) => (
            <NavLink
              end={to === "/admin"}
              key={to}
              to={to}
              className="nav-item"
              onClick={onNavigate}
              title={collapsed ? label : undefined}
            >
              <Icon className="nav-icon" size={18} strokeWidth={1.5} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </div>
      <footer className="sidebar-footer">
        <div className="admin-identity">
          <Avatar user={user} />
          <span>
            <strong>
              <UserName user={user} name="Quản trị viên" />
            </strong>
            <small>Quản trị viên</small>
          </span>
        </div>
        <button
          type="button"
          className="footer-btn"
          onClick={() => {
            logout();
            navigate("/adminlogin");
          }}
          aria-label="Đăng xuất quản trị"
        >
          <LogOut size={18} strokeWidth={1.5} />
          <span>Đăng xuất</span>
        </button>
      </footer>
    </aside>
  );
}
