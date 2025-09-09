<<<<<<< HEAD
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
import {CalculatePace, FormatTime} from '../../../utils/Metrics';

export default function DefaultViewPage() {
  const {exerciseState, cadence, metrics, pace, setPace, duration} =
    useExercisingContext();
  const insets = useSafeAreaInsets();
  const isRunning = useSharedValue(true);

  useEffect(() => {
    if (exerciseState === 'running') {
      isRunning.value = true;
    } else {
      isRunning.value = false;
    }
  }, [exerciseState]);

  useEffect(() => {
    if (metrics && duration) {
      setPace(CalculatePace(metrics.distance, duration));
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
      value: pace ? pace : 0,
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
      [GlobalColor.Orange[0], GlobalColor.white],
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
          <TotalTimeText>{FormatTime(duration)}</TotalTimeText>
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
=======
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
import {CalculatePace, FormatTime} from '../../../utils/Metrics';

export default function DefaultViewPage() {
  const {exerciseState, cadence, metrics, pace, setPace, duration} =
    useExercisingContext();
  const insets = useSafeAreaInsets();
  const isRunning = useSharedValue(true);

  useEffect(() => {
    if (exerciseState === 'running') {
      isRunning.value = true;
    } else {
      isRunning.value = false;
    }
  }, [exerciseState]);

  useEffect(() => {
    if (metrics && duration) {
      setPace(CalculatePace(metrics.distance, duration));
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
      value: pace ? pace : 0,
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
      [GlobalColor.Orange[0], GlobalColor.white],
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
          <TotalTimeText>{FormatTime(duration)}</TotalTimeText>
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
>>>>>>> 07b0382 (feat: 서버개발)
