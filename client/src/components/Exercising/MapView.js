<<<<<<< HEAD
import styled from 'styled-components/native';
import Mapbox, {Camera, UserLocation} from '@rnmapbox/maps';

import {WINDOW_HEIGHT, WINDOW_WIDTH} from '../../constants/Constants';
import {useExercisingContext} from '../../contexts/ExercisingContext';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useEffect} from 'react';
import {ToGeoJSON} from '../../utils/ToGeoJSON';

Mapbox.setAccessToken(
  'pk.eyJ1IjoiYWRlbmhpa2VyeiIsImEiOiJjbHk2d3JwajMwYTF3MmxwdTl5Mmw5OHloIn0.HvugEZDY5j1Qag2l3dxf5g',
);

export default function MapView({scrollEnabled = true}) {
  const {cameraRef, userLocation, setUserLocation, routes} =
    useExercisingContext();
  const insets = useSafeAreaInsets();
  const routeJSON = ToGeoJSON(routes);
  return (
    <Container
      style={{
        height: WINDOW_HEIGHT + insets.top + insets.bottom,
        width: WINDOW_WIDTH + insets.left + insets.right,
      }}>
      {userLocation.length > 0 && (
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
=======
import styled from 'styled-components/native';
import Mapbox, {Camera, UserLocation} from '@rnmapbox/maps';

import {WINDOW_HEIGHT, WINDOW_WIDTH} from '../../constants/Constants';
import {useExercisingContext} from '../../contexts/ExercisingContext';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

Mapbox.setAccessToken(
  'pk.eyJ1IjoiYWRlbmhpa2VyeiIsImEiOiJjbHk2d3JwajMwYTF3MmxwdTl5Mmw5OHloIn0.HvugEZDY5j1Qag2l3dxf5g',
);

export default function MapView({scrollEnabled = true}) {
  const {cameraRef, userLocation, setUserLocation} = useExercisingContext();
  const insets = useSafeAreaInsets();

  return (
    <Container
      style={{
        height: WINDOW_HEIGHT + insets.top + insets.bottom,
        width: WINDOW_WIDTH + insets.left + insets.right,
      }}>
      {userLocation.length > 0 && (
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
        </Mapbox.MapView>
      )}
    </Container>
  );
}

const Container = styled.View`
  position: absolute;
  z-index: -1;
`;
>>>>>>> 07b0382 (feat: 서버개발)
