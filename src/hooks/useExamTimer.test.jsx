import { vi } from 'vitest';
import React, { StrictMode, useState } from 'react';
import { act, renderHook } from '@testing-library/react';
import useExamTimer from './useExamTimer';

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

test('expires once in StrictMode and uses the latest answers callback', () => {
  const first = vi.fn();
  const latest = vi.fn();
  const {result, rerender} = renderHook(({callback}) => {
    const [remaining, setRemaining] = useState(2);
    useExamTimer(2, true, 'exam', callback, setRemaining);
    return remaining;
  }, {initialProps: {callback: first}, wrapper: ({children}) => <StrictMode>{children}</StrictMode>});
  act(() => vi.advanceTimersByTime(1000));
  expect(result.current).toBe(1);
  rerender({callback: latest});
  act(() => vi.advanceTimersByTime(3000));
  expect(result.current).toBe(0);
  expect(first).not.toHaveBeenCalled();
  expect(latest).toHaveBeenCalledTimes(1);
  expect(latest).toHaveBeenCalledWith(true);
});

test('deadline catches up after background throttling and cleans up on unmount', () => {
  const expire = vi.fn();
  const {result, unmount} = renderHook(() => {
    const [remaining, setRemaining] = useState(20);
    useExamTimer(20, true, 'exam', expire, setRemaining);
    return remaining;
  });
  vi.setSystemTime(Date.now() + 21000);
  act(() => vi.advanceTimersByTime(250));
  expect(result.current).toBe(0);
  expect(expire).toHaveBeenCalledTimes(1);
  unmount();
  act(() => vi.advanceTimersByTime(60000));
  expect(expire).toHaveBeenCalledTimes(1);
});
