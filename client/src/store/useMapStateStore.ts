import {create} from 'zustand';

import {ExerciseMode, ExerciseType} from '@src/constants/Constants';

type CoursesType = [number, number][] | [];

interface MapStates {
  currentMode: ExerciseType;
  courses: CoursesType;
}
interface MapStatesActions {
  setCurrentMode: (mode: ExerciseType) => void;
  setCourses: (courses: CoursesType) => void;
}

const initialMapState: MapStates = {
  currentMode: ExerciseMode.ALL,
  courses: [],
};

export const useMapStateStore = create<MapStates & MapStatesActions>(set => ({
  ...initialMapState,
  setCurrentMode: mode => set({currentMode: mode}),
  setCourses: courses => set({courses}),
}));
