import {createContext, useContext, useRef, useState} from 'react';
import styled from 'styled-components/native';

import Icons from '../assets/svg';
import GlobalColor from '../GlobalColor';
import {Text6SemiBold} from '../components/FontText';

const MapContext = createContext();

export function MapProvider({children}) {
  const modeSelectRef = useRef(null);
  const [modeIdx, setModeIdx] = useState(0);
  const [tempModeIdx, setTempModeIdx] = useState(0);
  const getMode = (idx, isGreen) =>
    [
      {
        name: '산책',
        icon: (
          <Icons.MapWalkingIcon
            size={30}
            color={isGreen ? GlobalColor.Main[70] : GlobalColor.white}
          />
        ),
      },
      {
        name: '런닝',
        icon: (
          <Icons.MapRunningIcon
            size={30}
            color={isGreen ? GlobalColor.Main[70] : GlobalColor.white}
          />
        ),
      },
      {
        name: '등산',
        icon: (
          <Icons.MapClimbingIcon
            size={30}
            color={isGreen ? GlobalColor.Main[70] : GlobalColor.white}
          />
        ),
      },
      {
        name: '전체',
        icon: (
          <ALLText
            style={{
              color: isGreen ? GlobalColor.Main[70] : GlobalColor.white,
            }}>
            ALL
          </ALLText>
        ),
      },
    ][idx];
  const cameraRef = useRef(null);
  const [userLocation, setUserLocation] = useState([0, 0]);

  return (
    <MapContext.Provider
      value={{
        modeSelectRef,
        modeIdx,
        setModeIdx,
        tempModeIdx,
        setTempModeIdx,
        getMode,
        cameraRef,
        userLocation,
        setUserLocation,
      }}>
      {children}
    </MapContext.Provider>
  );
}

export function useMapContext() {
  return useContext(MapContext);
}

const ALLText = styled(Text6SemiBold)`
  font-size: 18px;
  color: ${GlobalColor.white};
`;
