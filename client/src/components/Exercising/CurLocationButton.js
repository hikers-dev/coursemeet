<<<<<<< HEAD
import styled from 'styled-components/native';

import {useExercisingContext} from '../../contexts/ExercisingContext';
import GlobalColor from '../../GlobalColor';
import Icons from '../../assets/svg';

/** 맵 화면이 현재 위치로 이동합니다 */
export default function CurLocationButton({positionProps}) {
  const {cameraRef, userLocation} = useExercisingContext();

  return (
    <Container
      style={{...positionProps}}
      onPress={() => {
        console.log('[CurLocationButton] 현재 위치로 이동', userLocation);
        // const zoomLevel = cameraRef?.current?.zoomLevel;
        cameraRef?.current?.setCamera({
          centerCoordinate: userLocation,
          // zoomLevel: zoomLevel < 13 ? zoomLevel : 13,
          animationDuration: 1000,
        });
      }}>
      <Icons.GPSIcon />
    </Container>
  );
}

const Container = styled.Pressable`
  position: absolute;
  width: 40px;
  height: 40px;
  align-items: center;
  justify-content: center;
  background-color: white;
  border-radius: 100px;
  border-width: 1.25px;
  border-color: ${GlobalColor.GrayScale[40]};
  elevation: 4;
`;
=======
import styled from 'styled-components/native';

import {useExercisingContext} from '../../contexts/ExercisingContext';
import GlobalColor from '../../GlobalColor';
import Icons from '../../assets/svg';

/** 맵 화면이 현재 위치로 이동합니다 */
export default function CurLocationButton({positionProps}) {
  const {cameraRef, userLocation} = useExercisingContext();

  return (
    <Container
      style={{...positionProps}}
      onPress={() => {
        console.log('[CurLocationButton] 현재 위치로 이동', userLocation);
        // const zoomLevel = cameraRef?.current?.zoomLevel;
        cameraRef?.current?.setCamera({
          centerCoordinate: userLocation,
          // zoomLevel: zoomLevel < 13 ? zoomLevel : 13,
          animationDuration: 1000,
        });
      }}>
      <Icons.GPSIcon />
    </Container>
  );
}

const Container = styled.Pressable`
  position: absolute;
  width: 40px;
  height: 40px;
  align-items: center;
  justify-content: center;
  background-color: white;
  border-radius: 100px;
  border-width: 1.25px;
  border-color: ${GlobalColor.GrayScale[40]};
  elevation: 4;
`;
>>>>>>> 07b0382 (feat: 서버개발)
