import {EXERCISE_MODE, ExerciseType} from '@src/constants/constants';
import {create} from 'zustand';
import {combine} from 'zustand/middleware';

type ExerciseModeType = Exclude<ExerciseType, 'all'>;

type ExerciseModeTypeState = {
  exerciseModeType: ExerciseModeType;
};
type ExerciseModeTypeActions = {
  setExerciseModeType: (type: ExerciseModeType) => void;
  getPostActivityType: (
    type: ExerciseModeType,
  ) => 'WALKING' | 'RUNNING' | 'CYCLING';
};

const initalExerciseModeTypeState: ExerciseModeTypeState = {
  exerciseModeType: EXERCISE_MODE.WALKING,
};
export const useExerciseModeTypeStore = create(
  combine(
    initalExerciseModeTypeState,
    (set): ExerciseModeTypeActions => ({
      setExerciseModeType: (type: ExerciseModeType) =>
        set({exerciseModeType: type}),
      getPostActivityType: (type: ExerciseModeType) => {
        switch (type) {
          case 'walking':
            return 'WALKING';
          case 'running':
            return 'RUNNING';
          case 'hiking':
            return 'CYCLING';
        }
      },
    }),
  ),
);
