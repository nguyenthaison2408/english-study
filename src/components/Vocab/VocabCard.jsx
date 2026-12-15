import { useState } from "react";
import { BookOpen, ArrowUpRight } from "lucide-react";
import SpeechButton from "../UI/SpeechButton";

export default function VocabCard({ word, onClick }) {
  const [imageFailed, setImageFailed] = useState(false);
  const first = word.meanings?.[0];
  return (
    <article className="vocabulary-entry">
      <button
        type="button"
        className="vocabulary-entry__detail"
        onClick={() => onClick(word)}
        aria-label={"Xem từ " + word.word}
      >
        <span className="vocabulary-entry__image" aria-hidden="true">
          {word.image && word.image !== "logo" && !imageFailed ? (
            <img
              src={word.image}
              alt=""
              width="56"
              height="56"
              loading="lazy"
              onError={() => setImageFailed(true)}
            />
          ) : (
            <BookOpen size={22} strokeWidth={1.5} />
          )}
        </span>
        <span className="vocabulary-entry__copy">
          <span className="vocabulary-entry__word">
            {word.word}
            <ArrowUpRight size={16} strokeWidth={1.5} />
          </span>
          <span className="vocabulary-entry__phonetic">
            {word.phonetic?.us || word.phonetic?.uk || first?.partOfSpeech}
          </span>
          <span className="vocabulary-entry__meaning">
            {first?.meaning_vi || "Chưa có nghĩa tiếng Việt"}
          </span>
        </span>
      </button>
      <div className="vocabulary-entry__footer">
        <span>{first?.partOfSpeech || "Từ vựng"}</span>
        <SpeechButton text={word.word} />
      </div>
    </article>
  );
}
