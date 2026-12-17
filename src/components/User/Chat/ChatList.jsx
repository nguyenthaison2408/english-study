import UserName from "../../UI/UserName";
import { useState } from "react";
import { Search, Users } from "lucide-react";
import { Link } from "react-router-dom";
import Avatar from "../../UI/Avatar";
import "./ChatApp.scss";
export default function ChatList({
  users = [],
  loading,
  selectedUser,
  onSelect,
}) {
  const [search, setSearch] = useState("");
  const filtered = users.filter((u) =>
    (u.name || "")
      .toLocaleLowerCase("vi")
      .includes(search.toLocaleLowerCase("vi")),
  );
  return (
    <section className="chat-list" aria-label="Bạn bè">
      <div className="chat-list__heading">
        <p className="ths-eyebrow">Cùng nhau tiến bộ</p>
        <h2>
          Bạn học<span>{users.length}</span>
        </h2>
      </div>
      <label className="chat-search">
        <Search size={17} />
        <span className="visually-hidden">Tìm bạn bè</span>
        <input
          type="search"
          placeholder="Tìm bạn bè…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </label>
      <div className="list-container">
        {loading ? (
          <p className="chat-list-state" role="status">
            Đang tải bạn bè…
          </p>
        ) : !users.length ? (
          <div className="chat-list-state">
            <Users size={28} />
            <h3>Thêm một người bạn.</h3>
            <p>Kết nối với bạn học trong cộng đồng để bắt đầu trò chuyện.</p>
            <Link to="/forum">Tìm bạn học ↗</Link>
          </div>
        ) : !filtered.length ? (
          <p className="chat-list-state">Không tìm thấy bạn phù hợp.</p>
        ) : (
          filtered.map((user) => (
            <button
              key={user.userId}
              aria-pressed={selectedUser?.userId === user.userId}
              className={
                "chat-item " +
                (selectedUser?.userId === user.userId ? "active" : "")
              }
              onClick={() => onSelect(user)}
            >
              <span
                className={"avatar-wrapper " + (user.isOnline ? "online" : "")}
              >
                <Avatar user={user} size={36} />
              </span>
              <span className="chat-info">
                <strong>
                  <UserName user={user} name="Bạn học" />
                </strong>
                <small>
                  {user.isOnline ? "Đang trực tuyến" : "Nhấn để trò chuyện"}
                </small>
              </span>
            </button>
          ))
        )}
      </div>
    </section>
  );
}
