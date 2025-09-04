import {Pressable, ScrollView} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useNavigation} from '@react-navigation/native';
import styled from 'styled-components/native';

import {Text7Bold} from '../../../components/FontText';
import GlobalColor from '../../../GlobalColor';
import Icons from '../../../assets/svg';

export default function Template({title, content}) {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  return (
    <Container style={{paddingTop: insets.top}}>
      <Header>
        <Pressable onPress={() => navigation.goBack()}>
          <Icons.ArrowIcon size={24} color={'black'} rotate={90} />
        </Pressable>
        <HeaderText>{title}</HeaderText>
      </Header>

      <ScrollView
        contentContainerStyle={{
          paddingVertical: 32,
          paddingHorizontal: 46,
        }}>
        {content}
      </ScrollView>
    </Container>
  );
}

const Container = styled.View`
  flex: 1;
  background-color: white;
`;

const Header = styled.View`
  padding: 12px 10px;
  flex-direction: row;
  align-items: center;
  gap: 8px;

  border-bottom-width: 1px;
  border-bottom-color: ${GlobalColor.GrayScale[20]};
`;
const HeaderText = styled(Text7Bold)`
  font-size: 20px;
  color: ${GlobalColor.GrayScale[130]};
`;
