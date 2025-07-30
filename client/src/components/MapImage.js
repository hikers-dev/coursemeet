import styled from 'styled-components/native';
import Mapbox, {Camera} from '@rnmapbox/maps';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useRef} from 'react';

Mapbox.setAccessToken(
  'pk.eyJ1IjoiYWRlbmhpa2VyeiIsImEiOiJjbHk2d3JwajMwYTF3MmxwdTl5Mmw5OHloIn0.HvugEZDY5j1Qag2l3dxf5g',
);

export default function MapImage({
  geometry,
  scrollEnabled = true,
  showEndpoints = true,
}) {
  const insets = useSafeAreaInsets();
  const mapRef = useRef(null);

  // geometry 방어코드
  if (
    !geometry ||
    geometry.type !== 'LineString' ||
    !Array.isArray(geometry.coordinates) ||
    geometry.coordinates.length < 2
  ) {
    return null;
  }

  const getBoundsFromCoordinates = coordinates => {
    const lats = coordinates.map(coord => coord[1]);
    const lngs = coordinates.map(coord => coord[0]);
    return {
      ne: [Math.max(...lngs), Math.max(...lats)],
      sw: [Math.min(...lngs), Math.min(...lats)],
    };
  };

  const bounds = getBoundsFromCoordinates(geometry.coordinates);

  const routeJSON = {
    type: 'Feature',
    geometry,
  };

  const endPointsGeoJSON = {
    type: 'FeatureCollection',
    features: [
      {
        type: 'Feature',
        geometry: {
          type: 'Point',
          coordinates: geometry.coordinates[0], // 시작점
        },
        properties: {
          label: 'start',
        },
      },
      {
        type: 'Feature',
        geometry: {
          type: 'Point',
          coordinates: geometry.coordinates[geometry.coordinates.length - 1], // 끝점
        },
        properties: {
          label: 'end',
        },
      },
    ],
  };

  return (
    <Container>
      {geometry && (
        <Mapbox.MapView
          key={`map-${geometry.coordinates[0].join('-')}`}
          style={{flex: 1}}
          styleURL="mapbox://styles/adenhikerz/cly772gm800ho01r14nybaii8/draft"
          compassEnabled={false}
          compassFadeWhenNorth
          compassViewMargins={{x: 10, y: insets.top + 10}}
          compassViewPosition={2}
          logoEnabled={false}
          scaleBarEnabled={false}
          scrollEnabled={scrollEnabled}
          zoomEnabled={scrollEnabled}
          rotateEnabled={scrollEnabled}
          pitchEnabled={scrollEnabled}>
          <Camera
            ref={mapRef}
            defaultSettings={{
              bounds: {
                ne: bounds.ne,
                sw: bounds.sw,
              },
              padding: {
                paddingTop: 60,
                paddingRight: 20,
                paddingLeft: 20,
                paddingBottom: 60,
              },
            }}
          />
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
          {showEndpoints && (
            <Mapbox.ShapeSource id="labelSource" shape={endPointsGeoJSON}>
              <Mapbox.CircleLayer
                id="circleLayer"
                style={{
                  circleRadius: 4,
                  circleColor: '#FC6E02',
                }}
              />
              <Mapbox.SymbolLayer
                id="labelLayer"
                style={{
                  textField: ['get', 'label'],
                  textSize: 14,
                  textColor: '#ffffff',
                  textHaloColor: '#FC6E02',
                  textHaloWidth: 1.5,
                  textAnchor: 'center',
                  textOffset: [0, 0],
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
  flex: 1;
`;
