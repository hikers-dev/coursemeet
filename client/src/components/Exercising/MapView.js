import styled from 'styled-components/native';
import Mapbox, {Camera, UserLocation} from '@rnmapbox/maps';

import {WINDOW_HEIGHT, WINDOW_WIDTH} from '../../constants/Constants';
import {useExercisingContext} from '../../contexts/ExercisingContext';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {ToGeoJSON} from '../../utils/ToGeoJSON';
import {useUserLocationStore} from '@src/store/useUserLocation';
import {useFetchLocationOnce} from '@src/hooks/useFetchLocation';

Mapbox.setAccessToken(
  'pk.eyJ1IjoiYWRlbmhpa2VyeiIsImEiOiJjbHk2d3JwajMwYTF3MmxwdTl5Mmw5OHloIn0.HvugEZDY5j1Qag2l3dxf5g',
);

export default function MapView({scrollEnabled = true}) {
  const {cameraRef, routes} = useExercisingContext();
  const userLocation = useUserLocationStore(state => state.userLocation);
  const setUserLocation = useUserLocationStore(state => state.setUserLocation);
  const insets = useSafeAreaInsets();
  const routeJSON = ToGeoJSON(routes);

  useFetchLocationOnce();

  return (
    <Container
      style={{
        height: WINDOW_HEIGHT + insets.top + insets.bottom,
        width: WINDOW_WIDTH + insets.left + insets.right,
      }}>
      {Array.isArray(userLocation) && userLocation.length === 2 && (
        <Mapbox.MapView
          style={{flex: 1}}
          styleURL="mapbox://styles/adenhikerz/cly772gm800ho01r14nybaii8/draft"
          compassEnabled={true}
          compassFadeWhenNorth={true}
          compassViewMargins={{x: 10, y: insets.top + 10}}
          compassViewPosition={2}
          logoEnabled={false}
          scaleBarEnabled={false}
          scrollEnabled={scrollEnabled}
          zoomEnabled={scrollEnabled}
          rotateEnabled={scrollEnabled}
          pitchEnabled={scrollEnabled}>
          <Camera
            ref={cameraRef}
            defaultSettings={{
              centerCoordinate: userLocation,
              zoomLevel: 15,
              pitch: 0,
              heading: 0,
              padding: {
                paddingTop: 50,
                paddingRight: 20,
                paddingBottom: 200,
                paddingLeft: 20,
              },
            }}
          />
          <UserLocation
            visible={true}
            onUpdate={location => {
              const {longitude, latitude} = location.coords;
              setUserLocation([longitude, latitude]);
              // cameraRef.current?.setCamera({
              //   centerCoordinate: [longitude, latitude],
              // });
            }}
          />
          {routes.length > 2 && (
            <Mapbox.ShapeSource id="routeSource" shape={routeJSON}>
              <Mapbox.LineLayer
                id="routeFill"
                style={{
                  lineColor: '#FC6E02',
                  lineWidth: 8,
                  lineOpacity: 0.8,
                }}
              />
            </Mapbox.ShapeSource>
          )}
        </Mapbox.MapView>
      )}
    </Container>
  );
}

const Container = styled.View`
  position: absolute;
  z-index: -1;
`;
