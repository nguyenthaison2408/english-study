import { Link } from "react-router-dom";
import Brand from "../UI/Brand";
import "./Footer.scss";
export default function Footer() {
  return (
    <footer className="ths-footer">
      <div>
        <Brand />
        <p>Mỗi ngày một chút. Tiến bộ theo cách của bạn.</p>
      </div>
      <nav aria-label="Liên kết cuối trang">
        <Link to="/exams">Luyện thi TOEIC</Link>
        <Link to="/vocab">Khám phá từ vựng</Link>
        <Link to="/chatpage">Trợ lý AI</Link>
      </nav>
      <small>
        © {new Date().getFullYear()} THS English · Học tập & luyện tập
      </small>
    </footer>
  );
}
