import React, { useEffect, useRef, useState } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  BookOpen,
  Bot,
  BriefcaseBusiness,
  Check,
  Copy,
  MessageCircle,
  Plus,
  RefreshCw,
  SpellCheck,
} from "lucide-react";
import SideBar from "./SideBar";
import { chatWithAI } from "../../services/learningService";
import { Link } from "react-router-dom";
import MessagePop from "../UI/MessagePop";
import "./EnglishTutor.scss";

const starters = [
  {
    title: "Gỡ rối ngữ pháp",
    detail: "Hiểu cách dùng, luyện một câu Part 5.",
    icon: BookOpen,
    tag: "PART 5",
    prompt:
      "Giúp tôi luyện ngữ pháp TOEIC Part 5. Hãy cho một câu hỏi, đợi tôi trả lời rồi giải thích.",
  },
  {
    title: "Sửa câu của bạn",
    detail: "Tìm lỗi và diễn đạt tự nhiên hơn.",
    icon: SpellCheck,
    tag: "VIẾT ĐÚNG",
    prompt:
      "Sửa câu: I have went to the office yesterday. Giải thích lỗi bằng tiếng Việt.",
  },
  {
    title: "Tiếng Anh công sở",
    detail: "Luyện từ vựng qua tình huống thực tế.",
    icon: BriefcaseBusiness,
    tag: "TỪ VỰNG",
    prompt:
      "Dạy tôi 5 từ vựng TOEIC về cuộc họp, kèm ví dụ và một câu hỏi luyện tập.",
  },
  {
    title: "Luyện hội thoại",
    detail: "Thử một buổi phỏng vấn bằng tiếng Anh.",
    icon: MessageCircle,
    tag: "HỘI THOẠI",
    prompt:
      "Luyện hội thoại phỏng vấn xin việc bằng tiếng Anh. Hỏi tôi từng câu và sửa lỗi sau mỗi câu trả lời.",
  },
];

