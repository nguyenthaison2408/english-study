import useExamDraft from '../../hooks/useExamDraft';
import ExamDraftNotice from './ExamDraftNotice';
import ExamProgress from './ExamProgress';
import useExamTimer from '../../hooks/useExamTimer';
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    FaClock, FaArrowLeft, FaCheckCircle, FaVolumeUp,
    FaHeadphones, FaSpinner, FaExclamationCircle
} from 'react-icons/fa';
import { getQuizById, postSubmitQuiz } from '../../services/quizService';
import './TakeExamPart2.scss';

const TakeExamPart2 = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [quizData, setQuizData] = useState(null);
    const [questions, setQuestions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const submitLock = useRef(false);
    const { userAnswers, setUserAnswers, timeLeft, setTimeLeft, ready: draftReady, deadline, attemptKey, clearDraft, status: draftStatus } = useExamDraft(quizData, id, 30);
    const [audioUrl, setAudioUrl] = useState("");

    // --- FETCH DATA ---
    useEffect(() => {
        const fetchQuiz = async () => {
            try {
                const response = await getQuizById(id);
                let data = response?.data || response;
                if (data?.DT) data = data.DT;

                setQuizData(data);

                // Lấy trực tiếp URL từ Cloudinary
                setAudioUrl(data.audio || "");

                const rawQuestions = data.questions || [];
                const processedQuestions = rawQuestions.map((q, idx) => ({
                    _id: q._id,
                    questionNum: idx + 1,
                    questionText: Array.isArray(q.questionText) ? q.questionText.join(" ") : (q.questionText || ""),
                    options: q.options || [],
                    correctAnswer: q.correctAnswer || ""
                }));

                setQuestions(processedQuestions);
            } catch (err) {
                setError(err.message || "Lỗi tải đề thi");
            } finally {
                setLoading(false);
            }
        };
        fetchQuiz();
    }, [id]);

    // --- SUBMIT LOGIC ---
    const handleSubmit = useCallback(async (automatic = false) => {
        if (submitLock.current) return;

        const answeredCount = Object.keys(userAnswers).length;
        if (!automatic && timeLeft > 0 && answeredCount < questions.length) {
            if (!window.confirm(`Bạn mới trả lời ${answeredCount}/${questions.length} câu. Bạn có chắc chắn muốn nộp bài?`)) return;
        }

        submitLock.current = true;
        setSubmitting(true);
        try {
            const answers = Object.entries(userAnswers).map(([questionId, selectedOption]) => ({
                questionId,
                selectedOption // GIỮ NGUYÊN: "A", "B", "C"
            }));

            const totalTime = (quizData?.timeLimit || 30) * 60;
            const timeSpent = totalTime - (automatic ? 0 : timeLeft);

            const submitData = {
                quizId: id,
                answers: answers,
                timeSpent: timeSpent > 0 ? timeSpent : 0
            };

            const response = await postSubmitQuiz({...submitData, attemptKey});
            const resultData = response.data || response;

            // Tìm ID kết quả để redirect
            const resultId = resultData.DT?._id || resultData._id || resultData.data?._id;

            if (resultId) {
                clearDraft();
                navigate(`/quiz-result/${resultId}`);
            } else {
                navigate('/exams');
            }
        } catch (err) {
            console.error("Lỗi nộp bài:", err);
            alert("Có lỗi xảy ra khi nộp bài!");
            submitLock.current = false;
            setSubmitting(false);
        }
    }, [questions, userAnswers, id, quizData, timeLeft, navigate, attemptKey, clearDraft]);

    // --- TIMER ---


    useExamTimer((quizData?.timeLimit || 30) * 60, !!quizData && draftReady, id, handleSubmit, setTimeLeft, deadline);

    const formatTime = (seconds) => {
        const min = Math.floor(seconds / 60);
        const sec = seconds % 60;
        return `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
    };

    const handleSelectAnswer = (questionId, option) => {
        if (submitLock.current) return;
        setUserAnswers(prev => ({ ...prev, [questionId]: option }));
    };

    // --- RENDERING ---
    if (loading || (!!quizData && !draftReady)) return (
        <div className="loading-screen">
            <FaSpinner className="spinner-icon" />
            <p>Đang tải dữ liệu bài thi...</p>
        </div>
    );

    if (error) return (
        <div className="error-screen">
            <FaExclamationCircle size={40} className="text-danger mb-3" />
            <h3>Đã có lỗi xảy ra</h3>
            <p>{error}</p>
            <button className="btn-back" onClick={() => navigate(-1)}>Quay lại</button>
        </div>
    );

    return (
        <div className="take-exam-white-theme exam-workspace">
            {/* HEADER */}
            <header className="exam-header">
                <div className="header-container">
                    {/* Cột 1: Bên trái */}
                    <div className="left-section">
                        <button className="btn-nav-back" onClick={() => navigate(-1)}>
                            <FaArrowLeft/> <span>Thoát</span>
                        </button>
                    </div>

                    {/* Cột 2: Ở giữa */}
                    <div className="exam-title-box">
                        <h1>{quizData?.title || "Listening Part 2"}</h1>
                        <span className="subtitle">Question-Response</span>
                    </div>

                    {/* Cột 3: Bên phải */}
                    <div className="exam-controls">
                        <div className={`timer-badge ${timeLeft < 300 ? 'urgent' : ''}`}>
                            <FaClock /> {formatTime(timeLeft)}
                        </div>
                        <button
                            className="btn-primary-submit"
                            onClick={() => handleSubmit()}
                            disabled={submitting}
                        >
                            {submitting ? <FaSpinner className="spinner-icon" /> : 'NỘP BÀI'}
                        </button>
                    </div>
                </div>
            </header>

            <ExamProgress questions={questions} answers={userAnswers} />
            <ExamDraftNotice status={draftStatus} />
            <main className="exam-content">
                {/* AUDIO PLAYER */}
                {audioUrl && (
                    <div className="audio-sticky-wrapper">
                        <div className="audio-player-glass">
                            <div className="icon-wrap">
                                <FaVolumeUp />
                            </div>
                            <div className="player-wrap">
                                <span className="label">🎧 AUDIO TRACK</span>
                                <audio
                                    controls
                                    className="native-audio"
                                    preload="metadata"
                                    controlsList="nodownload"
                                >
                                    <source src={audioUrl} />                                    Trình duyệt của bạn không hỗ trợ audio player.
                                </audio>
                            </div>
                        </div>
                    </div>
                )}

                {/* QUESTIONS GRID */}
                <div className="questions-grid">
                    {questions.map((q) => {
                        const isAnswered = !!userAnswers[q._id];
                        return (
                            <div key={q._id} id={`exam-question-${q._id}`} data-exam-question={q._id} tabIndex={-1} className={`question-card-minimal ${isAnswered ? 'done' : ''}`}>
                                <div className="card-header-minimal">
                                    <span className="q-tag">Question {q.questionNum}</span>
                                    {isAnswered ?
                                        <FaCheckCircle className="status-icon success" /> :
                                        <FaHeadphones className="status-icon pending" />
                                    }
                                </div>

                                <div className="options-wrapper">
                                    {['A', 'B', 'C'].map((label) => {
                                        const isSelected = userAnswers[q._id] === label;
                                        return (
                                            <button
                                                key={label}
                                                className={`option-circle ${isSelected ? 'active' : ''}`}
                                                onClick={() => handleSelectAnswer(q._id, label)}
                                                disabled={submitting}
                                            >
                                                {label}
                                            </button>
                                        )
                                    })}
                                </div>
                                <div className="card-footer-hint">Select one answer</div>
                            </div>
                        );
                    })}
                </div>
            </main>
        </div>
    );
};

export default TakeExamPart2;