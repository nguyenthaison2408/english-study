import TopicIcon from "../UI/TopicIcon";
import { useState } from "react";
import { ArrowLeft, BookOpen } from "lucide-react";
import VocabModal from "./VocabModal";
import SpeechButton from "../UI/SpeechButton";
import "./WordsList.scss";
export default function WordsList({ lesson, onBack }) {
  const [selected, setSelected] = useState(null);
  return (
    <section className="words-view revision-words">
      <header className="words-header">
        <button
          onClick={onBack}
          className="back-arrow"
          aria-label="Về danh sách chủ đề"
        >
          <ArrowLeft size={21} />
        </button>
        <span className="header-icon">
          <TopicIcon name={lesson.title} size={28} />
        </span>
        <div className="header-info">
          <p>Từ vựng theo chủ đề</p>
          <h1>{lesson.title}</h1>
          <span>{lesson.total} từ · Bấm loa để nghe, bấm từ để xem ví dụ</span>
        </div>
        <BookOpen className="words-header__art" size={72} strokeWidth={1} />
      </header>
      <div className="words-list">
        {lesson.words.map((item, index) => (
          <article className="word-card" key={item._id || item.id || index}>
            <SpeechButton text={item.word} />
            <button
              className="word-detail-button"
              onClick={() => setSelected(item)}
            >
              <span className="word-title">{item.word}</span>
              <span className="word-detail">
                <span className="word-type">
                  {item.type || item.meanings?.[0]?.partOfSpeech}
                </span>
                {item.meaning || item.meanings?.[0]?.meaning_vi}
              </span>
            </button>
          </article>
        ))}
      </div>
      {selected && (
        <VocabModal word={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}
