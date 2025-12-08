import {useNavigation} from '@react-navigation/native';

import {useExercisingContext} from '../../contexts/ExercisingContext';
import {getMode, ModeSelectModal} from '../ReusableComponents';
import {ExercisingScreen} from '../../constants/ScreenNames';
import {useExerciseModeIdx} from '@src/store/useExerciseModeIdxStore';
import {useExerciseStateStore} from '@src/store/useExerciseStateStore';

export default function ExcerciseModeSelectModal() {
  const {modeSelectRef} = useExercisingContext();
  const setExerciseState = useExerciseStateStore(s => s.setExerciseState);
  const setExerciseModeIdx = useExerciseModeIdx(s => s.setExerciseModeIdx);
  const navigation = useNavigation();

  return (
    <ModeSelectModal
      ref={modeSelectRef}
      title="운동 종류 선택"
      containAll={false}
      onSelected={idx => {
        console.log(
          `[ExcerciseModeSelectModal] idx: ${idx} name: ${
            getMode(idx, false).name
          }`,
        );
        setExerciseModeIdx(idx);
        setExerciseState('running');
        navigation.navigate(ExercisingScreen.EXERCISING);
      }}
    />
  );
}
