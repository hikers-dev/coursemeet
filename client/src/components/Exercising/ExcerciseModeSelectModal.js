import {useNavigation} from '@react-navigation/native';

import {useExercisingContext} from '../../contexts/ExercisingContext';
import {exercisingScreen} from '../../constants/screenNames';
import {useExerciseModeTypeStore} from '@src/store/useExerciseModeTypeStore';
import {useExerciseTypeStore} from '@src/store/useExerciseTypeStore';
import {ModeSelectModal} from '../GlobalComponents';
import {getMode} from '@src/utils/getMode';

export default function ExcerciseModeSelectModal() {
  const {modeSelectRef} = useExercisingContext();
  const setExerciseType = useExerciseTypeStore(s => s.setExerciseState);
  const setExerciseModeType = useExerciseModeTypeStore(
    s => s.setExerciseModeType,
  );
  const navigation = useNavigation();

  return (
    <ModeSelectModal
      ref={modeSelectRef}
      title="운동 종류 선택"
      containAll={false}
      onSelected={type => {
        console.log(
          `[ExcerciseModeSelectModal] type: ${type} name: ${
            getMode(type, false).name
          }`,
        );
        setExerciseModeType(type);
        setExerciseType('running');
        navigation.navigate(exercisingScreen.EXERCISING);
      }}
    />
  );
}
