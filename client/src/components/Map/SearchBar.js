<<<<<<< HEAD
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import styled from 'styled-components/native';

import {useMapContext} from '../../contexts/MapContext';
import {getMode} from '../ReusableComponents';
import GlobalColor from '../../GlobalColor';
import {Text4Regular} from '../FontText';
import Icons from '../../assets/svg';

// TODO: ALL 아이콘 높이가 달라서 형태가 바뀌는거 수정

export default function SearchBar() {
  const insets = useSafeAreaInsets();
  const {modeSelectRef, modeIdx} = useMapContext();

  return (
    <Container style={{marginTop: insets.top + 10}}>
      <Mode
        onPress={() => {
          modeSelectRef.current?.present();
        }}>
        {getMode(modeIdx, true).icon}
        {Icons.ArrowIcon({rotate: 0, color: GlobalColor.Orange[3]})}
      </Mode>
      {/* <Input
        onPress={() => {}}>
        <InnerText>장소 검색하기</InnerText>
      </Input> */}
    </Container>
  );
}

const Container = styled.View`
  /* 임시 포지션 */
  position: absolute;

  flex-direction: row;
  align-items: center;
  padding: 5px 16px;
  margin: 0 25px;

  border-radius: 24px;
  border-width: 1.5px;
  border-color: ${GlobalColor.Orange[3]};
  background-color: ${GlobalColor.white};
`;

const Mode = styled.Pressable`
  flex-direction: row;
  justify-content: center;
  align-items: center;
  padding-right: 4px;

  /* 임시 주석
  border-right-width: 2px;
  border-right-color: ${GlobalColor.GrayScale[20]};
  */
`;

const Input = styled.Pressable`
  flex: 1;
  padding-left: 12px;
`;
const InnerText = styled(Text4Regular)`
  font-size: 16px;
  color: ${GlobalColor.GrayScale[60]};
`;
=======
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import styled from 'styled-components/native';

import {useMapContext} from '../../contexts/MapContext';
import {getMode} from '../ReusableComponents';
import GlobalColor from '../../GlobalColor';
import {Text4Regular} from '../FontText';
import Icons from '../../assets/svg';

// TODO: ALL 아이콘 높이가 달라서 형태가 바뀌는거 수정

export default function SearchBar() {
  const insets = useSafeAreaInsets();
  const {modeSelectRef, modeIdx} = useMapContext();

  return (
    <Container style={{marginTop: insets.top + 10}}>
      <Mode
        onPress={() => {
          modeSelectRef.current?.present();
        }}>
        {getMode(modeIdx, true).icon}
        {Icons.ArrowIcon({rotate: 0})}
      </Mode>
      {/* <Input
        onPress={() => {}}>
        <InnerText>장소 검색하기</InnerText>
      </Input> */}
    </Container>
  );
}

const Container = styled.View`
  /* 임시 포지션 */
  position: absolute;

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

  /* 임시 주석
  border-right-width: 2px;
  border-right-color: ${GlobalColor.GrayScale[20]};
  */
`;

const Input = styled.Pressable`
  flex: 1;
  padding-left: 12px;
`;
const InnerText = styled(Text4Regular)`
  font-size: 16px;
  color: ${GlobalColor.GrayScale[60]};
`;
>>>>>>> 07b0382 (feat: 서버개발)
