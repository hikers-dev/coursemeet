import {useState, useRef, useEffect} from 'react';

export const useTimer = () => {
  const [duration, setDuration] = useState(0); // 초 단위
  const timerRef = useRef(null);
  const startTimestampRef = useRef(null);

  const start = () => {
    if (timerRef.current) return; // 중복 방지

    startTimestampRef.current = Date.now();
    timerRef.current = setInterval(() => {
      const now = Date.now();
      const elapsed = Math.floor((now - startTimestampRef.current) / 1000);
      setDuration(elapsed);
    }, 1000);
  };

  const stop = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setDuration(0);
    startTimestampRef.current = null;
  };

  const pause = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  return {duration, start, stop, pause};
};
