import {create} from 'zustand';
import {combine} from 'zustand/middleware';

type UserLocationState = {
  userLocation: number[];
};
type UserLocationActions = {
  setUserLocation: (location: [number, number]) => void;
};

const initialUserLocationState: UserLocationState = {
  userLocation: [],
};

export const useUserLocationStore = create(
  combine(
    initialUserLocationState,
    (set): UserLocationActions => ({
      setUserLocation: (location: [number, number]) =>
        set({userLocation: location}),
    }),
  ),
);
