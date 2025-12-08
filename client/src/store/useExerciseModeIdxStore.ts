import {create} from 'zustand';
import {combine} from 'zustand/middleware';

// 운동 분류 0: 산책, 1: 달리기
type ExerciseModeIdxState = {
  exerciseModeIdx: number;
};
type ExerciseModeIdxActions = {
  setExerciseModeIdx: (idx: number) => void;
};

const initalExerciseModeIdxState: ExerciseModeIdxState = {
  exerciseModeIdx: -1,
};
export const useExerciseModeIdx = create(
  combine(
    initalExerciseModeIdxState,
    (set): ExerciseModeIdxActions => ({
      setExerciseModeIdx: (idx: number) => set({exerciseModeIdx: idx}),
    }),
  ),
);
