import {useEffect} from 'react';
import {Pressable, ScrollView, View} from 'react-native';
import styled from 'styled-components/native';

import {Text4Regular, Text5Medium, Text7Bold} from '../../components/FontText';
import {ModeSelectModal, Title} from '../../components/ReusableComponents';
import {useExercisingContext} from '../../contexts/ExercisingContext';
import GlobalColor from '../../GlobalColor';
import Icons from '../../assets/svg';

import TitleInput from '../../components/Exercising/ResultPage/TitleInput';
import ContentInput from '../../components/Exercising/ResultPage/ContentInput';
import ValuesContainer from '../../components/Exercising/ResultPage/ValuesContainer';
import ButtonsContainer from '../../components/Exercising/ResultPage/ButtonsContainer';

export default function ResultPage({route}) {
  const {kilometer, totalAltitude, pace, cadence, calorie, totalTime} =
    route.params;
  const {
    modeSelectRef,
    setKilometer,
    setTotalAltitude,
    setPace,
    setCadence,
    setCalorie,
    setTotalTime,
    setExerciseModeIdx,
  } = useExercisingContext();

  useEffect(() => {
    setKilometer(kilometer);
    setTotalAltitude(totalAltitude);
    setPace(pace);
    setCadence(cadence);
    setCalorie(calorie);
    setTotalTime(totalTime);
    setTotalTime(100);
  }, []);

  const formatedTimeText = time => {
    const date = new Date(time);
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    let hour = date.getHours();
    let minute = date.getMinutes();
    if (hour < 10) hour = '0' + hour;
    if (minute < 10) minute = '0' + minute;
    const ampm = hour >= 12 ? '오후' : '오전';
    return `${year}년 ${month}월 ${day}일 - ${ampm} ${hour}:${minute}`;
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
            운동 일시: {formatedTimeText(totalTime)}
          </ExerciseDateText>
          {/* <MAP></MAP> */}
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
              <EditTest>수정</EditTest>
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
const EditTest = styled(Text5Medium)`
  font-size: 11px;
  color: ${GlobalColor.blue};
`;
