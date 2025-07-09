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
