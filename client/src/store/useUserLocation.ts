import {create} from 'zustand';
import {combine} from 'zustand/middleware';

type LocationType = [longitude: number, latitude: number] | [];

type UserLocationState = {
  userLocation: LocationType;
};
type UserLocationActions = {
  setUserLocation: (location: LocationType) => void;
};

const initialUserLocationState: UserLocationState = {
  userLocation: [],
};

export const useUserLocationStore = create(
  combine(
    initialUserLocationState,
    (set): UserLocationActions => ({
      setUserLocation: (location: LocationType) =>
        set({userLocation: location}),
    }),
  ),
);
