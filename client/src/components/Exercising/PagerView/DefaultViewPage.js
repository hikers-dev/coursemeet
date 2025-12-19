import {useEffect, useState} from 'react';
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
import {Text6SemiBold, Text8ExtraBold} from '../../GlobalComponents/FontText';
import GlobalColor from '../../../constants/globalColor';

import FlipItem from './FlipItem';
import {calculatePace, formatTime} from '../../../utils/metrics';
import {useExerciseTypeStore} from '@src/store/useExerciseTypeStore';
import {useTimerStore} from '../../../store/useTimerStore';
import {useExercisingStateStore} from '@src/store/useExercisingStateStore';
import {formatPace} from '../../../utils/metrics';

export default function DefaultViewPage() {
  const {cadence, metrics} = useExercisingContext();
  const exerciseType = useExerciseTypeStore(s => s.exerciseState);
  const getDuration = useTimerStore(s => s.getDuration);
  const [duration, setDuration] = useState(0);
  const pace = useExercisingStateStore(s => s.pace);
  const setPace = useExercisingStateStore(s => s.setPace);
  const insets = useSafeAreaInsets();
  const isRunning = useSharedValue(true);

  //매초 시간 랜더링
  useEffect(() => {
    const id = setInterval(() => {
      setDuration(getDuration());
    }, 1000);
    return () => clearInterval(id);
  }, []);
  useEffect(() => {
    if (exerciseType === 'running') {
      isRunning.value = true;
    } else {
      isRunning.value = false;
    }
  }, [exerciseType]);

  //pace 계산
  useEffect(() => {
    if (metrics && duration > 0) {
      setPace(calculatePace(metrics.distance, duration));
    }
  }, [metrics, duration]);

  const InfoItems = {
    KILOMETER: {
      text: '킬로미터',
      value: metrics ? metrics.distance.toFixed(2) : 0,
    },
    ALTITUDE: {
      text: '누적고도',
      value: metrics ? metrics.elevation.toFixed(2) : 0,
    },
    PACE: {
      text: '페이스',
      value: pace && pace < 6000 ? formatPace(pace) : formatPace(0),
    },
    CADENCE: {
      text: '케이던스',
      value: cadence,
    },
    CALORIE: {
      text: '칼로리',
      value: metrics ? metrics.calories.toFixed(2) : 0,
    },
  };

  const animatedContainerStyle = useAnimatedStyle(() => {
    const colorValue = interpolateColor(
      isRunning.value,
      [true, false],
      [GlobalColor.ORANGE[0], GlobalColor.WHITE],
    );
    const backgroundColor = withTiming(colorValue, {
      duration: 500,
    });

    return {
      backgroundColor,
    };
  });

  return (
    <Container style={animatedContainerStyle}>
      <TopInfoContainer style={{paddingTop: insets.top}}>
        <FlipItem item1={InfoItems.KILOMETER} item2={InfoItems.ALTITUDE} />
        <FlipItem item1={InfoItems.PACE} item2={InfoItems.PACE} />
        <FlipItem item1={InfoItems.CALORIE} item2={InfoItems.CALORIE} />
      </TopInfoContainer>
      <CenterContainer>
        <TotalTimeContainer>
          <TotalTimeText>{formatTime(duration)}</TotalTimeText>
          <InfoText>소요 시간</InfoText>
        </TotalTimeContainer>
        <Image
          source={require('@assets/images/RunningIcon.png')}
          style={{width: 125, height: 152}}
        />
      </CenterContainer>
    </Container>
  );
}

const Container = styled(Animated.View)`
  flex: 1;
  align-items: center;
  background-color: ${GlobalColor.ORANGE[0]};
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
  color: ${GlobalColor.GRAY[130]};
  font-size: 80px;
`;
const InfoText = styled(Text6SemiBold)`
  color: ${GlobalColor.GRAY[90]};
  font-size: 16px;
`;
