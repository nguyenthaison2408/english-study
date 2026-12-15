import { useState } from "react";
export default function Avatar({ user, size = 36 }) {
  const [failed, setFailed] = useState(false);
  const initials = (user?.name || "Học viên")
    .trim()
    .split(/\s+/)
    .slice(-2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
  return user?.avatar && !failed ? (
    <img
      className="ths-avatar"
      src={user.avatar}
      width={size}
      height={size}
      alt=""
      onError={() => setFailed(true)}
    />
  ) : (
    <span
      className="ths-avatar"
      aria-hidden="true"
      style={{ width: size, height: size }}
    >
      {initials}
    </span>
  );
}
