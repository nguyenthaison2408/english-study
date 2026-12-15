import UserName from "../../UI/UserName";
import React, { useState, useRef, useEffect } from "react";
import "./PracticePage.scss";
import { useAuth } from "../../../hooks/useAuth";
import { useVoc } from "../../../hooks/useVoc";
import { toast } from "react-toastify";

const PracticePage = ({ onClose, words = [] }) => {
  const { user, isAuthenticated, refreshUser } = useAuth();
  const currentUserName = user?.name;
  const { learnWord, resetWord } = useVoc();
  const busy = useRef(false);
  const nextTimer = useRef(null);
  const [saving, setSaving] = useState(false);
  useEffect(() => () => clearTimeout(nextTimer.current), []);

  const [currentWordIndex, setCurrentWordIndex] = useState(0); // vị trí từ hiện tại
  const [userInput, setUserInput] = useState(""); // từ người dùng nhập
  const [score, setScore] = useState(0); // số câu trả lời đúng
  const [showResult, setShowResult] = useState(false); // hiển thị màn hình kết quả
  const [isCorrect, setIsCorrect] = useState(null); // trạng thái đúng / sai

  // Keep the exercise queue fixed while progress is saved in the shared context.
  const [unlearnedWords, setSessionWords] = useState(() =>
    words.filter((word) => !word.isLearned),
  );

  //từ hiện tại
  const currentWord = unlearnedWords[currentWordIndex] || null;

  //check đá án
  const checkAnswer = async () => {
    if (!currentWord || !userInput.trim() || busy.current || isCorrect === true)
      return;
    if (userInput.trim().toLowerCase() !== currentWord.word.toLowerCase()) {
      setIsCorrect(false);
      toast.error("Sai rồi! Thử lại nhé!");
      return;
    }
    busy.current = true;
    setSaving(true);
    try {
      if (isAuthenticated) {
        await learnWord(currentWord._id, userInput);
        await refreshUser();
      }
      setScore((previous) => previous + 1);
      setIsCorrect(true);
      toast.success("Chính xác!");
      nextTimer.current = setTimeout(() => {
        moveToNextWord();
        busy.current = false;
      }, 800);
    } catch (error) {
      busy.current = false;
      toast.error(
        error.response?.data?.message ||
          "Không thể lưu tiến độ. Vui lòng thử lại.",
      );
    } finally {
      setSaving(false);
    }
  };

  const moveToNextWord = () => {
    if (currentWordIndex < unlearnedWords.length - 1) {
      setCurrentWordIndex((i) => i + 1);
      setUserInput("");
      setIsCorrect(null);
    } else {
      // Hết từ → hiện màn hình kết quả
      setShowResult(true);
    }
  };

  //bỏ qua từ hiện tại
  const skipWord = () => {
    if (busy.current) return;
    moveToNextWord();
  };

  const restartPractice = () => {
    clearTimeout(nextTimer.current);
    busy.current = false;
    setCurrentWordIndex(0);
    setScore(0);
    setUserInput("");
    setShowResult(false);
    setIsCorrect(null);
  };

  const resetLearnedUser = async () => {
    if (!isAuthenticated || busy.current) return;
    busy.current = true;
    setSaving(true);
    try {
      for (const word of words) await resetWord(word._id);
      setSessionWords(words.map((word) => ({ ...word, isLearned: false })));
      restartPractice();
      toast.success("Đã đặt lại tiến độ luyện tập");
    } catch (error) {
      toast.error(error.response?.data?.message || "Không thể đặt lại tiến độ");
    } finally {
      busy.current = false;
      setSaving(false);
    }
  };

  if (showResult) {
    return (
      <div className="practice-overlay">
        <div className="practice-modal">
          <div className="result-screen">
            <h2> Kết quả luyện tập</h2>
            <p>
              {score}/{unlearnedWords.length} từ đúng
            </p>

            <div className="result-actions">
              {/* Reset toàn bộ tiến độ học - CHỈ KHI NGƯỜI DÙNG CLICK */}
              <button className="btn-reset-progress" onClick={resetLearnedUser}>
                Học lại từ đầu
              </button>

              <button className="btn-close-practice" onClick={onClose}>
                Hoàn thành
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (unlearnedWords.length === 0) {
    return (
      <div className="practice-overlay">
        <div className="practice-modal">
          <div className="no-words">
            <h3> Xin chúc mừng!</h3>
            <p>Bạn đã học tất cả {words.length} từ vựng!</p>

            <div className="no-words-actions">
              <button className="btn-reset-progress" onClick={resetLearnedUser}>
                Học lại từ đầu
              </button>

              <button className="btn-close-practice" onClick={onClose}>
                Hoàn thành
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="practice-overlay">
      <div className="practice-modal">
        {/* HEADER */}
        <div className="practice-header">
          <div className="score-info">
            <span className="score-label">Điểm:</span>
            <span className="score-value">{score}</span>
          </div>

          {isAuthenticated && currentUserName && (
            <div className="user-info-header">
              <span className="user-name">
                <UserName user={user} />{" "}
              </span>
            </div>
          )}

          <button className="btn-close-practice" onClick={onClose}>
            ✕
          </button>
        </div>

        {/* CONTENT */}
        <div className="practice-content">
          {/* HÌNH ẢNH */}
          <div className="practice-image-container">
            {currentWord?.image ? (
              <img
                src={currentWord.image}
                alt={currentWord.word}
                className="practice-image"
              />
            ) : (
              <div className="image-placeholder">
                {currentWord?.word?.charAt(0)?.toUpperCase()}
              </div>
            )}
          </div>

          {/* CÂU HỎI */}
          <div className="question-section">
            <p className="question-text">
              Hãy nhập từ tiếng Anh cho hình ảnh này:
            </p>

            <div
              className={`input-container ${
                isCorrect === true
                  ? "correct"
                  : isCorrect === false
                    ? "incorrect"
                    : ""
              }`}
            >
              <input
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                placeholder="Nhập từ tiếng Anh..."
                className="answer-input"
                disabled={isCorrect === true}
                onKeyDown={(e) => e.key === "Enter" && checkAnswer()}
              />

              {isCorrect === true && (
                <div className="feedback correct-feedback">✓ Chính xác!</div>
              )}

              {isCorrect === false && (
                <div className="feedback incorrect-feedback">
                  ✗ Sai rồi! Từ đúng là: <strong>{currentWord.word}</strong>
                </div>
              )}
            </div>
          </div>

          {/* NÚT ĐIỀU KHIỂN */}
          <div className="control-buttons">
            <button
              className="btn-skip"
              onClick={skipWord}
              disabled={saving || isCorrect === true}
            >
              Bỏ qua
            </button>

            <button
              className="btn-submit"
              onClick={checkAnswer}
              disabled={saving || !userInput.trim() || isCorrect === true}
            >
              {isCorrect === true ? " Đã học" : " Kiểm tra"}
            </button>
          </div>

          {/* THANH TIẾN TRÌNH */}
          {/* <div className="progress-section">
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{
                  width: `${
                    ((words.length - unlearnedWords.length) /
                      (words.length || 1)) *
                    100
                  }%`,
                }}
              />
            </div>
            <p className="progress-text">
              Đã học <strong>{words.length - unlearnedWords.length}</strong> / {words.length} từ
            </p>
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default PracticePage;
