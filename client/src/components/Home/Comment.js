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
  onDelete,
  userId,
}) {
  const formattedDate = formatDate(date);
  const currentUserId = useStore(userInfoStore, state => state.userId);
  const handleCommentDelete = async () => {
    // 내 댓글일 경우 수정/삭제 옵션 표시
    if (userId == currentUserId) {
      console.log('댓글 삭제 시도:', commentId);
      // TODO: 여기에 수정/삭제 모달 로직 추가
      try {
        await delPostComment(commentId);
        Alert.alert('알림', '댓글이 성공적으로 삭제되었습니다.', [
          {text: '확인', style: 'default'},
        ]);
        onDelete();
      } catch (error) {
        console.error('댓글 삭제 중 오류:', error);
        Alert.alert('오류', '댓글 삭제에 실패했습니다.', [{text: '확인'}]);
      }
    }
  };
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
        <Pressable onPress={handleCommentDelete}>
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
