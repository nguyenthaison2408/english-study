import MessagePop from "../../UI/MessagePop";
import UserName from "../../UI/UserName";
import EmojiPicker, { quickEmojis } from "./EmojiPicker";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowUp,
  MessageCircle,
  ShieldCheck,
  ThumbsUp,
} from "lucide-react";
import Avatar from "../../UI/Avatar";
import Attachments, { AttachmentPicker } from "../../UI/Attachments";
import chatService from "../../../services/chatService";
import "./ChatApp.scss";
export default function ChatWindow({
  chat,
  friend,
  currentUserId,
  onMessageSent,
  onBack,
}) {
  const openedAt = useRef(Date.now());
  const [input, setInput] = useState("");
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef(null);
  const body = useRef(null),
    sending = useRef(false),
    activeFriend = useRef(friend?.userId);
  activeFriend.current = friend?.userId;
  const messages = chat?.messages || [];
  useEffect(() => {
    if (body.current) body.current.scrollTop = body.current.scrollHeight;
  }, [messages.length, friend?.userId]);
  useEffect(() => {
    setInput("");
    setFiles([]);
    setError("");
    setUploading(false);
  }, [friend?.userId]);
  const send = async (e, quickText) => {
    e.preventDefault();
    if (
      (!input.trim() && !files.length && !quickText) ||
      sending.current ||
      uploading ||
      !friend
    )
      return;
    const recipient = friend.userId,
      text = quickText || input.trim(),
      ids = files.map((f) => f.id);
    sending.current = true;
    setPending(true);
    setError("");
    try {
      await chatService.sendChat(recipient, text, ids);
      if (activeFriend.current === recipient) {
        setInput("");
        setFiles([]);
      }
      await onMessageSent?.();
    } catch (err) {
      if (activeFriend.current === recipient)
        setError(
          err.response?.data?.message ||
            "Chưa gửi được tin nhắn. Nội dung và tệp vẫn được giữ để bạn thử lại.",
        );
    } finally {
      sending.current = false;
      setPending(false);
    }
  };
  const insertEmoji = (emoji) => {
    const element = inputRef.current,
      start = element?.selectionStart ?? input.length,
      end = element?.selectionEnd ?? input.length;
    const next = input.slice(0, start) + emoji + input.slice(end);
    if (next.length > 4000) return;
    setInput(next);
    requestAnimationFrame(() => {
      element?.focus();
      element?.setSelectionRange(start + emoji.length, start + emoji.length);
    });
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
          hoặc gửi tài liệu luyện tập cho nhau.
        </p>
        <small>
          <ShieldCheck size={14} /> Tệp chỉ hiển thị với hai người trong hội
          thoại.
        </small>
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
          <h3>
            <UserName user={friend} />
          </h3>
          <small>
            {friend.isOnline ? "Đang trực tuyến" : "Bạn học THS English"}
          </small>
        </div>
        <span className="chat-private-label">
          <ShieldCheck size={15} /> Hội thoại riêng
        </span>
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
            <MessagePop
              as="div"
              key={m._id || i}
              animate={new Date(m.date).getTime() >= openedAt.current}
              origin={m.from === currentUserId ? "right" : "left"}
              className={
                "message " +
                (m.from === currentUserId ? "sent" : "received") +
                (quickEmojis.has(m.text) && !m.attachments?.length
                  ? " emoji-message"
                  : "")
              }
            >
              <span className="visually-hidden">
                {m.from === currentUserId ? "Bạn:" : friend.name + ":"}
              </span>
              {m.text && <span>{m.text}</span>}
              <Attachments files={m.attachments} />
            </MessagePop>
          ))}
      </div>
      {error && (
        <p role="alert" className="chat-send-error">
          {error}
        </p>
      )}
      <div className="chat-composer-area">
        <AttachmentPicker
          key={friend.userId}
          scope="chat"
          recipient={friend.userId}
          files={files}
          onChange={(next) => {
            if (activeFriend.current === friend.userId) setFiles(next);
          }}
          disabled={pending}
          onBusyChange={(busy) => {
            if (activeFriend.current === friend.userId) setUploading(busy);
          }}
        />
        <form className="chat-footer" onSubmit={send}>
          <label htmlFor="friend-message" className="visually-hidden">
            Tin nhắn
          </label>
          <EmojiPicker onPick={insertEmoji} disabled={pending} />
          <input
            ref={inputRef}
            id="friend-message"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Viết tin nhắn hoặc đính kèm tài liệu…"
            maxLength={4000}
            disabled={pending}
          />
          {input.trim() || files.length ? (
            <button
              type="submit"
              aria-label="Gửi tin nhắn"
              disabled={pending || uploading}
            >
              <ArrowUp size={21} />
            </button>
          ) : (
            <button
              type="button"
              className="chat-quick-like"
              aria-label="Gửi biểu tượng thích"
              title="Gửi nhanh 👍"
              disabled={pending || uploading}
              onClick={(e) => send(e, "👍")}
            >
              <ThumbsUp size={22} />
            </button>
          )}
        </form>
      </div>
    </section>
  );
}
