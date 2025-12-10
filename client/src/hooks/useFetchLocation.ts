import GeoLocation from 'react-native-geolocation-service';
import {useUserLocationStore} from '../store/useUserLocation';
import {useEffect} from 'react';

export const useFetchLocationOnce = () => {
  const setUserLocation = useUserLocationStore(state => state.setUserLocation);
  useEffect(() => {
    GeoLocation.getCurrentPosition(
      position => {
        const {longitude, latitude} = position.coords;
        setUserLocation([longitude, latitude]);
      },
      error => console.log(error),
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 10000,
      },
    );
  }, []);
};
