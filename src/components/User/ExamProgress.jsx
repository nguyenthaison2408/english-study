import React, { useEffect, useState } from 'react';

const ExamProgress = ({ questions, answers, onNavigate, activeSection }) => {
  const [current, setCurrent] = useState(null);
  const answered = questions.filter(q => Boolean(answers[q._id])).length;
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible.length) setCurrent(visible[0].target.dataset.examQuestion);
    }, { rootMargin: '-170px 0px -45% 0px' });
    questions.forEach(q => {
      const element = document.getElementById(`exam-question-${q._id}`);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, [questions, activeSection]);

  const jump = q => {
    setCurrent(String(q._id));
    if (onNavigate) onNavigate(q);
    requestAnimationFrame(() => {
      const element = document.getElementById(`exam-question-${q._id}`);
      element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      element?.focus({ preventScroll: true });
    });
  };

  return <nav className="exam-progress" aria-label="Tiến độ làm bài">
    <div className="exam-progress__summary">
      <strong>{answered}<span> / {questions.length} câu</span></strong>
      <span className="exam-progress__legend"><i /> Đã trả lời</span>
      <progress max={questions.length || 1} value={answered} aria-label="Số câu đã trả lời" />
    </div>
    <div className="exam-progress__numbers">
      {questions.map((q, index) => <button key={q._id} type="button"
        className={`${answers[q._id] ? 'answered' : ''} ${current === String(q._id) ? 'current' : ''}`}
        aria-label={`Câu ${q.globalIndex || q.questionNum || index + 1}, ${answers[q._id] ? 'đã trả lời' : 'chưa trả lời'}`}
        aria-current={current === String(q._id) ? 'location' : undefined}
        onClick={() => jump(q)}>{q.globalIndex || q.questionNum || index + 1}</button>)}
    </div>
  </nav>;
};
export default ExamProgress;
