import styled from 'styled-components/native';
import {Text5Medium} from '../GlobalComponents/FontText';
import GlobalColor from '../../GlobalColor';

export default function Histories() {
  return (
    <Container>
      <SectionTitle>기록</SectionTitle>
    </Container>
  );
}

const Container = styled.View`
  background-color: white;
  padding: 20px;
`;

const SectionTitle = styled(Text5Medium)`
  color: ${GlobalColor.GrayScale[80]};
  font-size: 14px;
`;
