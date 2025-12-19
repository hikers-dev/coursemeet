import {Pressable} from 'react-native';

import {useExercisingContext} from '../../contexts/ExercisingContext';
import GlobalColor from '../../constants/globalColor';
import Icons from '../../../assets/svg';

export const ExcercisingStartButton = () => {
  const {modeSelectRef} = useExercisingContext();

  return (
    <Pressable
      style={{marginBottom: 50, elevation: 5}}
      onPress={() => {
        modeSelectRef.current?.present();
      }}>
      <Icons.ExercisingStartIcon color={GlobalColor.ORANGE[3]} />
    </Pressable>
  );
};
