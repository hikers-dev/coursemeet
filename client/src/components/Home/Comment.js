import styled from 'styled-components/native';
import {View} from 'react-native';

import {
  Text5Medium,
  Text6SemiBold,
  Text4Regular,
} from '@src/components/GlobalComponents';
import GlobalColor from '../../constants/globalColor';
import {formatDate} from '@src/utils/formatDate';

export const Comment = ({nickname, date, comment}) => {
  const formattedDate = formatDate(date);
  return (
    <View style={{gap: 4}}>
      <Header>
        <ProfileImage />
        <Nickname>{nickname}</Nickname>
        <Date>{formattedDate}</Date>
      </Header>
      <Content>{comment}</Content>
    </View>
  );
};
const Header = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 8px;
`;
// NOTE: 임시
const ProfileImage = styled.View`
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background-color: ${GlobalColor.GRAY[20]};
`;
const Nickname = styled(Text6SemiBold)`
  color: ${GlobalColor.GRAY[110]};
  font-size: 14px;
`;
const Date = styled(Text5Medium)`
  color: #949494;
  font-size: 11px;
`;
const Content = styled(Text4Regular)`
  color: ${GlobalColor.GRAY[110]};
  font-size: 15px;
`;
