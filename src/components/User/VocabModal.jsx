import { Modal } from "react-bootstrap";
import SpeechButton from "../UI/SpeechButton";
export default function VocabModal({ word, onClose }) {
  if (!word) return null;
  return (
    <Modal
      show
      onHide={onClose}
      centered
      scrollable
      size="lg"
      className="word-detail-modal"
      aria-labelledby="word-detail-heading"
    >
      <Modal.Header closeButton>
        <div>
          <span className="ths-eyebrow">Chi tiết từ vựng</span>
          <h2 id="word-detail-heading">{word.word}</h2>
        </div>
        <SpeechButton text={word.word} />
      </Modal.Header>
      <Modal.Body>
        <div className="word-phonetics">
          {word.phonetic?.us && <span>US {word.phonetic.us}</span>}
          {word.phonetic?.uk && <span>UK {word.phonetic.uk}</span>}
        </div>
        {word.meanings?.map((meaning, i) => (
          <section className="word-meaning" key={i}>
            <span className="word-part-of-speech">{meaning.partOfSpeech}</span>
            <h3>{meaning.meaning_vi}</h3>
            <p>{meaning.definition_en}</p>
            {meaning.examples?.map((ex, j) => (
              <blockquote key={j}>
                <p>{ex.en}</p>
                <small>{ex.vi}</small>
              </blockquote>
            ))}
            {!!meaning.synonyms?.length && (
              <p className="word-synonyms">
                Từ đồng nghĩa: {meaning.synonyms.join(", ")}
              </p>
            )}
          </section>
        ))}
      </Modal.Body>
      <Modal.Footer>
        <button className="ths-button" onClick={onClose}>
          Tiếp tục học
        </button>
      </Modal.Footer>
    </Modal>
  );
}
