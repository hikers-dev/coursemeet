import styled from 'styled-components/native';
import {Text7Bold} from './FontText';
import {Pressable} from 'react-native';
import Icons from '../assets/svg';
import GlobalColor from '../GlobalColor';
import {useNavigation} from '@react-navigation/native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

export default function Title({title}) {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  return (
    <TitleContainer style={{marginTop: insets.top}}>
      <Pressable onPress={() => navigation.goBack()}>
        <Icons.ArrowIcon size={20} color={'black'} rotate={90} />
      </Pressable>
      <TitleText>{title}</TitleText>
    </TitleContainer>
  );
}
// #f2f4f6;
const TitleContainer = styled.View`
  padding: 12px;
  padding-top: 20px;
  gap: 8px;
  border-bottom-color: #f2f4f6;
  border-bottom-width: 1px;
  flex-direction: row;
  align-items: center;
`;

const TitleText = styled.Text`
  font-size: 20px;
  color: #011327;
  font-weight: bold;
  line-height: 28px;
`;
