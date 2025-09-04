<<<<<<< HEAD
import {useState, useEffect} from 'react';
import styled from 'styled-components/native';

import {getCourseById} from '../../api/DatabaseApiController';

import CourseInfo from '../../components/Course/CourseInfo';
import {Title} from '../../components/ReusableComponents';
import MapImage from '../../components/MapImage';

// TODO: 세부적인 디자인 수정필요
function parseWKTLineString(wkt) {
  if (typeof wkt !== 'string') return null;

  const matches = wkt.match(/^LINESTRING\s*\((.*)\)$/);
  if (!matches) return null;

  const coords = matches[1]
    .split(',')
    .map(pair => pair.trim().split(' ').map(Number));

  return {
    type: 'LineString',
    coordinates: coords,
  };
}
export default function CourseDetail({route}) {
  const {courseId} = route.params;
  const [course, setCourse] = useState(null);

  useEffect(() => {
    getCourseById(courseId)
      .then(response => {
        setCourse(response.data);
      })
      .catch(error => {
        console.error('CourseDetail error:', error);
      });
  }, [courseId]);
  useEffect(() => {
    if (course) {
      console.log('Course detail:', course.route);
    }
  }, [course]);
  const geoJsonRoute = parseWKTLineString(course?.route);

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
const StyledScrollView = styled.ScrollView`
  padding: 10px;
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
=======
import {useState, useEffect} from 'react';
import styled from 'styled-components/native';

import {getCourseById} from '../../api/DatabaseApiController';

import CourseInfo from '../../components/Course/CourseInfo';
import {Title} from '../../components/ReusableComponents';

// TODO: 세부적인 디자인 수정필요

export default function CourseDetail({route}) {
  const {courseId} = route.params;
  const [course, setCourse] = useState(null);

  useEffect(() => {
    getCourseById(courseId)
      .then(response => {
        setCourse(response.data);
      })
      .catch(error => {
        console.error('CourseDetail error:', error);
      });
  }, [courseId]);

  return (
    <Container>
      <Title title="코스 상세보기" />
      <StyledScrollView>
        <CourseInfo item={course} />
      </StyledScrollView>
    </Container>
  );
}
const Container = styled.View`
  background-color: #ffffff;
  flex: 1;
`;
const StyledScrollView = styled.ScrollView`
  padding: 10px;
`;
>>>>>>> 07b0382 (feat: 서버개발)
