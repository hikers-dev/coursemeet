import {create} from 'zustand';
import {combine} from 'zustand/middleware';

type ExercisingStateState = {
  pace: number;
};
type ExercisingStateActions = {
  setPace: (pace: number) => void;
};
const initialExercisingState: ExercisingStateState = {
  pace: 0,
};

export const useExercisingStateStore = create(
  combine(
    initialExercisingState,
    (set): ExercisingStateActions => ({
      setPace: (pace: number) => set({pace}),
    }),
  ),
);
