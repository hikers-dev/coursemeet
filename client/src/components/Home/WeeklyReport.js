import styled from 'styled-components/native';
import {Text4Regular, Text6SemiBold} from '../FontText';
import GlobalColor from '../../GlobalColor';
import {View} from 'react-native';
import Icons from '../../../assets/svg';
import {useEffect, useState} from 'react';

import {getWeeklyReport} from '../../api/DatabaseApiController';
import {GetTime} from '../../utils/GetTime';

export default function WeeklyReport() {
  const [weeklyData, setWeeklyData] = useState({
    activityCount: 0,
    totalDuration: 0,
    totalDistance: 0,
  });
  const fetchWeeklyReport = async () => {
    try {
      const res = await getWeeklyReport();
      setWeeklyData(res.data.data);
    } catch (error) {
      console.error('주간 리포트 데이터 가져오기 실패:', error);
    }
  };
  useEffect(() => {
    fetchWeeklyReport();
  }, []);
  useEffect(() => {
    console.log('asdf', GetTime(weeklyData.totalDuration));
  }, [weeklyData]);
  const ChangedBox = ({value}) => {
    const ChangedBoxContainer = styled.View`
      align-self: flex-start;
      flex-direction: row;
      align-items: center;
      background-color: rgba(0, 0, 0, 0.1);
      border-radius: 4px;
      padding: 4px 8px;
      gap: 4px;
    `;

    return (
      <ChangedBoxContainer>
        <Icons.WeeklyReportIcon />
        <Text4Regular style={{color: GlobalColor.GrayScale[130], fontSize: 11}}>
          {value}
        </Text4Regular>
      </ChangedBoxContainer>
    );
  };

  const Item = ({name, value, changed}) => {
    return (
      <View style={{gap: 6}}>
        <Text4Regular style={{color: GlobalColor.GrayScale[130], fontSize: 14}}>
          {name}
        </Text4Regular>
        <Text6SemiBold
          style={{color: GlobalColor.GrayScale[130], fontSize: 20}}>
          {value}
        </Text6SemiBold>
        {/* TODO: 변화량 api 필요 */}
        {/* <ChangedBox value={changed} /> */}
      </View>
    );
  };

  return (
    <Container>
      <Title>주간 리포트</Title>
      <View style={{flexDirection: 'row', alignItems: 'center', gap: 50}}>
        <Item name="활동 수" value={weeklyData.activityCount} changed="0" />
        <Item
          name="총 시간"
          value={GetTime(weeklyData.totalDuration)}
          changed="0m 00s"
        />
        <Item
          name="총 거리"
          value={weeklyData.totalDistance + ' km'}
          changed="0.0 km"
        />
      </View>
    </Container>
  );
}

const Container = styled.View`
  padding: 20px;
  gap: 20px;
`;
const Title = styled(Text6SemiBold)`
  color: ${GlobalColor.GrayScale[130]};
  font-size: 20px;
`;
