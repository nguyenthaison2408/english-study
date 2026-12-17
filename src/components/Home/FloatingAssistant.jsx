import { useEffect, useRef, useState } from "react";
import { Bot, MessageCircle, X, Send, RefreshCw } from "lucide-react";
import { Link } from "react-router-dom";
import api from "../../utils/axios.config";
import MessagePop from "../UI/MessagePop";
export default function FloatingAssistant() {
  const [open, setOpen] = useState(false),
    [messages, setMessages] = useState([]),
    [input, setInput] = useState(""),
    [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  const seenMessages = useRef(new Set());
  const inputRef = useRef(null),
    trigger = useRef(null),
    end = useRef(null),
    controller = useRef(null);
  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);
  useEffect(() => {
    if (open) end.current?.scrollIntoView({ block: "nearest" });
  }, [messages, busy, open]);
  useEffect(() => () => controller.current?.abort(), []);
  async function request(history) {
    if (busy) return;
    setBusy(true);
    setError("");
    controller.current = new AbortController();
    try {
      const { data } = await api.post(
        "/gemini/support",
        { messages: history.slice(-7) },
        { timeout: 35000, signal: controller.current.signal },
      );
      setMessages([...history, { role: "model", text: data.reply }]);
    } catch (e) {
      if (e.code !== "ERR_CANCELED")
        setError(
          e.response?.data?.message ||
            "Chưa kết nối được trợ lý. Bạn có thể thử lại.",
        );
    } finally {
      setBusy(false);
    }
  }
  function submit(e) {
    e.preventDefault();
    const text = input.trim();
    if (!text || busy || error) return;
    const history = [...messages, { role: "user", text }];
    setMessages(history);
    setInput("");
    request(history);
  }
  const close = () => {
    setOpen(false);
    trigger.current?.focus();
  };
  return (
    <div className="floating-assistant">
      <button
        type="button"
        ref={trigger}
        className="assistant-trigger"
        aria-label={open ? "Đóng hỗ trợ AI TOEIC" : "Mở hỗ trợ AI TOEIC"}
        aria-expanded={open}
        aria-controls="home-ai-support"
        onClick={() => (open ? close() : setOpen(true))}
      >
        {open ? <X size={23} /> : <Bot size={25} />}
        <span>Hỗ trợ AI</span>
      </button>
      {open && (
        <section
          id="home-ai-support"
          className="assistant-panel"
          role="dialog"
          aria-label="Hỗ trợ AI THS English"
          onKeyDown={(e) => {
            if (e.key === "Escape") close();
          }}
        >
          <header>
            <span className="assistant-avatar">
              <Bot size={23} />
            </span>
            <div>
              <h2>Hỏi THS AI</h2>
              <p>Hỗ trợ website & luyện TOEIC</p>
            </div>
            <button
              type="button"
              aria-label="Đóng hộp hỗ trợ AI"
              onClick={close}
            >
              <X size={18} />
            </button>
          </header>
          <div
            className="assistant-messages"
            role="log"
            aria-live="polite"
            aria-relevant="additions"
          >
            {!messages.length && (
              <div className="assistant-intro">
                <MessageCircle size={26} />
                <h3>Bạn cần hỗ trợ phần nào?</h3>
                <p>
                  Tôi có thể hướng dẫn làm bài, dùng ví mô phỏng, học từ vựng và
                  tìm hiểu huy hiệu.
                </p>
                <nav aria-label="Gợi ý trợ giúp">
                  <Link to="/exams">Tìm đề TOEIC</Link>
                  <button
                    type="button"
                    onClick={() => {
                      const history = [
                        {
                          role: "user",
                          text: "Hướng dẫn nạp ví mô phỏng và mua đề minh họa.",
                        },
                      ];
                      setMessages(history);
                      request(history);
                    }}
                  >
                    Cách dùng ví
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const history = [
                        {
                          role: "user",
                          text: "Làm sao kiếm XP và nhận huy hiệu cấp độ?",
                        },
                      ];
                      setMessages(history);
                      request(history);
                    }}
                  >
                    XP & huy hiệu
                  </button>
                </nav>
              </div>
            )}
            {messages.map((message, index) => (
              <MessagePop
                key={index}
                seen={seenMessages.current}
                messageKey={index}
                origin={message.role === "user" ? "right" : "left"}
                className={"assistant-message " + message.role}
              >
                <strong>{message.role === "user" ? "Bạn" : "THS AI"}</strong>
                <p>{message.text}</p>
              </MessagePop>
            ))}
            {busy && (
              <p role="status" className="assistant-pending">
                THS AI đang trả lời…
              </p>
            )}
            {error && (
              <div role="alert" className="assistant-error">
                <p>{error}</p>
                <button type="button" onClick={() => request(messages)}>
                  <RefreshCw size={15} />
                  Thử lại
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMessages([]);
                    seenMessages.current.clear();
                    setError("");
                  }}
                >
                  Câu hỏi mới
                </button>
              </div>
            )}
            <div ref={end} />
          </div>
          <form onSubmit={submit}>
            <label htmlFor="home-ai-message" className="visually-hidden">
              Câu hỏi hỗ trợ
            </label>
            <textarea
              id="home-ai-message"
              ref={inputRef}
              rows={1}
              maxLength={1000}
              value={input}
              placeholder="Hỏi về website hoặc TOEIC…"
              disabled={busy || !!error}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (
                  e.key === "Enter" &&
                  !e.shiftKey &&
                  !e.nativeEvent.isComposing
                )
                  submit(e);
              }}
            />
            <button
              type="submit"
              aria-label="Gửi câu hỏi hỗ trợ"
              disabled={busy || !!error || !input.trim()}
            >
              <Send size={18} />
            </button>
          </form>
          <footer>
            AI có thể nhầm lẫn · không gửi mật khẩu hoặc thông tin thanh toán
          </footer>
        </section>
      )}
    </div>
  );
}
