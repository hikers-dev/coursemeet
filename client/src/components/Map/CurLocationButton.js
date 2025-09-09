<<<<<<< HEAD
import {Pressable} from 'react-native';

import {useMapContext} from '../../contexts/MapContext';
import GlobalColor from '../../GlobalColor';
import Icons from '../../assets/svg';

/** 맵 화면이 현재 위치로 이동합니다 */
export default function CurLocationButton() {
  const {cameraRef, userLocation} = useMapContext();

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
        borderColor: GlobalColor.GrayScale[40],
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
=======
import {Pressable} from 'react-native';

import GlobalColor from '../../GlobalColor';
import Icons from '../../assets/svg';
import {useMapContext} from '../../contexts/MapContext';

/** 맵 화면이 현재 위치로 이동합니다 */
export default function CurLocationButton() {
  const {cameraRef, userLocation} = useMapContext();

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
        borderColor: GlobalColor.GrayScale[40],
      }}
      onPress={() => {
        console.log('[CurLocationButton] 현재 위치로 이동', userLocation);
        cameraRef.current?.setCamera({
          centerCoordinate: userLocation,
          zoomLevel: 10,
          animationDuration: 2000,
        });
      }}>
      <Icons.GPSIcon />
    </Pressable>
  );
}
>>>>>>> 07b0382 (feat: 서버개발)
