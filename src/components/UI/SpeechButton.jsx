import { useEffect, useRef, useState } from "react";
import { Volume2, Square } from "lucide-react";
let activeUtterance;

export default function SpeechButton({ text, lang = "en-US" }) {
  const [speaking, setSpeaking] = useState(false);
  const [error, setError] = useState("");
  const current = useRef(null);
  useEffect(
    () => () => {
      if (current.current && activeUtterance === current.current)
        window.speechSynthesis?.cancel();
    },
    [],
  );
  const speak = (event) => {
    event.stopPropagation();
    event.preventDefault();
    setError("");
    const synth = window.speechSynthesis;
    if (!synth || !window.SpeechSynthesisUtterance) {
      setError("Trình duyệt chưa hỗ trợ đọc từ. Hãy thử Chrome hoặc Edge.");
      return;
    }
    if (speaking && activeUtterance === current.current) {
      synth.cancel();
      setSpeaking(false);
      return;
    }
    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    current.current = utterance;
    activeUtterance = utterance;
    const voices = synth.getVoices();
    utterance.voice =
      voices.find((v) => v.lang === lang) ||
      voices.find((v) => /^en[-_]/i.test(v.lang)) ||
      null;
    utterance.lang = lang;
    utterance.rate = 0.85;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = (event) => {
      setSpeaking(false);
      if (!["canceled", "interrupted"].includes(event.error))
        setError(
          "Chưa phát được âm thanh. Hãy kiểm tra giọng tiếng Anh của trình duyệt rồi thử lại.",
        );
    };
    try {
      synth.speak(utterance);
      setSpeaking(true);
    } catch {
      setSpeaking(false);
      setError("Chưa phát được âm thanh. Vui lòng thử lại.");
    }
  };
  return (
    <span className="speech-control">
      <button
        type="button"
        className={"word-speak " + (speaking ? "is-speaking" : "")}
        onClick={speak}
        aria-label={(speaking ? "Dừng đọc " : "Phát âm từ ") + text}
        aria-pressed={speaking}
        title={"Nghe phát âm: " + text}
      >
        {speaking ? <Square size={18} /> : <Volume2 size={21} />}
      </button>
      {error && (
        <span role="alert" className="speech-error">
          {error}
        </span>
      )}
    </span>
  );
}
