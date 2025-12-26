import {useState, useEffect} from 'react';
import styled from 'styled-components/native';

import {lineStringFormatter} from '@src/utils/courseTextFomatter';
import {MapImage, Title} from '@src/components/GlobalComponents';
import {getCourseById} from '../../api/databaseApiController';

import CourseInfo from '../../components/Course/CourseInfo';

// TODO: 세부적인 디자인 수정필요 ?

export default function CourseDetail({route}) {
  const {courseId} = route.params;
  const [course, setCourse] = useState(null);
  const [geoJsonRoute, setGeoJsonRoute] = useState(null);

  useEffect(() => {
    const fetch = async () => {
      try {
        const response = await getCourseById(courseId);
        setCourse(response.data.data);
        setGeoJsonRoute({
          type: 'LineString',
          coordinates: lineStringFormatter(response.data.data.route),
        });
      } catch (error) {
        console.error('CourseDetail error:', error);
      }
    };
    fetch();
  }, [courseId]);
  useEffect(() => {
    if (course) {
      console.log('Course detail:', course.route);
    }
  }, [course]);

  return (
    <Container>
      <Title title="코스 상세보기" />
      <StyledScrollView>
        <MapImageContainer>
          {course && course.route ? (
            <MapImage
              geometry={geoJsonRoute}
              scrollEnabled={false}
              showEndpoints={false}
            />
          ) : (
            <PlaceholderText>Loading map...</PlaceholderText>
          )}
        </MapImageContainer>
        <CourseInfo item={course} />
      </StyledScrollView>
    </Container>
  );
}
const Container = styled.View`
  background-color: #ffffff;
  flex: 1;
`;
const StyledScrollView = styled.ScrollView.attrs({
  contentContainerStyle: {padding: 10},
})`
  /* padding: 10px; */
`;
const MapImageContainer = styled.View`
  height: 300px;
  width: 100%;
`;
const PlaceholderText = styled.Text`
  text-align: center;
  color: #999999;
  font-size: 16px;
  margin-top: 20px;
`;
