import {create} from 'zustand';
import {combine} from 'zustand/middleware';

type TimerState = {
  startDate: Date | null;
  pausedDate: Date | null;
  totalPausedTime: number;
  isPaused: boolean;
};

type TimerActions = {
  startTimer: () => void;
  pauseTimer: () => void;
  resetTimer: () => void;
  getDuration: () => number;
};
const initialState: TimerState = {
  startDate: null,
  pausedDate: null,
  totalPausedTime: 0,
  isPaused: false,
};

export const useTimerStore = create(
  combine(initialState, (set, get) => ({
    // startTimer: pusedAt이 null이면 새로 시작, 아니면 일시정지 해제
    startTimer: () => {
      const {startDate, pausedDate, totalPausedTime, isPaused} = get();

      // 처음 시작하는 경우
      if (!startDate) {
        set({
          startDate: new Date(),
          isPaused: false,
          totalPausedTime: 0,
          pausedDate: null,
        });
        return;
      } else if (isPaused && pausedDate) {
        const elapsed = Date.now() - pausedDate.getTime();
        set({
          totalPausedTime: totalPausedTime + elapsed,
          pausedDate: null,
          isPaused: false,
        });
      }
    },

    pauseTimer: () => {
      if (get().isPaused) return;
      const pausedDate = new Date();
      set({pausedDate, isPaused: true});
    },

    resetTimer: () => {
      set({
        startDate: null,
        pausedDate: null,
        totalPausedTime: 0,
        isPaused: false,
      });
    },

    // @returns {number} 밀리초 (1000분의 1초) 단위 경과 시간
    getDuration: () => {
      const {startDate, totalPausedTime, isPaused, pausedDate} = get();
      if (!startDate) return 0;
      // paused 된 상태에서 경과 시간 계산
      if (isPaused && pausedDate) {
        return (
          (pausedDate.getTime() - startDate.getTime() - totalPausedTime) /
          1000
        ).toFixed(0);
      }
      return (
        (Date.now() - startDate.getTime() - totalPausedTime) /
        1000
      ).toFixed(0);
    },
  })),
);
