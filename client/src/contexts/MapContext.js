<<<<<<< HEAD
import {createContext, useContext, useEffect, useRef, useState} from 'react';
import GeoLocation from 'react-native-geolocation-service';

const MapContext = createContext();

export function MapProvider({children}) {
  const modeSelectRef = useRef(null);
  const cameraRef = useRef(null);
  const carouselRef = useRef(null);
  const [modeIdx, setModeIdx] = useState(2); // default: 전체
  const [userLocation, setUserLocation] = useState([]);
  const [courses, setCourses] = useState([]);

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

  return (
    <MapContext.Provider
      value={{
        modeSelectRef,
        cameraRef,
        carouselRef,
        modeIdx,
        setModeIdx,
        userLocation,
        setUserLocation,
        courses,
        setCourses,
      }}>
      {children}
    </MapContext.Provider>
  );
}

export function useMapContext() {
  return useContext(MapContext);
}
=======
import {createContext, useContext, useRef, useState} from 'react';
import styled from 'styled-components/native';

import Icons from '../assets/svg';
import GlobalColor from '../GlobalColor';
import {Text6SemiBold} from '../components/FontText';

const MapContext = createContext();

export function MapProvider({children}) {
  const modeSelectRef = useRef(null);
  const cameraRef = useRef(null);
  const carouselRef = useRef(null);
  const [modeIdx, setModeIdx] = useState(2); // default: 전체
  const [userLocation, setUserLocation] = useState([0, 0]);
  const [courses, setCourses] = useState([]);

  return (
    <MapContext.Provider
      value={{
        modeSelectRef,
        cameraRef,
        carouselRef,
        modeIdx,
        setModeIdx,
        userLocation,
        setUserLocation,
        courses,
        setCourses,
      }}>
      {children}
    </MapContext.Provider>
  );
}

export function useMapContext() {
  return useContext(MapContext);
}
>>>>>>> 07b0382 (feat: 서버개발)
