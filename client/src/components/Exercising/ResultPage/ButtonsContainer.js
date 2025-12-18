import styled from 'styled-components/native';

import {usePostActivitiyWithPost} from '../../../queries/usePostActivitiyWithPost';
import {useExercisingContext} from '../../../contexts/ExercisingContext';
import {Text6SemiBold, Text7Bold} from '../../GlobalComponents/FontText';
import GlobalColor from '../../../GlobalColor';
import {ToLineString} from '../../../utils/ToLineString';
import {useNavigation} from '@react-navigation/native';
import {ExercisingScreen} from '../../../constants/ScreenNames';
import {usePostInputStore} from '@src/store/usePostInputStore';
import {useWeeklyReportStore} from '@src/store/useWeeklyReportStore';
import {useExerciseModeTypeStore} from '@src/store/useExerciseModeTypeStore';
import {useTimerStore} from '@src/store/useTimerStore';
import {useExercisingStateStore} from '@src/store/useExercisingStateStore';
import useConfirmModal from '../../../hooks/useConfirmModal';

//TODO: 파일 분리
// useSaveActivity.ts       // 운동 기록 + 게시글 저장 로직
// useResetExercise.ts      // 전체 reset 로직
// ButtonsContainer.js       // 오직 UI만 담당
// postInputStore.ts         // 제목·내용 zustand
// exerciseStore.ts          // 운동 측정 zustand/context
// useWeeklyReport.ts        // 주간 리포트 관련 hook
export default function ButtonsContainer() {
  const {mutateAsync, isPending} = usePostActivitiyWithPost();
  const resetPost = usePostInputStore(state => state.resetPost);
  const title = usePostInputStore(state => state.title);
  const content = usePostInputStore(state => state.content);
  const setWeeklyData = useWeeklyReportStore(state => state.setWeeklyData);
  const resetTimer = useTimerStore(s => s.resetTimer);
  const startDate = useTimerStore(s => s.startDate);
  const setPace = useExercisingStateStore(s => s.setPace);
  const reset = () => {
    resetPost();
    resetTimer();
    resetTrackingData();
    setPace(0);
  };
  const navigation = useNavigation();
  const {resetTrackingData, routes, metrics} = useExercisingContext();
  const exerciseModeType = useExerciseModeTypeStore(s => s.exerciseModeType);
  const getPostActivityType = useExerciseModeTypeStore(
    s => s.getPostActivityType,
  );
  const getDuration = useTimerStore(s => s.getDuration);
  const duration = getDuration();
  const {openModal, modalComponent} = useConfirmModal();

  const CancelButton = ({onPress, style, children}) => {
    return (
      <StyledCancelButton onPress={onPress} style={style}>
        <CancelText>{children}</CancelText>
      </StyledCancelButton>
    );
  };

  const ConfirmButton = ({onPress, style, children}) => {
    return (
      <StyledConfirmButton
        onPress={onPress}
        style={style}
        disabled={(title && content) || isPending ? false : true}>
        <ConfirmText> {isPending ? '저장중...' : children}</ConfirmText>
      </StyledConfirmButton>
    );
  };
  const handleCancel = () => {
    console.log('취소');
    openModal({
      description: '기록이 삭제됩니다. 계속하시겠습니까?',
      confirm: {
        onConfirm: () => {
          reset();
          navigation.reset({
            index: 0,
            routes: [{name: ExercisingScreen.READY}],
          });
        },
        text: '확인',
      },
    });
  };
  const handleSavePost = async () => {
    try {
      await mutateAsync({
        title: title,
        content: content,
        activityType: getPostActivityType(exerciseModeType),
        time: startDate.toISOString(),
        duration: duration,
        averageSpeed: (metrics.distance * 1000) / duration, // 평균 속도 = 거리 / 시간
        distance: metrics.distance,
        calorie: metrics.calories,
        routeWKT: ToLineString(routes), // 운동기록 저장과 순서 바뀜
        altitude: metrics.elevation * 10, // TODO: 기본 m에서 소수점 저장 안되는 듯. *10 으로 저장
      });
    } catch (error) {
      console.error('운동 기록 저장 실패:', error);
    } finally {
      reset();
      navigation.reset({index: 0, routes: [{name: ExercisingScreen.READY}]});
      setWeeklyData();
    }
  };

  return (
    <ButtonContainer>
      <CancelButton onPress={handleCancel}>취소</CancelButton>
      <ConfirmButton
        onPress={handleSavePost}
        style={{
          backgroundColor:
            title && content
              ? GlobalColor.Orange[2]
              : GlobalColor.GrayScale[50],
          borderWidth: title && content ? 1 : 0,
        }}>
        기록 완료!
      </ConfirmButton>
      {modalComponent}
    </ButtonContainer>
  );
}

const ButtonContainer = styled.View`
  flex-direction: row;
  justify-content: space-around;
  align-items: center;
  padding: 10px;
  gap: 10px;
  background-color: ${GlobalColor.white};
  elevation: 20;
`;
const StyledCancelButton = styled.Pressable`
  flex: 1;
  padding: 10px;
  border-radius: 6px;
  background-color: ${GlobalColor.white};
  border-width: 1px;
  border-color: ${GlobalColor.GrayScale[60]};
`;

const CancelText = styled(Text6SemiBold)`
  color: ${GlobalColor.GrayScale[100]};
  font-size: 15px;
  text-align: center;
`;
const StyledConfirmButton = styled.Pressable`
  flex: 1;
  padding: 10px;
  border-radius: 6px;
  background-color: ${GlobalColor.GrayScale[50]};
  border-color: ${GlobalColor.Orange[3]};
`;

const ConfirmText = styled(Text7Bold)`
  color: ${GlobalColor.white};
  font-size: 15px;
  text-align: center;
`;
