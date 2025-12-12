import {useNavigation} from '@react-navigation/native';

import {useExercisingContext} from '../../contexts/ExercisingContext';
import {getMode, ModeSelectModal} from '../ReusableComponents';
import {ExercisingScreen} from '../../constants/ScreenNames';
import {useExerciseModeIdx} from '@src/store/useExerciseModeIdxStore';
import {useExerciseTypeStore} from '@src/store/useExerciseTypeStore';

export default function ExcerciseModeSelectModal() {
  const {modeSelectRef} = useExercisingContext();
  const setExerciseType = useExerciseTypeStore(s => s.setExerciseState);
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
        setExerciseType('running');
        navigation.navigate(ExercisingScreen.EXERCISING);
      }}
    />
  );
}
