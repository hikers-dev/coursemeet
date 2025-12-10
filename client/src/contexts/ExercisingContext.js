import {createContext, useContext, useEffect, useRef, useState} from 'react';

import useTimer from '../hooks/useTimer';
import useLocationTracker from '../hooks/useLocationTracker';

const ExercisingContext = createContext();

export function ExercisingProvider({children}) {
  const cameraRef = useRef(null);
  const modeSelectRef = useRef(null);

  const {duration, setDuration, startTimer, stopTimer, pauseTimer} = useTimer();
  // metrics : {distance,calories, elevation}
  const [routes, setRoutes] = useState([]);
  const {metrics, resetTrackingData, startTracking, stopTracking} =
    useLocationTracker(setRoutes);
  const [pace, setPace] = useState(0);

  return (
    <ExercisingContext.Provider
      value={{
        cameraRef,
        modeSelectRef,

        // 추가된 상태 변수들
        metrics,
        resetTrackingData,
        routes,
        setRoutes,
        pace,
        setPace,
        startTracking,
        stopTracking,
        duration,
        setDuration,
        startTimer,
        stopTimer,
        pauseTimer,
      }}>
      {children}
    </ExercisingContext.Provider>
  );
}

export function useExercisingContext() {
  return useContext(ExercisingContext);
}
