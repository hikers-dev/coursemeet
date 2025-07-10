import {useCallback} from 'react';
import {BackHandler} from 'react-native';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import styled from 'styled-components/native';
import Animated from 'react-native-reanimated';

import {useExercisingContext} from '../../../contexts/ExercisingContext';
import useConfirmModal from '../../../hook/useConfirmModal';
import GlobalColor from '../../../GlobalColor';
import Icons from '../../../assets/svg';

export default function ExerciseButtons() {
  const {exerciseState, setExerciseState} = useExercisingContext();
  const {openModal, modalComponent} = useConfirmModal();
  const navigation = useNavigation();

  // 뒤로가기 핸들러
  useFocusEffect(
    useCallback(() => {
      const backAction = () => {
        openModal({
          description: '기록을 삭제할까요?',
          confirmText: '기록 삭제',
          onConfirm: () => {
            navigation.goBack();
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
    setExerciseState('pause');
  };

  const handleResume = () => {
    setExerciseState('running');
  };

  const handleEndExercise = () => {
    openModal({
      description: '운동을 끝내시겠습니까?',
      confirmText: '운동 종료',
      confirmColor: GlobalColor.Orange[2],
      onConfirm: () => {
        setExerciseState('end');
      },
    });
  };

  return (
    <Container>
      {exerciseState == 'running' ? (
        // 운동 중
        <CustomPressable onPress={handlePause}>
          <Icons.ExercisingPauseIcon />
        </CustomPressable>
      ) : (
        // 일시정지
        <>
          {/* <Animated.View> */}
          <CustomPressable onPress={handleEndExercise}>
            <Icons.ExercisingStopIcon />
          </CustomPressable>
          {/* </Animated.View> */}
          <CustomPressable onPress={handleResume}>
            <Icons.ExercisingStartIcon />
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
