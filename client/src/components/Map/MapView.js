import {Dimensions} from 'react-native';
import Mapbox, {Camera, UserLocation} from '@rnmapbox/maps';
import styled from 'styled-components/native';

Mapbox.setAccessToken(
  'pk.eyJ1IjoiYWRlbmhpa2VyeiIsImEiOiJjbHk2d3JwajMwYTF3MmxwdTl5Mmw5OHloIn0.HvugEZDY5j1Qag2l3dxf5g',
);

export default function MapInHome({
  height = Dimensions.get('window').height,
  width = Dimensions.get('window').width,
}) {
  return (
    <Container style={{height: height, width: width}}>
      <Mapbox.MapView
        style={{flex: 1}}
        styleURL="mapbox://styles/adenhikerz/cly772gm800ho01r14nybaii8/draft">
        <Camera
          defaultSettings={{
            centerCoordinate: [127, 37.4],
            zoomLevel: 9,
            pitch: 0,
            heading: 0,
          }}
        />
        <UserLocation visible={true} />
      </Mapbox.MapView>
    </Container>
  );
}

const Container = styled.View`
  position: absolute;
  z-index: -1;
`;