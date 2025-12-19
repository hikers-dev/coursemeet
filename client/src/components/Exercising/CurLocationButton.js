import styled from 'styled-components/native';

import {useExercisingContext} from '../../contexts/ExercisingContext';
import GlobalColor from '../../constants/globalColor';
import Icons from '../../../assets/svg';
import {useUserLocationStore} from '@src/store/useUserLocation';

/** 맵 화면이 현재 위치로 이동합니다 */
export default function CurLocationButton({positionProps}) {
  const {cameraRef} = useExercisingContext();
  const userLocation = useUserLocationStore(state => state.userLocation);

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
  border-color: ${GlobalColor.GRAY[40]};
  elevation: 4;
`;
