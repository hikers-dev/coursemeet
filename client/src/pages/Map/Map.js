import styled from 'styled-components/native';

import {MapProvider} from '../../contexts/MapContext';

import MapView from '../../components/Map/MapView';
import SearchBar from '../../components/Map/SearchBar';
import DimensionToggleButton from '../../components/Map/DimensionToggleButton';
import CurLocationButton from '../../components/Map/CurLocationButton';
import CourseInfoSlider from '../../components/Map/CourseInfoSlider';
import CoursesBottomSheet from '../../components/Map/CoursesBottomSheet';
import ModSelectModal from '../../components/Map/ModSelectModal';

export default function Map() {
  return (
    <MapProvider>
      <Container>
        <MapView />

        <SearchBar />

        {/* MapUI */}
        {/* <DimensionToggleButton /> */}
        {/* <CurLocationButton /> */}
        {/* <CourseInfoSlider /> */}

        {/* BottomUI */}
        {/* <CoursesBottomSheet /> */}
        {/* <ModSelectModal /> */}
      </Container>
    </MapProvider>
  );
}

const Container = styled.View`
  flex: 1;
`;
