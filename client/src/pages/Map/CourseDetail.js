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
