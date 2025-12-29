import {Alert, Pressable, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import styled from 'styled-components/native';

import {bottomTabs} from '../../constants/screenNames';
import {GLOBAL_COLOR, homeScreen} from '@constants';
import Icons from '../../../assets/svg';
import {
  MapImage,
  Text5Medium,
  Text6SemiBold,
} from '@components/GlobalComponents';
import {lineStringFormatter} from '@src/utils/courseTextFomatter';
import {formatDate} from '@src/utils/formatDate';
import {userInfoStore} from '@src/store/userInfoStore';
import {useStore} from 'zustand';
import {delPost} from '@src/api/databaseApiController';
import {useHomeStore} from '@src/store/useHomeStore';

export default function PostItem({
  postId,
  title,
  nickname,
  userId,
  createdAt,
  route,
  commentCount,
  contents = false,
}) {
  // const [isGreat, setIsGreat] = useState(false);
  const navigation = useNavigation();
  const formattedDate = formatDate(createdAt);
  const handleGreatPress = () => {
    setIsGreat(!isGreat);
  };
  const currentUserId = useStore(userInfoStore, state => state.userId);
  const updateFeedData = useHomeStore(state => state.updateFeedData);

  // 타 유저 프로필 이동(유저id 필요)
  const handleProfilePress = userId => {
    try {
      navigation.navigate(bottomTabs.HOME, {
        screen: homeScreen.PROFILE_OTHER,
        params: {userId: userId},
      });
    } catch (error) {
      console.error('[PostItem] Navigation error:', error);
    }
  };

  const handleCommentPress = () => {
    console.log('[PostItem] comment');
  };

  //TODO : params 전달 -> api 수정해 직접 받기
  const handlePostPress = () => {
    if (contents) return;
    navigation.navigate(homeScreen.POST, {
      postId: postId,
      userId: userId,
    });
  };

  return (
    <Container onPress={handlePostPress}>
      <Header>
        <Profile onPress={() => handleProfilePress(userId)}>
          <View // NOTE: 프로필 이미지 임시
            style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: GLOBAL_COLOR.GRAY[20],
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <Icons.SingleUserIcon size={36} color={GLOBAL_COLOR.GRAY[50]} />
          </View>
          <View>
            <Nickname>{nickname}</Nickname>
            <DateText>{formattedDate}</DateText>
          </View>
        </Profile>
        <Pressable
          onPress={async () => {
            // 내 게시물일 경우 수정/삭제 옵션 표시
            if (userId == currentUserId) {
              // TODO: 여기에 수정/삭제 모달 로직 추가
              try {
                await delPost(postId);
                Alert.alert('알림', '게시물이 성공적으로 삭제되었습니다.', [
                  {text: '확인', style: 'default'},
                ]);
                updateFeedData();
              } catch (error) {
                console.error('게시물 삭제 중 오류:', error);
                Alert.alert('오류', '게시물 삭제에 실패했습니다.', [
                  {text: '확인'},
                ]);
              }
            }
          }}>
          <Icons.PostMoreIcon />
        </Pressable>
      </Header>

      <Title>{title}</Title>
      {contents}
      <ImageContent>
        {/* TODO
          {
            type: 'LineString',
            coordinates: lineStringFormatter(route),
          }
          이 코드 반복됨. [ PostItem.js, MapView.js, CourseDetail.js ]
          courseTextFomatter.js에서 함수로 만들어 사용해야하나?
        */}
        {route ? (
          <MapImage
            geometry={{
              type: 'LineString',
              coordinates: lineStringFormatter(route),
            }}
            scrollEnabled={false}
            showEndpoints={true}
          />
        ) : null}
      </ImageContent>

      <Footer>
        {/* <FooterItem onPress={handleGreatPress}>
          <Icons.PostGreatIcon fill={isGreat} color={GLOBAL_COLOR.Orange[2]} />
          <FooterText>2</FooterText>
        </FooterItem> */}
        <FooterItem onPress={handleCommentPress}>
          <Icons.PostCommentIcon />
          <FooterText>{commentCount}</FooterText>
        </FooterItem>
      </Footer>
    </Container>
  );
}

const Container = styled.Pressable`
  padding: 12px 20px;
`;
const Header = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
`;

const Profile = styled.Pressable`
  flex-direction: row;
  align-items: center;
  gap: 10px;
`;
// FIXME: 임시
const ProfileImage = styled.View`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: ${GLOBAL_COLOR.GRAY[20]};
`;
const Nickname = styled(Text5Medium)`
  color: ${GLOBAL_COLOR.GRAY[130]};
  font-size: 14px;
`;
const DateText = styled(Text5Medium)`
  color: ${GLOBAL_COLOR.GRAY[130]};
  font-size: 11px;
`;

const Title = styled(Text6SemiBold)`
  color: ${GLOBAL_COLOR.GRAY[130]};
  font-size: 20px;
  margin-bottom: 10px;
`;

const ImageContent = styled.View`
  width: 100%;
  height: 200px;
  border-radius: 8px;
  background-color: ${GLOBAL_COLOR.GRAY[20]};
  margin-bottom: 16px;
  overflow: hidden;
`;

const Footer = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 16px;
`;
const FooterItem = styled.Pressable`
  flex-direction: row;
  align-items: center;
  gap: 4px;
`;
const FooterText = styled(Text6SemiBold)`
  color: ${GLOBAL_COLOR.GRAY[130]};
  font-size: 20px;
`;
