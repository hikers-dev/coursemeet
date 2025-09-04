<<<<<<< HEAD
import styled from 'styled-components/native';

import {requireLocationPermission} from '../../utils/Permissions';
import LinearGradient from 'react-native-linear-gradient';
import {SCREEN_HEIGHT} from '../../constants/Constants';

import MapView from '../../components/Exercising/MapView';
import {ExcercisingStartButton} from '../../components/Exercising/ExcercisingStartButton';
import CurLocationButton from '../../components/Exercising/CurLocationButton';
import ExcerciseModeSelectModal from '../../components/Exercising/ExcerciseModeSelectModal';

export default function ReadyPage() {
  const isGranted = requireLocationPermission();

  return (
    <Container>
      <LinearGradient
        colors={['white', 'rgba(255, 255, 255, 0.8)', 'rgba(255, 255, 255, 0)']}
        locations={[0, 0.3, 1]}
        style={{height: SCREEN_HEIGHT / 2}}
      />
      <MapView />

      <BottomView>
        <ExcercisingStartButton />
      </BottomView>
      <CurLocationButton positionProps={{right: 20, bottom: 20}} />

      <ExcerciseModeSelectModal />
    </Container>
  );
}

const Container = styled.View`
  flex: 1;
`;

const BottomView = styled.View`
  flex: 1;
  justify-content: flex-end;
  align-items: center;
`;
=======
import {StatusBar} from 'react-native';
import styled from 'styled-components/native';

import {requireLocationPermission} from '../../utils/Permissions';
import LinearGradient from 'react-native-linear-gradient';
import {SCREEN_HEIGHT} from '../../constants/Constants';

import MapView from '../../components/Exercising/MapView';
import {ExcercisingStartButton} from '../../components/Exercising/ExcercisingStartButton';
import CurLocationButton from '../../components/Exercising/CurLocationButton';
import ExcerciseModeSelectModal from '../../components/Exercising/ExcerciseModeSelectModal';

export default function ReadyPage() {
  const isGranted = requireLocationPermission();

  return (
    <>
      <StatusBar backgroundColor={'white'} barStyle={'dark-content'} />
      <Container>
        <LinearGradient
          colors={[
            'white',
            'rgba(255, 255, 255, 0.8)',
            'rgba(255, 255, 255, 0)',
          ]}
          locations={[0, 0.3, 1]}
          style={{height: SCREEN_HEIGHT / 2}}
        />
        <MapView />

        <BottomView>
          <ExcercisingStartButton />
        </BottomView>
        <CurLocationButton positionProps={{right: 20, bottom: 20}} />

        <ExcerciseModeSelectModal />
      </Container>
    </>
  );
}

const Container = styled.View`
  flex: 1;
`;

const BottomView = styled.View`
  flex: 1;
  justify-content: flex-end;
  align-items: center;
`;
>>>>>>> 07b0382 (feat: 서버개발)
