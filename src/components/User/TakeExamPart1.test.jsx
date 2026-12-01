import { vi } from 'vitest';
import React, { StrictMode } from 'react';
import { act, render } from '@testing-library/react';
import TakeExamPart1 from './TakeExamPart1';
import { getQuizById, postSubmitQuiz } from '../../services/quizService';
vi.mock('../../services/quizService');
vi.mock('../../hooks/useAuth', () => ({useAuth: () => ({user: {_id: 'draft-test-user'}})}));
const { mockNavigate } = vi.hoisted(() => ({ mockNavigate: vi.fn() }));
vi.mock('react-router-dom', () => ({useParams: () => ({id: 'exam'}), useNavigate: () => mockNavigate}));

test('expiry submits an incomplete exam once without asking confirmation', async () => {
  vi.useFakeTimers();
  const confirm = vi.spyOn(window, 'confirm').mockReturnValue(false);
  getQuizById.mockResolvedValue({data: {title: 'Exam', timeLimit: 1 / 60,
    questions: [{_id: 'q', questionText: ['Question'], options: [{text: 'A'}, {text: 'B'}]}]}});
  postSubmitQuiz.mockResolvedValue({data: {_id: 'result'}});
  try {
    render(<StrictMode><TakeExamPart1 /></StrictMode>);
    await act(async () => {await Promise.resolve();});
    await act(async () => {vi.advanceTimersByTime(1500);});
    expect(confirm).not.toHaveBeenCalled();
    expect(postSubmitQuiz).toHaveBeenCalledTimes(1);
    expect(postSubmitQuiz).toHaveBeenCalledWith({quizId: 'exam', answers: [], timeSpent: 1, attemptKey: expect.any(String)});
    expect(mockNavigate).toHaveBeenCalledWith('/quiz-result/result');
  } finally {confirm.mockRestore(); vi.useRealTimers();}
});
