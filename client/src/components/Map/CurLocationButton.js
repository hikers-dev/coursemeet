import {Pressable} from 'react-native';

import {useUserLocationStore} from '@src/store/useUserLocation';
import {useMapContext} from '../../contexts/MapContext';
import GlobalColor from '../../constants/globalColor';
import Icons from '../../../assets/svg';

/** 맵 화면이 현재 위치로 이동합니다 */
export default function CurLocationButton() {
  const {cameraRef} = useMapContext();
  const userLocation = useUserLocationStore(state => state.userLocation);

  return (
    <Pressable
      style={{
        width: 40,
        height: 40,
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: '5%',
        backgroundColor: 'white',
        borderRadius: 100,
        borderWidth: 1.25,
        borderColor: GlobalColor.GRAY[40],
      }}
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
    </Pressable>
  );
}
