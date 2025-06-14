import Mapbox, {Camera, UserLocation} from '@rnmapbox/maps';
import styled from 'styled-components/native';

import {WINDOW_HEIGHT, WINDOW_WIDTH} from '../../constants/Constants';
import {useMapContext} from '../../contexts/MapContext';

Mapbox.setAccessToken(
  'pk.eyJ1IjoiYWRlbmhpa2VyeiIsImEiOiJjbHk2d3JwajMwYTF3MmxwdTl5Mmw5OHloIn0.HvugEZDY5j1Qag2l3dxf5g',
);

export default function MapInHome() {
  const {cameraRef, setUserLocation} = useMapContext();

  return (
    <Container style={{height: WINDOW_HEIGHT * 0.8, width: WINDOW_WIDTH}}>
      <Mapbox.MapView
        style={{flex: 1}}
        styleURL="mapbox://styles/adenhikerz/cly772gm800ho01r14nybaii8/draft">
        <Camera
          ref={cameraRef}
          defaultSettings={{
            centerCoordinate: [127, 37.4],
            zoomLevel: 9,
            pitch: 0,
            heading: 0,
          }}
        />
        <UserLocation
          visible={true}
          onUpdate={location => {
            setUserLocation([
              location.coords.longitude,
              location.coords.latitude,
            ]);
          }}
        />
      </Mapbox.MapView>
    </Container>
  );
}

const Container = styled.View`
  position: absolute;
  z-index: -1;
`;
