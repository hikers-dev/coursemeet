import {useEffect, useState} from 'react';
import {StatusBar} from 'react-native';
import {Portal} from 'react-native-portalize';
import {useNavigation} from '@react-navigation/native';
import PagerView from 'react-native-pager-view';
import Animated, {
  useEvent,
  useHandler,
  useSharedValue,
} from 'react-native-reanimated';
import styled from 'styled-components/native';

import DefaultViewPage from '../../components/Exercising/PagerView/DefaultViewPage';
import DotIndicator from '../../components/Exercising/PagerView/DotIndicator';
import MapViewPage from '../../components/Exercising/PagerView/MapViewPage';
import ExerciseButtons from '../../components/Exercising/PagerView/ExerciseButtons';
import {
  ExercisingProvider,
  useExercisingContext,
} from '../../contexts/ExercisingContext';
import {ExercisingScreen} from '../../constants/ScreenNames';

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
  const offset = useSharedValue(0);
  const navigation = useNavigation();
  const [endExercise, setEndExercise] = useState(false);
  const {kilometer, totalAltitude, pace, cadence, calorie, totalTime} =
    useExercisingContext();

  const pageScrollHandler = usePageScrollHandler({
    onPageScroll: e => {
      'worklet';
      offset.value = e.offset + e.position;
    },
  });

  useEffect(() => {
    if (endExercise) {
      navigation.navigate(ExercisingScreen.RESULT, {
        kilometer,
        totalAltitude,
        pace,
        cadence,
        calorie,
        totalTime,
      });
    }
  }, [endExercise]);

  return (
    <>
      <StatusBar backgroundColor={'transparent'} barStyle={'dark-content'} />
      <Portal>
        {!endExercise && (
          <ExercisingProvider>
            <AnimatedPagerView
              style={{flex: 1, zIndex: -1}}
              initialPage={0}
              onPageScroll={pageScrollHandler}>
              <DefaultViewPage />
              <MapViewPage />
            </AnimatedPagerView>

            <FloatUIContainer>
              <ExerciseButtons setEndExercise={setEndExercise} />
              <DotIndicator offset={offset} />
            </FloatUIContainer>
          </ExercisingProvider>
        )}
      </Portal>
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
