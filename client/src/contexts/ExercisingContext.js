import {createContext, useContext, useEffect, useRef, useState} from 'react';
import GeoLocation from 'react-native-geolocation-service';

const ExercisingContext = createContext();

export function ExercisingProvider({children}) {
  const cameraRef = useRef(null);
  const modeSelectRef = useRef(null);
  const [userLocation, setUserLocation] = useState([]);
  const [exerciseModeIdx, setExerciseModeIdx] = useState(-1);

  // 운동중 상태 [init | pause | running | end]
  const [exerciseState, setExerciseState] = useState('init');
  // 킬로미터
  const [kilometer, setKilometer] = useState(0);
  // 누적고도
  const [totalAltitude, setTotalAltitude] = useState(0);
  // 페이스: 1km를 이동하는 시간 ( 현재 속도로 1km를 7분 27초만에 이동 = 페이스: 7'27" )
  const [pace, setPace] = useState(0);
  // 케이던스: SPM(Steps Per Minute)
  const [cadence, setCadence] = useState(0);
  // 칼로리
  const [calorie, setCalorie] = useState(0);
  // 소요 시간
  const [totalTime, setTotalTime] = useState(0);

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
        kilometer,
        setKilometer,
        totalAltitude,
        setTotalAltitude,
        pace,
        setPace,
        cadence,
        setCadence,
        calorie,
        setCalorie,
        totalTime,
        setTotalTime,
        title,
        setTitle,
        content,
        setContent,
      }}>
      {children}
    </ExercisingContext.Provider>
  );
}

export function useExercisingContext() {
  return useContext(ExercisingContext);
}
