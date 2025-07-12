import {StatusBar} from 'react-native';
import styled from 'styled-components/native';

import {requireLocationPermission} from '../../utils/Permissions';
import {MapProvider} from '../../contexts/MapContext';

import MapView from '../../components/Map/MapView';
import SearchBar from '../../components/Map/SearchBar';
import DimensionToggleButton from '../../components/Map/DimensionToggleButton';
import CurLocationButton from '../../components/Map/CurLocationButton';
import CourseInfoSlider from '../../components/Map/CourseInfoSlider';
import CoursesBottomSheet from '../../components/Map/CoursesBottomSheet';
import ModSelectModal from '../../components/Map/MapModeSelectModal';

export default function Map() {
  const isGranted = requireLocationPermission();

  return (
    <>
      <StatusBar backgroundColor={'transparent'} barStyle={'dark-content'} />
      <MapProvider>
        <Container>
          <MapView />

          <SearchBar />

          <BottomView>
            {/* MapUI */}
            <DimensionToggleButton />
            <CurLocationButton />
            <CourseInfoSlider />
          </BottomView>

          {/* BottomUI */}
          <CoursesBottomSheet />
          <ModSelectModal />
        </Container>
      </MapProvider>
    </>
  );
}

const Container = styled.View`
  flex: 1;
`;

const BottomView = styled.View`
  flex: 1;
  justify-content: flex-end;
`;
