import {View} from 'react-native';
import styled from 'styled-components/native';

import {useExercisingContext} from '../../../contexts/ExercisingContext';
import {
  ModeBadge,
  Text5Medium,
  Text7Bold,
} from '@src/components/GlobalComponents';
import GlobalColor from '../../../GlobalColor';
import {FormatTime} from '../../../utils/Metrics';
import {useExerciseModeTypeStore} from '@src/store/useExerciseModeTypeStore';
import {useTimerStore} from '@src/store/useTimerStore';
import {useExercisingStateStore} from '@src/store/useExercisingStateStore';
import {FormatPace} from '../../../utils/Metrics';
import {useEffect} from 'react';
import {ExerciseMode} from '@src/constants/Constants';

const RowItem = ({value, text}) => {
  const ValueText = styled(Text7Bold)`
    font-size: 20px;
    color: ${GlobalColor.GrayScale[130]};
  `;
  const ValueInfoText = styled(Text5Medium)`
    font-size: 16px;
    color: ${GlobalColor.GrayScale[90]};
  `;

  return (
    <View style={{flex: 1, justifyContent: 'center'}}>
      <ValueText>{value}</ValueText>
      <ValueInfoText>{text}</ValueInfoText>
    </View>
  );
};

const getModeText = type => {
  switch (type) {
    case ExerciseMode.WALKING:
      return '산책';
    case ExerciseMode.RUNNING:
      return '러닝';
  }
};

export default function ValuesContainer() {
  const {metrics} = useExercisingContext();
  const exerciseModeType = useExerciseModeTypeStore(s => s.exerciseModeType);
  const pace = useExercisingStateStore(s => s.pace);
  const getDuratinon = useTimerStore(s => s.getDuration);
  return (
    <View style={{gap: 20}}>
      <View style={{flexDirection: 'row', alignItems: 'center', gap: 10}}>
        <ModeBadge type={exerciseModeType} ICON_SIZE={27} BADGE_SIZE={32} />
        <BadgeText>{getModeText(exerciseModeType)}</BadgeText>
      </View>
      {metrics ? (
        <View style={{gap: 20}}>
          <RowContainer>
            <RowItem value={metrics.distance.toFixed(2)} text="킬로미터" />
            <RowItem value={metrics.elevation.toFixed(2)} text="누적고도" />
            <RowItem value={metrics.calories} text="칼로리" />
          </RowContainer>
          <RowContainer>
            <RowItem
              value={pace && pace < 6000 ? FormatPace(pace) : FormatPace(0)}
              text="페이스"
            />
            <RowItem value={FormatTime(getDuratinon())} text="시간" />
            <View style={{flex: 1}} />
          </RowContainer>
        </View>
      ) : null}
    </View>
  );
}

const BadgeText = styled(Text7Bold)`
  font-size: 14px;
  color: ${GlobalColor.GrayScale[100]};
`;

const RowContainer = styled.View`
  flex: 1;
  flex-direction: row;
  gap: 20px;
`;
