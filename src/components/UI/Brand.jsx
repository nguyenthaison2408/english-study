import { BookOpen } from "lucide-react";
import { Link } from "react-router-dom";
export default function Brand() {
  return (
    <Link className="ths-brand" to="/" aria-label="THS English — Trang chủ">
      <span className="ths-brand__mark">
        <BookOpen size={22} />
      </span>
      <span>
        THS<span className="ths-brand__english">English</span>
        <b>.</b>
      </span>
    </Link>
  );
}
