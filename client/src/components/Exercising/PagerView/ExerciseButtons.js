import {useCallback} from 'react';
import {BackHandler} from 'react-native';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import styled from 'styled-components/native';

import {useExercisingContext} from '../../../contexts/ExercisingContext';
import useConfirmModal from '../../../hooks/useConfirmModal';
import GlobalColor from '../../../constants/globalColor';
import Icons from '../../../../assets/svg';
import {useExerciseTypeStore} from '@src/store/useExerciseTypeStore';
import {useTimerStore} from '@src/store/useTimerStore';
import {useExercisingStateStore} from '@src/store/useExercisingStateStore';

export default function ExerciseButtons() {
  const {stopTracking, resetTrackingData, routes} = useExercisingContext();
  const setExerciseType = useExerciseTypeStore(s => s.setExerciseState);
  const exerciseType = useExerciseTypeStore(s => s.exerciseState);
  const startTimer = useTimerStore(s => s.startTimer);
  const pauseTimer = useTimerStore(s => s.pauseTimer);
  const resetTimer = useTimerStore(s => s.resetTimer);
  const setPace = useExercisingStateStore(s => s.setPace);
  const {openModal, modalComponent} = useConfirmModal();
  const navigation = useNavigation();

  // 뒤로가기 핸들러
  useFocusEffect(
    useCallback(() => {
      const backAction = () => {
        openModal({
          description: '기록을 삭제할까요?',
          confirm: {
            onConfirm: () => {
              navigation.goBack();
              stopTracking();
              resetTimer();
              stopTracking();
              resetTrackingData();
              setPace(0);
            },
            text: '기록 삭제',
          },
        });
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

  const handlePause = () => {
    setExerciseType('pause');
    pauseTimer();
  };

  const handleResume = () => {
    setExerciseType('running');
    startTimer();
  };

  const handleEndExercise = () => {
    openModal({
      description: '운동을 끝내시겠습니까?',
      confirm: {
        onConfirm: () => {
          setExerciseType('end');
          pauseTimer();
          stopTracking();
        },
        text: '운동 종료',
        style: {
          backgroundColor: GlobalColor.ORANGE[2],
        },
      },
    });
  };
  // 운동 기록이 너무 짧을 때 예외 처리
  const handleExecption = () => {
    openModal({
      description: '운동 기록이 너무 짧아 저장할 수 없습니다.',
      confirm: {
        onConfirm: () => {},
        text: '확인',
      },
    });
  };

  return (
    <Container>
      {exerciseType == 'running' ? (
        // 운동 중
        <CustomPressable onPress={handlePause}>
          <Icons.ExercisingPauseIcon color={'#FFFBF8'} />
        </CustomPressable>
      ) : (
        // 일시정지
        <>
          {/* <Animated.View> */}
          <CustomPressable
            onPress={() => {
              console.log(routes);
              if (routes.length > 2) {
                handleEndExercise();
              } else {
                handleExecption();
              }
            }}>
            <Icons.ExercisingStopIcon color={'#292929'} />
          </CustomPressable>
          {/* </Animated.View> */}
          <CustomPressable onPress={handleResume}>
            <Icons.ExercisingStartIcon color={GlobalColor.ORANGE[3]} />
          </CustomPressable>
        </>
      )}
      {modalComponent}
    </Container>
  );
}

const Container = styled.View`
  margin-bottom: 30px;
  flex-direction: row;
  /* width: 220px; */
  gap: 40px;
  justify-content: center;
`;

const CustomPressable = styled.Pressable`
  /* background-color: red; */
  /* border-radius: 50%; */
  /* elevation: 5; */
`;
