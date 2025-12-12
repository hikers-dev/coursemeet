import {create} from 'zustand';
import {combine} from 'zustand/middleware';

// 운동중 상태 [init | pause | running | end]
type ExerciseTypeState = {
  exerciseState: 'init' | 'running' | 'pause' | 'end';
};
type ExerciseTypeActions = {
  setExerciseState: (state: ExerciseTypeState['exerciseState']) => void;
};

const initialExerciseState: ExerciseTypeState = {
  exerciseState: 'init',
};

export const useExerciseTypeStore = create(
  combine(
    initialExerciseState,
    (set): ExerciseTypeActions => ({
      setExerciseState: (state: ExerciseTypeState['exerciseState']) =>
        set({exerciseState: state}),
    }),
  ),
);