export default function EnglishTutor() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(null);
  const scroll = useRef(null),
    end = useRef(null),
    field = useRef(null),
    inFlight = useRef(false),
    alive = useRef(true),
    copyTimer = useRef(null);
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      clearTimeout(copyTimer.current);
    };
  }, []);
  useEffect(() => {
    if (messages.length || pending || error)
      end.current?.scrollIntoView({ block: "nearest" });
    else if (scroll.current) scroll.current.scrollTop = 0;
  }, [messages, pending, error]);
  const ask = async (conversation) => {
    if (inFlight.current) return;
    inFlight.current = true;
    setPending(true);
    setError("");
    try {
      const response = await chatWithAI(conversation);
      if (!response.data?.reply)
        throw new Error("AI chưa trả lời. Vui lòng thử lại.");
      if (alive.current)
        setMessages([
          ...conversation,
          { role: "model", text: response.data.reply },
        ]);
    } catch (failure) {
      if (alive.current)
        setError(
          failure.response?.data?.message ||
            "Chưa kết nối được với trợ lý. Hãy thử lại.",
        );
    } finally {
      inFlight.current = false;
      if (alive.current) {
        setPending(false);
        requestAnimationFrame(() => field.current?.focus());
      }
    }
  };
  const submit = (event) => {
    event.preventDefault();
    if (!input.trim() || inFlight.current || error) return;
    const next = [...messages, { role: "user", text: input.trim() }];
    if (
      next.length > 40 ||
      next.reduce((sum, item) => sum + item.text.length, 0) > 16000
    ) {
      setError("Hội thoại đã dài. Hãy bắt đầu hội thoại mới.");
      return;
    }
    setMessages(next);
    setInput("");
    ask(next);
  };
  const reset = () => {
    if (inFlight.current) return;
    setMessages([]);
    setError("");
    setInput("");
    setCopied(null);
    requestAnimationFrame(() => field.current?.focus());
  };
  const copy = async (text, index) => {
    try {
      await navigator.clipboard.writeText(text);
      if (!alive.current) return;
      setCopied(index);
      clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(null), 1800);
    } catch {
      setCopied(null);
    }
  };
  return (
    <div className="english-tutor-layout toeic-chat-layout">
      <SideBar />
      <main className="toeic-chat">
        <header className="toeic-chat-heading">
          <div className="toeic-chat-heading-title">
            <span className="toeic-ai-mark">
              <Bot size={22} />
            </span>
            <div>
              <h1>Trợ lý luyện TOEIC</h1>
              <p>
                THS AI <span aria-hidden="true">/</span> Listening & Reading
              </p>
            </div>
          </div>
          <button
            className="toeic-new-chat"
            aria-label="Hội thoại mới"
            onClick={reset}
            disabled={pending}
          >
            <Plus size={17} />
            <span>Hội thoại mới</span>
          </button>
        </header>
        <section
          ref={scroll}
          className="toeic-chat-scroll"
          aria-label="Hội thoại với trợ lý"
        >
          {!messages.length && (
            <div className="toeic-chat-intro">
              <span className="toeic-intro-kicker">GÓC HỌC CÙNG AI</span>
              <h2>
                Hôm nay, bạn muốn
                <br />
                <em>hiểu rõ điều gì?</em>
              </h2>
              <p>
                Một câu chưa hiểu, một từ khó nhớ — cùng tháo gỡ
                <br className="toeic-desktop-break" /> để buổi luyện TOEIC của
                bạn dễ dàng hơn.
              </p>
              <div className="toeic-starters">
                {starters.map(({ title, detail, icon: Icon, tag, prompt }) => (
                  <button
                    key={title}
                    onClick={() => {
                      setInput(prompt);
                      field.current?.focus();
                    }}
                  >
                    <span className="toeic-starter-top">
                      <Icon size={21} />
                      <small>{tag}</small>
                      <ArrowUpRight size={16} />
                    </span>
                    <strong>{title}</strong>
                    <span>{detail}</span>
                  </button>
                ))}
              </div>
              <Link className="toeic-practice-link" to="/exams">
                Muốn áp dụng ngay? Chọn một bài luyện <ArrowUpRight size={15} />
              </Link>
            </div>
          )}
          <div
            className="toeic-transcript"
            role="log"
            aria-live="polite"
            aria-relevant="additions"
          >
            {messages.map((message, index) => (
              <MessagePop
                key={index}
                origin={message.role === "user" ? "right" : "left"}
                className={`toeic-message ${message.role}`}
              >
                <div className="toeic-message-author">
                  {message.role === "model" && <Bot size={16} />}
                  <strong>{message.role === "user" ? "Bạn" : "THS AI"}</strong>
                  {message.role === "model" && <span>Trợ lý TOEIC</span>}
                </div>
                <p>{message.text}</p>
                {message.role === "model" && (
                  <button
                    className="toeic-copy"
                    onClick={() => copy(message.text, index)}
                    aria-label={
                      copied === index
                        ? "Đã sao chép câu trả lời"
                        : "Sao chép câu trả lời"
                    }
                  >
                    {copied === index ? (
                      <Check size={14} />
                    ) : (
                      <Copy size={14} />
                    )}
                    <span>{copied === index ? "Đã sao chép" : "Sao chép"}</span>
                  </button>
                )}
              </MessagePop>
            ))}
          </div>
          {pending && (
            <MessagePop className="toeic-thinking" role="status">
              <Bot size={19} />
              <span>THS AI đang soạn câu trả lời…</span>
              <span className="toeic-thinking-dots" aria-hidden="true">
                ···
              </span>
            </MessagePop>
          )}
          {error && (
            <div role="alert" className="toeic-chat-error">
              <p>{error}</p>
              <div>
                {messages.at(-1)?.role === "user" && (
                  <button onClick={() => ask(messages)}>
                    <RefreshCw size={15} /> Thử lại
                  </button>
                )}
                <button onClick={reset}>Bắt đầu hội thoại mới</button>
              </div>
            </div>
          )}
          <div ref={end} />
        </section>
        <div className="toeic-composer-dock">
          <form className="toeic-composer" onSubmit={submit}>
            <label className="visually-hidden" htmlFor="tutor-input">
              Câu hỏi tiếng Anh
            </label>
            <textarea
              ref={field}
              id="tutor-input"
              rows={2}
              maxLength={4000}
              placeholder="Hỏi một câu, hiểu thêm một chút…"
              value={input}
              disabled={pending || !!error}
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
            <div className="toeic-composer-bottom">
              <span>
                <span className="toeic-ai-label">
                  <Bot size={14} /> THS AI
                </span>
                <span className="toeic-key-hint">
                  Enter để gửi · Shift + Enter xuống dòng
                </span>
              </span>
              <button
                type="submit"
                disabled={!input.trim() || pending || !!error}
                aria-label="Gửi câu hỏi"
              >
                <ArrowUp size={20} />
              </button>
            </div>
          </form>
          <p className="toeic-chat-note">
            AI có thể nhầm lẫn. Hãy đối chiếu lời giải. Hội thoại không tự lưu
            khi rời trang.
          </p>
        </div>
      </main>
    </div>
  );
}
