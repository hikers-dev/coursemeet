<<<<<<< HEAD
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
=======
import {View, Text} from 'react-native';

export default function Home() {
  return (
    <View>
      <Text>Home</Text>
    </View>
  );
}
>>>>>>> 07b0382 (feat: 서버개발)
