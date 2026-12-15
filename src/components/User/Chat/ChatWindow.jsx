import { useEffect, useState, useRef } from "react";
import { MessageCircle, ArrowUp, ArrowLeft } from "lucide-react";
import Avatar from "../../UI/Avatar";
import chatService from "../../../services/chatService";
import "./ChatApp.scss";
export default function ChatWindow({
  chat,
  friend,
  currentUserId,
  onMessageSent,
  onBack,
}) {
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const body = useRef(null);
  const sending = useRef(false);
  const activeFriend = useRef(friend?.userId);
  activeFriend.current = friend?.userId;
  const messages = chat?.messages || [];
  useEffect(() => {
    if (body.current) body.current.scrollTop = body.current.scrollHeight;
  }, [messages.length, friend?.userId]);
  useEffect(() => {
    setInput("");
    setError("");
  }, [friend?.userId]);
  const send = async (e) => {
    e.preventDefault();
    if (!input.trim() || sending.current || !friend) return;
    const recipient = friend.userId,
      text = input.trim();
    sending.current = true;
    setPending(true);
    setError("");
    try {
      await chatService.sendChat(recipient, text);
      if (activeFriend.current === recipient) setInput("");
      await onMessageSent?.();
    } catch {
      if (activeFriend.current === recipient)
        setError(
          "Chưa gửi được tin nhắn. Nội dung vẫn được giữ để bạn thử lại.",
        );
    } finally {
      sending.current = false;
      setPending(false);
    }
  };
  if (!friend)
    return (
      <div className="no-chat">
        <span>
          <MessageCircle size={38} />
        </span>
        <h2>Một lời chào, một kết nối mới.</h2>
        <p>
          Chọn một người bạn để trao đổi bài học
          <br />
          hoặc cùng luyện tiếng Anh mỗi ngày.
        </p>
      </div>
    );
  return (
    <section
      className="chat-window"
      aria-label={"Trò chuyện với " + friend.name}
    >
      <header className="chat-header">
        <button
          className="chat-back"
          onClick={onBack}
          aria-label="Về danh sách bạn bè"
        >
          <ArrowLeft size={20} />
        </button>
        <Avatar user={friend} size={39} />
        <div>
          <h3>{friend.name}</h3>
          <small>
            {friend.isOnline ? "Đang trực tuyến" : "Bạn học THS English"}
          </small>
        </div>
      </header>
      <div
        className="chat-body"
        ref={body}
        role="log"
        aria-live="polite"
        aria-relevant="additions"
      >
        {!messages.length && (
          <p className="chat-first-message">Bắt đầu bằng một lời chào nhé.</p>
        )}
        {[...messages]
          .sort((a, b) => new Date(a.date) - new Date(b.date))
          .map((m, i) => (
            <div
              key={m._id || i}
              className={
                "message " + (m.from === currentUserId ? "sent" : "received")
              }
            >
              <span className="visually-hidden">
                {m.from === currentUserId ? "Bạn:" : friend.name + ":"}
              </span>
              {m.text}
            </div>
          ))}
      </div>
      {error && (
        <p role="alert" className="chat-send-error">
          {error}
        </p>
      )}
      <form className="chat-footer" onSubmit={send}>
        <label htmlFor="friend-message" className="visually-hidden">
          Tin nhắn
        </label>
        <input
          id="friend-message"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Viết tin nhắn…"
          maxLength={4000}
          disabled={pending}
        />
        <button
          type="submit"
          aria-label="Gửi tin nhắn"
          disabled={!input.trim() || pending}
        >
          <ArrowUp size={21} />
        </button>
      </form>
    </section>
  );
}
