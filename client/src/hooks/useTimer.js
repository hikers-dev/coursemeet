<<<<<<< HEAD
import {useRef, useState} from 'react';

export default function useTimer(onTick) {
  const [duration, setDuration] = useState(0);
  const timerRef = useRef(null);
  const startTimestampRef = useRef(null);
  const pausedDurationRef = useRef(0); // 누적된 시간 저장

  const startTimer = () => {
    if (timerRef.current) return;

    startTimestampRef.current = Date.now();
    timerRef.current = setInterval(() => {
      const now = Date.now();
      const elapsed =
        Math.floor((now - startTimestampRef.current) / 1000) +
        pausedDurationRef.current;
      setDuration(elapsed);
      if (onTick) onTick(elapsed);
    }, 1000);
  };

  const pauseTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
      if (startTimestampRef.current) {
        // 현재까지 시간 누적
        pausedDurationRef.current += Math.floor(
          (Date.now() - startTimestampRef.current) / 1000,
        );
        startTimestampRef.current = null;
      }
    }
  };

  const stopTimer = () => {
    pauseTimer();
    setDuration(0);
    pausedDurationRef.current = 0; // 누적 시간 초기화
    startTimestampRef.current = null;
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  return {duration, setDuration, startTimer, pauseTimer, stopTimer};
}
=======
import {useRef, useState} from 'react';

export default function useTimer(onTick) {
  const [duration, setDuration] = useState(0);
  const timerRef = useRef(null);
  const startTimestampRef = useRef(null);
  const pausedDurationRef = useRef(0); // 누적된 시간 저장

  const startTimer = () => {
    if (timerRef.current) return;

    startTimestampRef.current = Date.now();
    timerRef.current = setInterval(() => {
      const now = Date.now();
      const elapsed =
        Math.floor((now - startTimestampRef.current) / 1000) +
        pausedDurationRef.current;
      setDuration(elapsed);
      if (onTick) onTick(elapsed);
    }, 1000);
  };

  const pauseTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
      if (startTimestampRef.current) {
        // 현재까지 시간 누적
        pausedDurationRef.current += Math.floor(
          (Date.now() - startTimestampRef.current) / 1000,
        );
        startTimestampRef.current = null;
      }
    }
  };

  const stopTimer = () => {
    pauseTimer();
  };

  return {duration, setDuration, startTimer, pauseTimer, stopTimer};
}
>>>>>>> 07b0382 (feat: 서버개발)
