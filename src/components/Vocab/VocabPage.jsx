import { useState, useMemo } from "react";
import { Search, X, ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import VocabCard from "./VocabCard";
import VocabModal from "./VocabModal";
import vocabData from "../../data/toeic_vocab.json";
import "./Vocab.scss";

const ITEMS_PER_PAGE = 12;
const normalize = (value) =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d");
export default function VocabPage() {
  const [selectedWord, setSelectedWord] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const filteredWords = useMemo(() => {
    const term = normalize(searchTerm.trim());
    return term
      ? vocabData.filter(
          (item) =>
            normalize(item.word).includes(term) ||
            item.meanings.some((m) =>
              normalize(m.meaning_vi || "").includes(term),
            ),
        )
      : vocabData;
  }, [searchTerm]);
  const totalPages = Math.ceil(filteredWords.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const updateSearch = (value) => {
    setSearchTerm(value);
    setCurrentPage(1);
  };
  return (
    <main id="toeic-vocabulary" className="vocab-page-custom">
      <div className="vocab-container">
        <header className="vocabulary-heading">
          <p className="vocabulary-kicker">
            <BookOpen size={18} strokeWidth={1.5} /> Listening & Reading / Từ
            vựng
          </p>
          <h1>Từ vựng TOEIC</h1>
          <p>Tra nghĩa, nghe phát âm và xem cách dùng từ trong ngữ cảnh.</p>
        </header>
        <section className="vocabulary-toolbar" aria-label="Tra cứu từ vựng">
          <div className="vocabulary-search">
            <Search size={18} strokeWidth={1.5} aria-hidden="true" />
            <label htmlFor="vocabulary-search" className="visually-hidden">
              Tìm từ hoặc nghĩa tiếng Việt
            </label>
            <input
              id="vocabulary-search"
              type="search"
              placeholder="Tìm từ hoặc nghĩa tiếng Việt"
              value={searchTerm}
              onChange={(e) => updateSearch(e.target.value)}
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => updateSearch("")}
                aria-label="Xóa tìm kiếm"
              >
                <X size={18} strokeWidth={1.5} />
              </button>
            )}
          </div>
          <p role="status" className="vocabulary-count">
            {filteredWords.length.toLocaleString("vi-VN")}{" "}
            {searchTerm ? "kết quả" : "từ trong thư viện"}
          </p>
        </section>
        {filteredWords.length ? (
          <div className="vocabulary-grid">
            {filteredWords
              .slice(startIndex, startIndex + ITEMS_PER_PAGE)
              .map((word) => (
                <VocabCard
                  key={word.word}
                  word={word}
                  onClick={setSelectedWord}
                />
              ))}
          </div>
        ) : (
          <section className="vocabulary-empty">
            <BookOpen size={28} strokeWidth={1.5} />
            <h2>Chưa tìm thấy từ phù hợp</h2>
            <p>Thử một từ tiếng Anh hoặc nghĩa tiếng Việt khác.</p>
            <button type="button" onClick={() => updateSearch("")}>
              Xem toàn bộ từ vựng
            </button>
          </section>
        )}
        {totalPages > 1 && (
          <nav
            className="vocabulary-pagination"
            aria-label="Phân trang từ vựng"
          >
            <button
              type="button"
              onClick={() => setCurrentPage((p) => p - 1)}
              disabled={currentPage === 1}
            >
              <ArrowLeft size={16} />
              Trang trước
            </button>
            <span aria-live="polite">
              Trang {currentPage} / {totalPages}
            </span>
            <button
              type="button"
              onClick={() => setCurrentPage((p) => p + 1)}
              disabled={currentPage === totalPages}
            >
              Trang sau
              <ArrowRight size={16} />
            </button>
          </nav>
        )}
      </div>
      <VocabModal word={selectedWord} onClose={() => setSelectedWord(null)} />
    </main>
  );
}
