import {View, Text} from 'react-native';
import MapImage from '../../components/MapImage';

export default function Home() {
  // const geometry = {
  //   type: 'LineString',
  //   coordinates: [
  //     [126.9784, 37.5665],
  //     [126.9785, 37.5666],
  //     [126.9786, 37.5667],
  //     [126.9787, 37.5668],
  //     [126.9788, 37.5669],
  //     [126.9789, 37.567],
  //   ],
  // };
  return (
    <View>
      <Text>Home</Text>
      {/* <View style={{height: 300, width: '100%'}}>
        <MapImage geometry={geometry} scrollEnabled={false} />
      </View> */}
    </View>
  );
}
