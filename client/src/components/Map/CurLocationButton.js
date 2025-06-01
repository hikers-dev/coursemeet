import {Pressable} from 'react-native';

import GlobalColor from '../../GlobalColor';
import Icons from '../../assets/svg';

export default function CurLocationButton() {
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
        console.log('현재 위치로 이동');
      }}>
      <Icons.GPSIcon />
    </Pressable>
  );
}
