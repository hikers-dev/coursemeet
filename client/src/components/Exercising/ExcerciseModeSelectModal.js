import {useNavigation} from '@react-navigation/native';

import {useExercisingContext} from '../../contexts/ExercisingContext';
import {getMode, ModeSelectModal} from '../ReusableComponents';
import {ExercisingScreen} from '../../constants/ScreenNames';

export default function ExcerciseModeSelectModal() {
  const {modeSelectRef, setExerciseModeIdx} = useExercisingContext();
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
        navigation.navigate(ExercisingScreen.EXERCISING);
      }}
    />
  );
}
