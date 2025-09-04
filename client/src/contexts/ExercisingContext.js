<<<<<<< HEAD
import {createContext, useContext, useEffect, useRef, useState} from 'react';
import GeoLocation from 'react-native-geolocation-service';

import useTimer from '../hooks/useTimer';
import useLocationTracker from '../hooks/useLocationTracker';

const ExercisingContext = createContext();

export function ExercisingProvider({children}) {
  const cameraRef = useRef(null);
  const modeSelectRef = useRef(null);
  const [userLocation, setUserLocation] = useState([]);
  const [exerciseModeIdx, setExerciseModeIdx] = useState(-1);

  const {duration, setDuration, startTimer, stopTimer, pauseTimer} = useTimer();
  // metrics : {distance,calories, elevation}
  const [routes, setRoutes] = useState([]);
  const {metrics, resetTrackingData, startTracking, stopTracking} =
    useLocationTracker(setRoutes);
  const [pace, setPace] = useState(0);
  // 운동중 상태 [init | pause | running | end]
  const [exerciseState, setExerciseState] = useState('init');

  // 기록하기 제목
  const [title, setTitle] = useState('');
  // 기록하기 내용
  const [content, setContent] = useState('');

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
    <ExercisingContext.Provider
      value={{
        cameraRef,
        userLocation,
        setUserLocation,
        modeSelectRef,
        exerciseModeIdx,
        setExerciseModeIdx,
        exerciseState,
        setExerciseState,
        title,
        setTitle,
        content,
        setContent,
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
=======
import {createContext, useContext, useEffect, useRef, useState} from 'react';
import GeoLocation from 'react-native-geolocation-service';

import useTimer from '../hooks/useTimer';
import useLocationTracker from '../hooks/useLocationTracker';

const ExercisingContext = createContext();

export function ExercisingProvider({children}) {
  const cameraRef = useRef(null);
  const modeSelectRef = useRef(null);
  const [userLocation, setUserLocation] = useState([]);
  const [exerciseModeIdx, setExerciseModeIdx] = useState(-1);

  const {duration, setDuration, startTimer, stopTimer, pauseTimer} = useTimer();
  // metrics : {distance,calories, elevation,routes{latitude,longitude}}
  const {metrics, setMetrics, startTracking, stopTracking} =
    useLocationTracker();
  const [pace, setPace] = useState(0);
  // 운동중 상태 [init | pause | running | end]
  const [exerciseState, setExerciseState] = useState('init');

  // 기록하기 제목
  const [title, setTitle] = useState('');
  // 기록하기 내용
  const [content, setContent] = useState('');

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
    <ExercisingContext.Provider
      value={{
        cameraRef,
        userLocation,
        setUserLocation,
        modeSelectRef,
        exerciseModeIdx,
        setExerciseModeIdx,
        exerciseState,
        setExerciseState,
        title,
        setTitle,
        content,
        setContent,
        // 추가된 상태 변수들
        metrics,
        setMetrics,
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
>>>>>>> 07b0382 (feat: 서버개발)
