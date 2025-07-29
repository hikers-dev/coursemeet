import styled from 'styled-components/native';

import HomeTitle from '../../components/Home/HomeTitle';
import HomeContent from '../../components/Home/HomeContent';

export default function Home() {
  return (
    <Container>
      <HomeTitle />
      <HomeContent />
    </Container>
  );
}

const Container = styled.View`
  flex: 1;
  background-color: white;
`;
