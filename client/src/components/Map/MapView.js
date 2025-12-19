import {useEffect, useState} from 'react';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import Mapbox, {Camera, UserLocation} from '@rnmapbox/maps';
import styled from 'styled-components/native';

import {
  EXERCISE_MODE,
  SCREEN_HEIGHT,
  SCREEN_WIDTH,
} from '../../constants/constants';
import {
  bboxFormatter,
  lineStringFormatter,
} from '../../utils/courseTextFomatter';
import {getCourses} from '../../api/databaseApiController';
import {useMapContext} from '../../contexts/MapContext';
import {useMapStateStore} from '@src/store/useMapStateStore';
import {useUserLocationStore} from '@src/store/useUserLocation';
import {useFetchLocationOnce} from '@src/hooks/useFetchLocation';

Mapbox.setAccessToken(
  'pk.eyJ1IjoiYWRlbmhpa2VyeiIsImEiOiJjbHk2d3JwajMwYTF3MmxwdTl5Mmw5OHloIn0.HvugEZDY5j1Qag2l3dxf5g',
);

const COLORS = [
  '#7550BA', // purple
  '#3BAA57', // green
  '#45B3E0', // blue
  '#D7263D', // red
  '#FFD700', // yellow
  '#3C3C3B', // gray
  '#FC4C02', // orange
];

// TODO: 아직 맵이 불러와지지 않았을 때 모드 변경 시 에러?

export default function MapView() {
  const insets = useSafeAreaInsets();
  const {cameraRef, carouselRef} = useMapContext();
  const courses = useMapStateStore(state => state.courses);
  const userLocation = useUserLocationStore(state => state.userLocation);
  const setUserLocation = useUserLocationStore(state => state.setUserLocation);
  const setCourses = useMapStateStore(state => state.setCourses);
  const [lineFeatures, setLineFeatures] = useState({});
  const [selectedLineId, setSelectedLineId] = useState(null);
  const [bounds, setBounds] = useState({});

  useFetchLocationOnce();

  /**
   * courses가 변경되었을 때
   * 1. courses를 기반으로 bounds를 계산
   * 2. bounds로 카메라 이동
   * 3. LineString을 생성
   */
  useEffect(() => {
    let east = 0,
      west = 0,
      south = 0,
      north = 0;
    let lineFeatures = [];

    courses.forEach((course, index) => {
      const coordinates = lineStringFormatter(course.route);
      const bbox = bboxFormatter(course.bbox);

      if (east === 0 || bbox[2][0] > east) east = bbox[2][0];
      if (west === 0 || bbox[0][0] < west) west = bbox[0][0];
      if (south === 0 || bbox[0][1] < south) south = bbox[0][1];
      if (north === 0 || bbox[2][1] > north) north = bbox[2][1];

      lineFeatures.push({
        type: 'Feature',
        geometry: {
          type: 'LineString',
          coordinates: coordinates,
        },
        properties: {
          id: course.id,
          index: index,
          bbox: {
            sw: bbox[0],
            ne: bbox[2],
          },
          color: COLORS[index % COLORS.length],
        },
      });
    });

    // bounds 설정
    // cameraRef.current?.setCamera({
    //   bounds: {
    //     sw: [west, south],
    //     ne: [east, north],
    //   },
    //   animationDuration: 100,
    // });
    setBounds({
      sw: [west, south],
      ne: [east, north],
    });

    // LineString 생성
    setLineFeatures({
      type: 'FeatureCollection',
      features: lineFeatures,
    });
  }, [courses]);

  /**
   * MapView가 렌더링되었을 때
   * 1. 모든 코스 데이터를 가져옴
   * 2. courses를 설정
   */
  const onLayout = () => {
    getCourses(EXERCISE_MODE.ALL)
      .then(res => {
        const response_data = res.data;
        if (response_data.success) {
          setCourses(response_data.data);
        } else {
          console.log(`[${response_data.errorCode}] ${response_data.message}`);
        }
      })
      .catch(err => console.log(err));
  };

  /**
   * MapView를 클릭했을 때
   * 1. selectedLineId가 있으면 selectedLineId를 null로 설정하고 bounds로 카메라 이동
   * 2. selectedLineId가 없으면 아무것도 하지 않음
   */
  const handleMapPress = e => {
    if (selectedLineId) {
      setSelectedLineId(null);
      // cameraRef.current?.setCamera({
      //   bounds: bounds,
      //   animationDuration: 1000,
      // });
    }
  };

  /**
   * LineString을 클릭했을 때
   * 1. selectedLineId를 item.id로 설정
   * 2. carouselRef를 item.id로 이동
   * 3. item.bbox로 카메라 이동
   */
  const handleLinePress = e => {
    const item = e.features[0].properties;

    setSelectedLineId(item.id);
    carouselRef.current?.scrollTo({index: item.index, animated: true});
    cameraRef.current?.setCamera({
      bounds: item.bbox,
      animationDuration: 1000,
    });
  };

  return (
    <Container style={{height: SCREEN_HEIGHT * 0.8, width: SCREEN_WIDTH}}>
      {userLocation.length > 0 && (
        <Mapbox.MapView
          style={{flex: 1}}
          styleURL="mapbox://styles/adenhikerz/cly772gm800ho01r14nybaii8/draft"
          onLayout={onLayout}
          onPress={handleMapPress}
          compassEnabled={true}
          compassFadeWhenNorth={true}
          compassViewMargins={{x: 10, y: insets.top + 10}}
          scaleBarEnabled={false}
          logoEnabled={false}>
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
              setUserLocation([
                location.coords.longitude,
                location.coords.latitude,
              ]);
            }}
          />
          {courses.length > 0 && (
            <Mapbox.ShapeSource
              id="courses"
              shape={lineFeatures}
              onPress={handleLinePress}>
              <Mapbox.LineLayer
                id="courses-line-stroke"
                style={{
                  lineCap: 'round',
                  lineWidth: 10,
                  lineColor: 'white',
                  lineOpacity: [
                    'match',
                    ['get', 'id'],
                    selectedLineId ?? '',
                    1, // 선택된 라인의 투명도
                    0.5, // 그 외 라인의 투명도
                  ],
                }}
              />
              <Mapbox.LineLayer
                id="courses-line"
                style={{
                  lineCap: 'round',
                  lineWidth: 6,
                  lineColor: ['get', 'color'],
                  lineOpacity: [
                    'match',
                    ['get', 'id'],
                    selectedLineId ?? '',
                    1, // 선택된 라인의 투명도
                    0.5, // 그 외 라인의 투명도
                  ],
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
