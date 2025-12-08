import {create} from 'zustand';
import {combine} from 'zustand/middleware';

// 운동중 상태 [init | pause | running | end]
type ExerciseState = {
  exerciseState: 'init' | 'running' | 'pause' | 'end';
};
type ExerciseActions = {
  setExerciseState: (state: ExerciseState['exerciseState']) => void;
};

const initialExerciseState: ExerciseState = {
  exerciseState: 'init',
};

export const useExerciseStateStore = create(
  combine(
    initialExerciseState,
    (set): ExerciseActions => ({
      setExerciseState: (state: ExerciseState['exerciseState']) =>
        set({exerciseState: state}),
    }),
  ),
);
