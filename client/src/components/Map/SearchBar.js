import {useSafeAreaInsets} from 'react-native-safe-area-context';
import styled from 'styled-components/native';

import GlobalColor from '../../GlobalColor';
import Icons from '../../assets/svg';
import {Text4Regular, Text6SemiBold} from '../FontText';
import {useMapContext} from '../../contexts/MapContext';

// TODO: ALL 아이콘 높이가 달라서 형태가 바뀌는거 수정

export default function SearchBar() {
  const insets = useSafeAreaInsets();
  const {modeSelectRef, getMode, modeIdx} = useMapContext();

  return (
    <Container style={{marginTop: insets.top}}>
      <Mode
        onPress={() => {
          modeSelectRef.current?.present();
        }}>
        {getMode(modeIdx, true).icon}
        {Icons.ArrowIcon({rotate: 0})}
      </Mode>
      <Input onPress={() => {}}>
        <InnerText>장소 검색하기</InnerText>
      </Input>
    </Container>
  );
}

const Container = styled.View`
  flex-direction: row;
  align-items: center;
  padding: 5px 16px;
  margin: 0 25px;

  border-radius: 24px;
  border-width: 1.5px;
  border-color: ${GlobalColor.Main.main};
  background-color: ${GlobalColor.white};
`;

const Mode = styled.Pressable`
  flex-direction: row;
  justify-content: center;
  align-items: center;
  padding-right: 4px;

  border-right-width: 2px;
  border-right-color: ${GlobalColor.GrayScale[20]};
`;

const Input = styled.Pressable`
  padding-left: 12px;
  align-items: center;
`;
const InnerText = styled(Text4Regular)`
  font-size: 16px;
  color: ${GlobalColor.GrayScale[60]};
`;

const ALLText = styled(Text6SemiBold)`
  font-size: 18px;
  color: ${GlobalColor.Main[70]};
`;
