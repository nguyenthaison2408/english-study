import React, { useEffect, useRef, useState } from "react";
import {
  ArrowUp,
  BookOpen,
  MessageCircle,
  Plus,
  RefreshCw,
} from "lucide-react";
import SideBar from "./SideBar";
import { chatWithAI } from "../../services/learningService";
import { Link } from "react-router-dom";
import "./EnglishTutor.scss";

const starters = [
  "Luyện hội thoại phỏng vấn xin việc bằng tiếng Anh.",
  "Giải thích cách dùng hiện tại hoàn thành và cho một bài tập.",
  "Giúp tôi luyện ngữ pháp TOEIC Part 5.",
  "Sửa câu: I have went to the office yesterday.",
];

export default function EnglishTutor() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const end = useRef(null);
  const inFlight = useRef(false);
  const alive = useRef(true);
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);
  useEffect(() => {
    end.current?.scrollIntoView({ block: "nearest" });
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
      if (alive.current) setPending(false);
    }
  };
  const submit = (event) => {
    event.preventDefault();
    if (!input.trim() || pending || error) return;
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
    if (!pending) {
      setMessages([]);
      setError("");
      setInput("");
    }
  };
  return (
    <div className="english-tutor-layout">
      <SideBar />
      <main className="english-tutor">
        <header className="tutor-heading">
          <div>
            <p>
              <Link to="/homepage">← Góc học tập</Link> · THS English
            </p>
            <h1>
              <MessageCircle size={27} /> Trợ lý luyện TOEIC
            </h1>
            <span>Luyện hội thoại, sửa câu và hiểu rõ ngữ pháp.</span>
          </div>
          <button onClick={reset} disabled={pending}>
            <Plus size={17} /> Hội thoại mới
          </button>
        </header>
        <section
          className="tutor-conversation"
          aria-label="Hội thoại với trợ lý"
        >
          {!messages.length && (
            <div className="tutor-welcome">
              <BookOpen size={38} />
              <h2>Ngữ pháp và hội thoại TOEIC</h2>
              <p>Chọn một gợi ý hoặc viết câu hỏi của riêng bạn.</p>
              <div>
                {starters.map((prompt) => (
                  <button key={prompt} onClick={() => setInput(prompt)}>
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          )}
          <div role="log" aria-live="polite" aria-relevant="additions">
            {messages.map((message, index) => (
              <article key={index} className={`tutor-message ${message.role}`}>
                <strong>
                  {message.role === "user" ? "Bạn" : "Trợ lý THS"}
                </strong>
                <p>{message.text}</p>
              </article>
            ))}
          </div>
          {pending && (
            <p role="status" className="tutor-pending">
              Trợ lý đang soạn câu trả lời…
            </p>
          )}
          {error && (
            <div role="alert" className="tutor-error">
              <p>{error}</p>
              {messages.at(-1)?.role === "user" && (
                <button onClick={() => ask(messages)}>
                  <RefreshCw size={15} /> Thử lại
                </button>
              )}
              <button onClick={reset}>Bắt đầu hội thoại mới</button>
            </div>
          )}
          <div ref={end} />
        </section>
        <form className="tutor-composer" onSubmit={submit}>
          <label className="visually-hidden" htmlFor="tutor-input">
            Câu hỏi tiếng Anh
          </label>
          <textarea
            id="tutor-input"
            rows={2}
            maxLength={4000}
            placeholder="Viết câu hỏi hoặc câu tiếng Anh bạn muốn luyện…"
            value={input}
            disabled={pending || !!error}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => {
              if (
                event.key === "Enter" &&
                !event.shiftKey &&
                !event.nativeEvent.isComposing
              )
                submit(event);
            }}
          />
          <button
            type="submit"
            disabled={!input.trim() || pending || !!error}
            aria-label="Gửi câu hỏi"
          >
            <ArrowUp size={21} />
          </button>
        </form>
        <p className="tutor-footnote">
          AI có thể nhầm lẫn. Hãy đối chiếu lời giải khi ôn tập. Hội thoại này
          không tự lưu sau khi bạn rời trang.
        </p>
      </main>
    </div>
  );
}
