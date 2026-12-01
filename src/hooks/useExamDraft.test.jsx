import { vi } from 'vitest';
import { act, renderHook } from '@testing-library/react';
import useExamDraft from './useExamDraft';
import useExamTimer from './useExamTimer';
const session = vi.hoisted(() => ({user: {_id: 'learner-a'}}));
vi.mock('./useAuth', () => ({useAuth: () => session}));
const quiz = {timeLimit: 1, questions: [{_id: 'q1', questionText: ['Choose'], options: [{text:'One'}, {text:'Two'}]}]};
beforeEach(() => {localStorage.clear(); vi.useFakeTimers(); session.user = {_id:'learner-a'}; Object.defineProperty(navigator,'onLine',{configurable:true,value:true});});
afterEach(() => {vi.useRealTimers(); vi.restoreAllMocks();});

test('reload restores answers and the original deadline and successful submission clears the draft', () => {
  const first = renderHook(() => useExamDraft(quiz,'exam',1));
  const deadline = first.result.current.deadline, key = first.result.current.attemptKey;
  act(() => first.result.current.setUserAnswers({q1:'B'}));
  first.unmount();
  vi.setSystemTime(Date.now()+20000);
  const next = renderHook(() => useExamDraft(quiz,'exam',1));
  expect(next.result.current.userAnswers).toEqual({q1:'B'});
  expect(next.result.current.timeLeft).toBe(40);
  expect(next.result.current.deadline).toBe(deadline);
  expect(next.result.current.attemptKey).toBe(key);
  act(() => next.result.current.clearDraft());
  act(() => window.dispatchEvent(new Event('pagehide')));
  expect(localStorage.length).toBe(0);
});

test('another account cannot restore answers and changed content starts a new attempt', () => {
  const first = renderHook(() => useExamDraft(quiz,'exam',1));
  act(() => first.result.current.setUserAnswers({q1:'A'})); first.unmount();
  session.user = {_id:'learner-b'};
  const other = renderHook(() => useExamDraft(quiz,'exam',1));
  expect(other.result.current.userAnswers).toEqual({}); other.unmount();
  session.user = {_id:'learner-a'};
  const changed = {...quiz,contentVersion:2};
  const revised = renderHook(() => useExamDraft(changed,'exam',1));
  expect(revised.result.current.userAnswers).toEqual({});
  expect(revised.result.current.status.restored).toBe(false);
});

test('offline expiry locks answers and submits once when the connection returns', () => {
  const submit = vi.fn();
  const {result} = renderHook(() => {
    const draft = useExamDraft(quiz,'exam',1);
    useExamTimer(draft.duration,draft.ready,'exam',submit,draft.setTimeLeft,draft.deadline);
    return draft;
  });
  act(() => result.current.setUserAnswers({q1:'A'}));
  Object.defineProperty(navigator,'onLine',{configurable:true,value:false});
  act(() => {window.dispatchEvent(new Event('offline'));vi.advanceTimersByTime(61000);});
  expect(submit).not.toHaveBeenCalled();
  act(() => result.current.setUserAnswers({q1:'B'}));
  expect(result.current.userAnswers).toEqual({q1:'A'});
  Object.defineProperty(navigator,'onLine',{configurable:true,value:true});
  act(() => {window.dispatchEvent(new Event('online'));vi.advanceTimersByTime(1000);});
  expect(submit).toHaveBeenCalledTimes(1);
});

test('blocked storage reports a warning while keeping the current answers usable', () => {
  vi.spyOn(Storage.prototype,'setItem').mockImplementation(() => {throw new Error('quota');});
  const {result} = renderHook(() => useExamDraft(quiz,'exam',1));
  act(() => result.current.setUserAnswers({q1:'B'}));
  expect(result.current.userAnswers).toEqual({q1:'B'});
  expect(result.current.status.storageError).toBe(true);
});
