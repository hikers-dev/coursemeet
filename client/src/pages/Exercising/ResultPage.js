import {Pressable, ScrollView, View, BackHandler} from 'react-native';
import styled from 'styled-components/native';
import {useEffect, useLayoutEffect, useCallback} from 'react';
import {useNavigation, useFocusEffect} from '@react-navigation/native';

import {Text4Regular, Text5Medium, Text7Bold} from '../../components/FontText';
import {ModeSelectModal, Title} from '../../components/ReusableComponents';
import {useExercisingContext} from '../../contexts/ExercisingContext';
import GlobalColor from '../../GlobalColor';
import Icons from '../../../assets/svg';
import {BOTTOM_TAB_HEIGHT} from '../../constants/Constants';
import {ToArray} from '@src/utils/ToArray';
import {useExerciseModeIdx} from '@src/store/useExerciseModeIdxStore';
import {useTimerStore} from '@src/store/useTimerStore';

import TitleInput from '../../components/Exercising/ResultPage/TitleInput';
import ContentInput from '../../components/Exercising/ResultPage/ContentInput';
import ValuesContainer from '../../components/Exercising/ResultPage/ValuesContainer';
import ButtonsContainer from '../../components/Exercising/ResultPage/ButtonsContainer';
import MapImage from '../../components/MapImage';

// TODO: 뒤로가기 핸들링

export default function ResultPage() {
  const navigation = useNavigation();
  const navigationParent = navigation.getParent();
  const navigationPresent = () => {
    navigationParent?.setOptions({
      tabBarStyle: {display: 'flex', height: BOTTOM_TAB_HEIGHT},
    });
  };
  useLayoutEffect(() => {
    navigationParent?.setOptions({tabBarStyle: {display: 'none'}});
    return () => {
      navigationPresent();
    };
  }, []);
  useFocusEffect(
    useCallback(() => {
      const backAction = () => {
        return true;
      };

      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        backAction,
      );

      return () => {
        backHandler.remove();
      };
    }, []),
  );
  const {modeSelectRef, routes} = useExercisingContext();
  const setExerciseModeIdx = useExerciseModeIdx(s => s.setExerciseModeIdx);
  const startDate = useTimerStore(s => s.startDate);

  const realGeometry = ToArray(routes);
  const geometry = {
    type: 'LineString',
    coordinates: realGeometry,
  };
  const Item = ({
    title = '',
    style = {},
    infoText = null,
    customInfo = null,
    children,
  }) => {
    const ItemContainer = styled.View`
      gap: 12px;
    `;
    const TitleContainer = styled.View`
      flex-direction: row;
      align-items: center;
    `;
    const TitleText = styled(Text7Bold)`
      font-size: 14px;
      color: black;
    `;
    const InfoText = styled(Text4Regular)`
      font-size: 12px;
      color: ${GlobalColor.GrayScale[60]};
    `;

    return (
      <ItemContainer>
        <TitleContainer style={style}>
          <TitleText>{title}</TitleText>
          {infoText ? (
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Icons.InformationIcon
                size={12}
                color={GlobalColor.GrayScale[60]}
              />
              <InfoText>{infoText}</InfoText>
            </View>
          ) : customInfo ? (
            customInfo
          ) : null}
        </TitleContainer>
        {children}
      </ItemContainer>
    );
  };

  return (
    <Container>
      <Title title="기록하기" goBack={false} />
      <ScrollView
        contentContainerStyle={{
          paddingVertical: 10,
          paddingHorizontal: 20,
          gap: 20,
        }}
        keyboardShouldPersistTaps="handled">
        {/* 운동일시, 지도 */}
        <View style={{gap: 12}}>
          <ExerciseDateText>
            운동 일시:
            {startDate && `  ${new Date(startDate).toLocaleString()}`}
          </ExerciseDateText>
          {/* <MAP></MAP> */}
          <MapContainer>
            <MapImage
              geometry={geometry}
              scrollEnabled={false}
              showEndpoints={true}
            />
          </MapContainer>
        </View>

        {/* 제목 */}
        <Item
          title="제목"
          style={{justifyContent: 'space-between'}}
          infoText="코스에 포함된 랜드마크나 지명을 포함하면 좋아요.">
          <TitleInput />
        </Item>

        {/* 내용 */}
        <Item
          title="내용"
          style={{justifyContent: 'space-between'}}
          infoText="유용한 경험담은 다른 유저들의 코스 이용에 도움이 돼요.">
          <ContentInput />
        </Item>

        {/* 운동 분류 */}
        <Item
          title="운동 분류"
          style={{gap: 12}}
          customInfo={
            <Pressable onPress={() => modeSelectRef.current?.present()}>
              <EditText>수정</EditText>
            </Pressable>
          }>
          <ValuesContainer />
        </Item>
      </ScrollView>
      {/* 버튼 */}
      <ButtonsContainer />

      <ModeSelectModal
        ref={modeSelectRef}
        title="운동 종류 선택"
        containAll={false}
        onSelected={idx => setExerciseModeIdx(idx)}
      />
    </Container>
  );
}

const Container = styled.View`
  flex: 1;
  background-color: white;
`;

const ExerciseDateText = styled(Text5Medium)`
  font-size: 14px;
  color: #292929;
`;
const EditText = styled(Text5Medium)`
  font-size: 11px;
  color: ${GlobalColor.blue};
`;
const MapContainer = styled.View`
  height: 200px;
  border-radius: 10px;
  overflow: hidden;
`;
