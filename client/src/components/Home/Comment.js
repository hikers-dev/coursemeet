import styled from 'styled-components/native';
import {View, Pressable} from 'react-native';
import {Alert} from 'react-native';

import {
  Text5Medium,
  Text6SemiBold,
  Text4Regular,
} from '@src/components/GlobalComponents';
import GlobalColor from '../../constants/globalColor';
import {formatDate} from '@src/utils/formatDate';
import Icons from '../../../assets/svg';
import {userInfoStore} from '@src/store/userInfoStore';
import {delPostComment} from '@src/api/databaseApiController';
import {useStore} from 'zustand';
import {useProfileNavigation} from '@src/hooks/useProfileNavigation';

export function Comment({
  commentId,
  nickname,
  date,
  comment,
  userId,
  onOptionPress,
}) {
  const formattedDate = formatDate(date);
  const currentUserId = useStore(userInfoStore, state => state.userId);
  const {goToOtherProfile} = useProfileNavigation();

  return (
    <View style={{gap: 4}}>
      <Header>
        <Leftside
          onPress={() => {
            console.log('clicked');
            goToOtherProfile(userId);
          }}>
          <ProfileImage />
          <Nickname>{nickname}</Nickname>
          <Date>{formattedDate}</Date>
        </Leftside>
        <Pressable
          onPress={() =>
            onOptionPress({
              option: {isOwn: userId === currentUserId, type: '댓글'},
              id: commentId,
              userId: userId,
            })
          }>
          <Icons.PostMoreIcon />
        </Pressable>
      </Header>
      <Content>{comment}</Content>
    </View>
  );
}
const Header = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
`;

const Leftside = styled.Pressable`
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
