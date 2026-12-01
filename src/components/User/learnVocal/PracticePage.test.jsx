import { vi } from 'vitest';
import React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import PracticePage from './PracticePage';
import { useAuth } from '../../../hooks/useAuth';
import { useVoc } from '../../../hooks/useVoc';

vi.mock('../../../hooks/useAuth');
vi.mock('../../../hooks/useVoc');
vi.mock('react-toastify', () => ({toast: {success: vi.fn(), error: vi.fn()}}));
const words = [
  {_id: 'one', word: 'apple', image: '/apple.png', isLearned: false},
  {_id: 'two', word: 'banana', image: '/banana.png', isLearned: false},
];
beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

test('saving progress does not shrink the exercise queue or reward a double click', async () => {
  const learnWord = vi.fn().mockResolvedValue({isLearned: true, awardedXP: 1});
  useAuth.mockReturnValue({user: {name: 'Student'}, isAuthenticated: true, refreshUser: vi.fn().mockResolvedValue({success: true})});
  useVoc.mockReturnValue({learnWord, resetWord: vi.fn()});
  const {rerender} = render(<PracticePage words={words} onClose={() => {}} />);
  fireEvent.change(screen.getByRole('textbox'), {target: {value: 'apple'}});
  fireEvent.click(screen.getByRole('button', {name: /Kiểm tra/}));
  fireEvent.keyDown(screen.getByRole('textbox'), {key: 'Enter'});
  await act(async () => {await Promise.resolve();});
  expect(learnWord).toHaveBeenCalledTimes(1);
  rerender(<PracticePage words={[{...words[0], isLearned: true}, words[1]]} onClose={() => {}} />);
  act(() => vi.advanceTimersByTime(800));
  expect(screen.getByAltText('banana')).toBeTruthy();
  fireEvent.change(screen.getByRole('textbox'), {target: {value: 'banana'}});
  fireEvent.click(screen.getByRole('button', {name: /Kiểm tra/}));
  await act(async () => {await Promise.resolve();});
  act(() => vi.advanceTimersByTime(800));
  expect(screen.getByText('2/2 từ đúng')).toBeTruthy();
});

test('failed persistence preserves the current question for retry', async () => {
  const learnWord = vi.fn().mockRejectedValue(new Error('offline'));
  useAuth.mockReturnValue({user: {name: 'Student'}, isAuthenticated: true, refreshUser: vi.fn()});
  useVoc.mockReturnValue({learnWord, resetWord: vi.fn()});
  render(<PracticePage words={words} onClose={() => {}} />);
  fireEvent.change(screen.getByRole('textbox'), {target: {value: 'apple'}});
  fireEvent.click(screen.getByRole('button', {name: /Kiểm tra/}));
  await act(async () => {await Promise.resolve();});
  act(() => vi.advanceTimersByTime(2000));
  expect(screen.getByAltText('apple')).toBeTruthy();
  expect(screen.getByRole('button', {name: /Kiểm tra/}).disabled).toBe(false);
});
