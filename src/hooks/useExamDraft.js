import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useAuth } from './useAuth';

const prefix = 'ths-exam-draft:v1:';
const newId = () => globalThis.crypto?.randomUUID?.() || `attempt-${Date.now()}-${Math.random().toString(36).slice(2)}`;
function signature(quiz, duration) {
  const text = JSON.stringify([duration, quiz.contentVersion || 0, quiz.audio, quiz.questions?.map(q => [q._id, q.questionText, q.questionImage, q.questionAudio, q.options])]);
  let hash = 1469598103934665603n;
  for (let i = 0; i < text.length; i++) hash = BigInt.asUintN(64, (hash ^ BigInt(text.charCodeAt(i))) * 1099511628211n);
  return hash.toString(16);
}

export default function useExamDraft(quiz, quizId, fallbackMinutes) {
  const { user } = useAuth();
  const owner = user?._id || user?.userId;
  const storageKey = owner && quizId ? `${prefix}${owner}:${quizId}` : null;
  const duration = (quiz?.timeLimit || fallbackMinutes) * 60;
  const revision = useMemo(() => quiz ? signature(quiz, duration) : '', [quiz, duration]);
  const identity = `${storageKey}:${revision}`;
  const [draft, setDraft] = useState(null);
  const [timeLeft, setTimeLeft] = useState(duration);
  const [storageError, setStorageError] = useState(false);
  const [online, setOnline] = useState(() => navigator.onLine !== false);
  const stopped = useRef(false);
  const latest = useRef(null);
  const ready = !!quiz && !!storageKey && draft?.identity === identity;
  latest.current = ready ? draft : null;

  useEffect(() => {
    if (!quiz || !storageKey) return;
    stopped.current = false;
    let saved;
    try { saved = JSON.parse(localStorage.getItem(storageKey)); } catch { saved = null; }
    const valid = saved?.revision === revision && typeof saved.attemptKey === 'string' && /^[a-zA-Z0-9-]{12,80}$/.test(saved.attemptKey) &&
      Number.isFinite(saved.deadline) && Number.isFinite(saved.startedAt) && saved.deadline === saved.startedAt + duration * 1000 &&
      saved.startedAt <= Date.now() + 5000 && saved.answers && typeof saved.answers === 'object' && !Array.isArray(saved.answers);
    const ids = new Set((quiz.questions || []).map(q => String(q._id)));
    const answers = valid ? Object.fromEntries(Object.entries(saved.answers).filter(([id, answer]) => ids.has(id) && /^[A-D]$/.test(answer))) : {};
    const startedAt = valid ? saved.startedAt : Date.now();
    const deadline = valid ? saved.deadline : startedAt + duration * 1000;
    setDraft({ identity, revision, answers, startedAt, deadline, attemptKey: valid ? saved.attemptKey : newId(), restored: !!valid });
    setTimeLeft(Math.max(0, Math.ceil((deadline - Date.now()) / 1000)));
  }, [quiz, storageKey, identity, revision, duration]);

  const flush = useCallback(() => {
    const current = latest.current;
    if (!current || !storageKey || stopped.current) return;
    try { localStorage.setItem(storageKey, JSON.stringify(current)); setStorageError(false); }
    catch { setStorageError(true); }
  }, [storageKey]);
  useEffect(() => { if (ready) flush(); }, [draft, ready, flush]);
  useEffect(() => {
    const updateOnline = () => setOnline(navigator.onLine !== false);
    window.addEventListener('pagehide', flush);
    window.addEventListener('online', updateOnline);
    window.addEventListener('offline', updateOnline);
    return () => {
      window.removeEventListener('pagehide', flush);
      window.removeEventListener('online', updateOnline);
      window.removeEventListener('offline', updateOnline);
    };
  }, [flush]);

  const setUserAnswers = useCallback(value => setDraft(previous => {
    if (!previous || previous.identity !== identity || Date.now() >= previous.deadline || stopped.current) return previous;
    return { ...previous, answers: typeof value === 'function' ? value(previous.answers) : value };
  }), [identity]);
  const clearDraft = useCallback(() => {
    stopped.current = true;
    try { if (storageKey) localStorage.removeItem(storageKey); } catch { /* The submission still succeeds when storage is blocked. */ }
  }, [storageKey]);

  return {
    userAnswers: ready ? draft.answers : {}, setUserAnswers, timeLeft, setTimeLeft,
    ready, duration, deadline: ready ? draft.deadline : null, attemptKey: ready ? draft.attemptKey : null, clearDraft,
    status: { ready, restored: ready && draft.restored, online, storageError, expired: ready && timeLeft <= 0 },
  };
}
