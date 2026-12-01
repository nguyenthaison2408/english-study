import { useEffect, useRef } from 'react';

export default function useExamTimer(duration, enabled, sessionId, onExpire, setTimeLeft) {
  const latest = useRef(onExpire);
  latest.current = onExpire;
  useEffect(() => {
    if (!enabled || duration <= 0) return undefined;
    const deadline = Date.now() + duration * 1000;
    let expired = false;
    const tick = () => {
      const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setTimeLeft(remaining);
      if (!remaining && !expired) {
        expired = true;
        clearInterval(timer);
        latest.current(true);
      }
    };
    const timer = setInterval(tick, 250);
    return () => clearInterval(timer);
  }, [duration, enabled, sessionId, setTimeLeft]);
}
