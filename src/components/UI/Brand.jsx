import { BookOpen } from "lucide-react";
import { Link } from "react-router-dom";
export default function Brand() {
  return (
    <Link
      className="ths-brand"
      to="/"
      aria-label="THS English — Luyện thi TOEIC — Trang chủ"
    >
      <span className="ths-brand__mark">
        <BookOpen size={22} />
      </span>
      <span className="ths-brand__wordmark">
        <span>
          THS<span className="ths-brand__english">English</span>
          <b>.</b>
        </span>
        <small className="ths-brand__tagline">LUYỆN THI TOEIC</small>
      </span>
    </Link>
  );
}
