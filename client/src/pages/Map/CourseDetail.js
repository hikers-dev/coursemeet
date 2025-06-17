import Title from '../../components/Title';
import styled from 'styled-components/native';
import CourseInfo from '../../components/Course/CourseInfo';
import {useEffect} from 'react';
import {getCourseById} from '../../api/DatabaseApiController';
import {useState} from 'react';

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
        {/* <CourseInfo item={item} /> */}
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

// 임시 데이터
const item = {
  id: 0,
  name: '카메라 필수!! 관악산 벚꽃길 코스 🌸🌸🌸🌸 ',
  type: 'hiking',
  distance: 10,
  altitude: 5,
  description:
    '등산길은 평탄한 편 입니다. 초보자들도 어려움 없이 등산이 가능할거라고 생각합니다. 제가 갔을때에는 정상석에 줄이 없어서 인증촬영도 어렵지 않게 했습니다. 재등반 예정입니다.',
  level: '쉬움',
  createdAt: '2025-05-23T09:08:13.908Z',
  route: 'string',
  bbox: 'string',
};
