import { useState } from "react";
import { Link } from "react-router-dom";
import { Outlet } from "react-router";
import { Menu, X, ArrowUpRight } from "lucide-react";
import SideBar from "./SideBar";
import ThemeToggle from "../UI/ThemeToggle";
import "./Admin.scss";
export default function Admin() {
  const [collapsed, setCollapsed] = useState(
    () => window.matchMedia("(max-width: 800px)").matches,
  );
  return (
    <div
      onKeyDown={(event) => {
        if (event.key === "Escape") setCollapsed(true);
      }}
      className={
        "admin-container unslop-admin" + (collapsed ? " is-collapsed" : "")
      }
    >
      <div className="admin-sidebar" id="admin-navigation">
        <SideBar
          collapsed={collapsed}
          onNavigate={() => {
            if (window.matchMedia("(max-width: 800px)").matches)
              setCollapsed(true);
          }}
        />
      </div>
      <button
        type="button"
        className="admin-nav-scrim"
        aria-label="Đóng menu quản trị"
        hidden={collapsed}
        onClick={() => setCollapsed(true)}
      />
      <div className="admin-content">
        <header className="admin-header">
          <button
            className="admin-nav-toggle"
            type="button"
            aria-label={
              collapsed ? "Mở menu quản trị" : "Thu gọn menu quản trị"
            }
            aria-expanded={!collapsed}
            aria-controls="admin-navigation"
            onClick={() => setCollapsed((v) => !v)}
          >
            {collapsed ? <Menu size={18} /> : <X size={18} />}
          </button>
          <span>Quản trị TOEIC</span>
          <div className="admin-header-actions">
            <ThemeToggle compact />
            <Link to="/">
              Xem website <ArrowUpRight size={16} />
            </Link>
          </div>
        </header>
        <main className="admin-main">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
