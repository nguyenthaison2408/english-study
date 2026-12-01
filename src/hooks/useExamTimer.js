import { useEffect, useRef } from 'react';

export default function useExamTimer(duration, enabled, sessionId, onExpire, setTimeLeft, savedDeadline = null) {
  const latest = useRef(onExpire);
  latest.current = onExpire;
  useEffect(() => {
    if (!enabled || duration <= 0) return undefined;
    const deadline = savedDeadline ?? Date.now() + duration * 1000;
    let expired = false;
    const tick = () => {
      const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setTimeLeft(remaining);
      if (!remaining && !expired && navigator.onLine !== false) {
        expired = true;
        clearInterval(timer);
        latest.current(true);
      }
    };
    const timer = setInterval(tick, 250);
    tick();
    window.addEventListener('online', tick);
    return () => { clearInterval(timer); window.removeEventListener('online', tick); };
  }, [duration, enabled, sessionId, setTimeLeft, savedDeadline]);
}
