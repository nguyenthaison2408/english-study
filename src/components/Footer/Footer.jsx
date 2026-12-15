import { Link } from "react-router-dom";
import Brand from "../UI/Brand";
import "./Footer.scss";
export default function Footer() {
  return (
    <footer className="ths-footer">
      <div>
        <Brand />
        <p>
          Luyện TOEIC Listening & Reading. Vững từng Part, tiến bộ mỗi ngày.
        </p>
      </div>
      <nav aria-label="Liên kết cuối trang">
        <Link to="/exams">Luyện thi TOEIC</Link>
        <Link to="/vocab">Khám phá từ vựng</Link>
        <Link to="/chatpage">Trợ lý AI</Link>
      </nav>
      <small>
        © {new Date().getFullYear()} THS English · Website luyện thi TOEIC
      </small>
    </footer>
  );
}
