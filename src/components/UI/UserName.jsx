import { useIdentity } from "../../contexts/IdentityContext";
export const BADGE_LEVELS = [20, 40, 60, 80, 100, 120, 140, 160, 180, 200];
export function BadgeMark({ level, size = 24, locked = false }) {
  const milestone = Math.min(
    200,
    Math.floor(Math.max(0, Number(level) || 0) / 20) * 20,
  );
  if (!milestone) return null;
  return (
    <span
      className={
        "level-badge-mark tier-" + milestone + (locked ? " is-locked" : "")
      }
      style={{ width: size, height: size }}
      title={"Huy hiệu cấp " + milestone + (locked ? " · Chưa đạt" : "")}
    >
      <svg
        viewBox="0 0 32 36"
        width={size}
        height={size}
        role="img"
        aria-label={"Huy hiệu cấp " + milestone + (locked ? ", chưa đạt" : "")}
      >
        <path
          d="M16 2L29 7V18C29 25 24 30 16 34C8 30 3 25 3 18V7L16 2Z"
          fill="currentColor"
          fillOpacity=".16"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M10 11L16 7L22 11"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="none"
        />
        <text
          x="16"
          y="24"
          textAnchor="middle"
          fill="currentColor"
          fontSize="10"
          fontWeight="600"
        >
          {milestone}
        </text>
      </svg>
    </span>
  );
}
export default function UserName({
  user,
  userId,
  name,
  level,
  className = "",
}) {
  const id = userId || user?.userId || user?._id;
  const current = useIdentity(id);
  const identity = current || user;
  const title = identity?.name || name || "Học viên";
  const achieved = identity?.level ?? level ?? 1;
  return (
    <span className={"identity-name " + className} title={title}>
      <BadgeMark level={achieved} />
      <span className="identity-name__text">{title}</span>
    </span>
  );
}
export function BadgeCollection({ level = 1 }) {
  return (
    <section className="badge-collection" aria-label="Huy hiệu cấp độ">
      <header>
        <h2>Huy hiệu học tập</h2>
        <p>Mỗi 20 cấp mở một huy hiệu mới · tối đa cấp 200</p>
      </header>
      <div className="badge-collection__grid">
        {BADGE_LEVELS.map((value) => (
          <div
            key={value}
            className={Number(level) >= value ? "is-earned" : "is-locked"}
          >
            <BadgeMark level={value} size={46} locked={Number(level) < value} />
            <span>Cấp {value}</span>
            <small>{Number(level) >= value ? "Đã đạt" : "Chưa mở"}</small>
          </div>
        ))}
      </div>
    </section>
  );
}
