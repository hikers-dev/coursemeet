import styled from 'styled-components/native';
import {Text4Regular, Text5Medium, Text7Bold} from '../FontText';
import {getModeBadge} from '../ReusableComponents';

export default function CourseInfo({item}) {
  return (
    <Container>
      <CourseHeader>
        <CourseTitle>{item?.name}</CourseTitle>
        <CourseHeaderInfo>
          마지막 업데이트 : {formatDate(item?.createdAt)}
        </CourseHeaderInfo>
      </CourseHeader>

      <CourseBody>
        {/* <SectionTitle> 코스 위치 </SectionTitle> */}
        <SectionTitle> 코스 정보 </SectionTitle>
        <InfoRow>
          <InfoItem>
            <Label>운동 분류</Label>
            <TypeIcon> {getModeBadge(item?.type, 30, 35)}</TypeIcon>
          </InfoItem>

          <InfoItem>
            <Label>거리</Label>
            <ValueText>{item?.distance}m</ValueText>
          </InfoItem>

          <InfoItem>
            <Label>누적 고도</Label>
            <ValueText>{item?.altitude}m</ValueText>
          </InfoItem>
        </InfoRow>

        <SectionTitle> 설명 </SectionTitle>
        <DescriptionText>{item?.description}</DescriptionText>
      </CourseBody>
    </Container>
  );
}
const Container = styled.View`
  padding: 10px;
`;
const CourseHeader = styled.View`
  padding: 10px;
  border-bottom-width: 1px;
  border-bottom-color: #dbe0e5;
`;
const CourseTitle = styled(Text7Bold)`
  font-size: 20px;
`;
const CourseHeaderInfo = styled(Text4Regular)`
  font-size: 12px;
  font-color: #858585;
  text-align: right;
`;

const CourseBody = styled.View``;
const SectionTitle = styled(Text7Bold)`
  padding: 25px 0px 15px 0px;
  font-size: 16px;
`;
const InfoRow = styled.View`
  flex-direction: row;
  gap: 40px;
  padding-left: 5px;
`;

const InfoItem = styled.View``;

const Label = styled(Text5Medium)`
  font-size: 14px;
  font-color: #373f57;
  padding-bottom: 15px;
`;

const ValueText = styled(Text7Bold)`
  font-size: 24px;
  font-color: #373f57;
`;
//badge의 반환값이 string 인듯
const TypeIcon = styled.Text``;
const DescriptionText = styled(Text5Medium)`
  font-size: 15px;
  font-color: #373f57;
  padding-left: 5px;
  padding-right: 10px;
  line-height: 20;
`;
// db의 timestamp로 생성시 iso형식 문자열 반환하기에 형식 변환 함수 필요
function formatDate(isoString) {
  const date = new Date(isoString);
  return date.toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
