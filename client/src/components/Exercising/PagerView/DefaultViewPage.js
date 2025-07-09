import {useEffect} from 'react';
import {Image} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import Animated, {
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import styled from 'styled-components/native';

import {useExercisingContext} from '../../../contexts/ExercisingContext';
import {Text6SemiBold, Text8ExtraBold} from '../../FontText';
import GlobalColor from '../../../GlobalColor';

import FlipItem from './FlipItem';

export default function DefaultViewPage() {
  const {
    exerciseState,
    kilometer,
    totalAltitude,
    pace,
    cadence,
    calorie,
    totalTime,
  } = useExercisingContext();
  const insets = useSafeAreaInsets();
  const isRunning = useSharedValue(true);

  useEffect(() => {
    if (exerciseState === 'running') {
      isRunning.value = true;
    } else {
      isRunning.value = false;
    }
  }, [exerciseState]);

  const InfoItems = {
    KILOMETER: {
      text: '킬로미터',
      value: kilometer,
    },
    ALTITUDE: {
      text: '누적고도',
      value: totalAltitude,
    },
    PACE: {
      text: '페이스',
      value: pace,
    },
    CADENCE: {
      text: '케이던스',
      value: cadence,
    },
    CALORIE: {
      text: '칼로리',
      value: calorie,
    },
  };

  const animatedContainerStyle = useAnimatedStyle(() => {
    const colorValue = interpolateColor(
      isRunning.value,
      [true, false],
      [GlobalColor.Orange[0], GlobalColor.white],
    );
    const backgroundColor = withTiming(colorValue, {
      duration: 500,
    });

    return {
      backgroundColor,
    };
  });

  const formatTime = time => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    return `${minutes < 10 ? '0' : ''}${minutes}:${
      seconds < 10 ? '0' : ''
    }${seconds}`;
  };

  return (
    <Container style={animatedContainerStyle}>
      <TopInfoContainer style={{paddingTop: insets.top}}>
        <FlipItem item1={InfoItems.KILOMETER} item2={InfoItems.ALTITUDE} />
        <FlipItem item1={InfoItems.PACE} item2={InfoItems.CADENCE} />
        <FlipItem item1={InfoItems.CALORIE} item2={InfoItems.CALORIE} />
      </TopInfoContainer>
      <CenterContainer>
        <TotalTimeContainer>
          <TotalTimeText>{formatTime(totalTime)}</TotalTimeText>
          <InfoText>소요 시간</InfoText>
        </TotalTimeContainer>
        <Image
          source={require('../../../assets/images/RunningIcon.png')}
          style={{width: 125, height: 152}}
        />
      </CenterContainer>
    </Container>
  );
}

const Container = styled(Animated.View)`
  flex: 1;
  align-items: center;
  background-color: ${GlobalColor.Orange[0]};
`;

const TopInfoContainer = styled.View`
  margin-top: 4px;
  flex-direction: row;
  align-items: center;
`;

const CenterContainer = styled.View`
  flex: 1;
  align-items: center;
  justify-content: center;
  padding-bottom: 160px;
  gap: 36px;
`;

const TotalTimeContainer = styled.View`
  align-items: center;
  gap: 12px;
`;

const TotalTimeText = styled(Text8ExtraBold)`
  color: ${GlobalColor.GrayScale[130]};
  font-size: 80px;
`;
const InfoText = styled(Text6SemiBold)`
  color: ${GlobalColor.GrayScale[90]};
  font-size: 16px;
`;
