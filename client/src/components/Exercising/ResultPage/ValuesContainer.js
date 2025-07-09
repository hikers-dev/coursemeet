import {View} from 'react-native';
import styled from 'styled-components/native';

import {useExercisingContext} from '../../../contexts/ExercisingContext';
import {Text7Bold, Text5Medium} from '../../FontText';
import {getModeBadge} from '../../ReusableComponents';
import GlobalColor from '../../../GlobalColor';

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

const modes = [
  {type: 'walking', text: '산책'},
  {type: 'running', text: '러닝'},
];

export default function ValuesContainer() {
  const {
    exerciseModeIdx,
    kilometer,
    totalAltitude,
    cadence,
    pace,
    totalTime,
    calorie,
  } = useExercisingContext();

  return (
    <View style={{gap: 20}}>
      <View style={{flexDirection: 'row', alignItems: 'center', gap: 10}}>
        {getModeBadge(modes[exerciseModeIdx].type, 27, 32)}
        <BadgeText>{modes[exerciseModeIdx].text}</BadgeText>
      </View>
      <View style={{gap: 20}}>
        <RowContainer>
          <RowItem value={kilometer} text="킬로미터" />
          <RowItem value={totalAltitude} text="누적고도" />
          <RowItem value={cadence} text="케이던스" />
        </RowContainer>
        <RowContainer>
          <RowItem value={pace} text="페이스" />
          <RowItem value={totalTime} text="시간" />
          <RowItem value={calorie} text="칼로리" />
        </RowContainer>
      </View>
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
