<<<<<<< HEAD
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import styled from 'styled-components/native';

import MapView from '../MapView';
import CurLocationButton from '../CurLocationButton';
import LinearGradient from 'react-native-linear-gradient';
import {SCREEN_HEIGHT} from '../../../constants/Constants';

export default function MapViewPage() {
  const inset = useSafeAreaInsets();
  return (
    <Container>
      <MapView scrollEnabled={false} />
      <CurLocationButton positionProps={{top: inset.top + 20, right: 20}} />
      <BottomView>
        <LinearGradient
          colors={['white', 'rgba(255, 255, 255, 0)']}
          locations={[0, 1]}
          start={{x: 0, y: 1}}
          end={{x: 0, y: 0}}
          style={{height: SCREEN_HEIGHT / 2}}
        />
      </BottomView>
    </Container>
  );
}

const Container = styled.View`
  flex: 1;
`;

const BottomView = styled.View`
  flex: 1;
  justify-content: flex-end;
`;
=======
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import styled from 'styled-components/native';

import MapView from '../MapView';
import CurLocationButton from '../CurLocationButton';
import LinearGradient from 'react-native-linear-gradient';
import {SCREEN_HEIGHT} from '../../../constants/Constants';

export default function MapViewPage() {
  const inset = useSafeAreaInsets();
  return (
    <Container>
      <MapView scrollEnabled={false} />
      <CurLocationButton positionProps={{top: inset.top + 20, right: 20}} />
      <BottomView>
        <LinearGradient
          colors={['white', 'rgba(255, 255, 255, 0)']}
          locations={[0, 1]}
          start={{x: 0, y: 1}}
          end={{x: 0, y: 0}}
          style={{height: SCREEN_HEIGHT / 2}}
        />
      </BottomView>
    </Container>
  );
}

const Container = styled.View`
  flex: 1;
`;

const BottomView = styled.View`
  flex: 1;
  justify-content: flex-end;
`;
>>>>>>> 07b0382 (feat: 서버개발)
