import {useEffect, useLayoutEffect} from 'react';
import {StatusBar} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import PagerView from 'react-native-pager-view';
import Animated, {
  useEvent,
  useHandler,
  useSharedValue,
} from 'react-native-reanimated';
import styled from 'styled-components/native';

import {useExercisingContext} from '../../contexts/ExercisingContext';
import {exercisingScreen} from '../../constants/screenNames';
import {BOTTOM_TAB_HEIGHT, EXERCISE_MODE} from '../../constants/constants';
import {useExerciseModeTypeStore} from '@src/store/useExerciseModeTypeStore';
import {useExerciseTypeStore} from '@src/store/useExerciseTypeStore';
import {useTimerStore} from '@src/store/useTimerStore';

import DefaultViewPage from '../../components/Exercising/PagerView/DefaultViewPage';
import DotIndicator from '../../components/Exercising/PagerView/DotIndicator';
import MapViewPage from '../../components/Exercising/PagerView/MapViewPage';
import ExerciseButtons from '../../components/Exercising/PagerView/ExerciseButtons';

const AnimatedPagerView = Animated.createAnimatedComponent(PagerView);

function usePageScrollHandler(handlers, dependencies) {
  const {context, doDependenciesDiffer} = useHandler(handlers, dependencies);
  const subscribeForEvents = ['onPageScroll'];

  return useEvent(
    event => {
      'worklet';
      const {onPageScroll} = handlers;
      if (onPageScroll && event.eventName.endsWith('onPageScroll')) {
        onPageScroll(event, context);
      }
    },
    subscribeForEvents,
    doDependenciesDiffer,
  );
}

export default function Exercising() {
  const {startTracking, stopTracking} = useExercisingContext();
  const startTimer = useTimerStore(s => s.startTimer);
  const resetTimer = useTimerStore(s => s.resetTimer);
  const exerciseType = useExerciseTypeStore(s => s.exerciseState);
  const exerciseModeType = useExerciseModeTypeStore(s => s.exerciseModeType);
  const offset = useSharedValue(0);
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

  const pageScrollHandler = usePageScrollHandler({
    onPageScroll: e => {
      'worklet';
      offset.value = e.offset + e.position;
    },
  });
  //운동 시작
  useEffect(() => {
    let exerciseType = 'walk';

    if (exerciseModeType === EXERCISE_MODE.RUNNING) {
      exerciseType = 'run';
    } else if (exerciseModeType === EXERCISE_MODE.WALKING) {
      exerciseType = 'walk';
    }

    startTracking(exerciseType);
    startTimer();
    return () => {
      stopTracking();
      resetTimer();
    };
  }, []);
  // 운동 종료
  useEffect(() => {
    if (exerciseType === 'end') {
      navigationPresent();
      navigation.navigate(exercisingScreen.RESULT);
    }
  }, [exerciseType]);
  return (
    <>
      <StatusBar backgroundColor={'transparent'} barStyle={'dark-content'} />
      <AnimatedPagerView
        style={{flex: 1, zIndex: -1}}
        initialPage={0}
        onPageScroll={pageScrollHandler}>
        <DefaultViewPage />
        <MapViewPage />
      </AnimatedPagerView>
      <FloatUIContainer>
        <ExerciseButtons />
        <DotIndicator offset={offset} />
      </FloatUIContainer>
    </>
  );
}

const FloatUIContainer = styled.View`
  position: absolute;
  width: 100%;
  height: 100%;
  align-items: center;
  justify-content: flex-end;
`;
