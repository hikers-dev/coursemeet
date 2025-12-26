import {useState} from 'react';
import {View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import styled from 'styled-components/native';

import {GLOBAL_COLOR, homeScreen} from '@constants';
import Icons from '../../../assets/svg';
import {
  MapImage,
  Text5Medium,
  Text6SemiBold,
} from '@components/GlobalComponents';
import {lineStringFormatter} from '@src/utils/courseTextFomatter';

const formatDate = isoString => {
  if (!isoString) return '';

  const cleaned = isoString.replace(/(\.\d{0,3})\d+$/, '$1');
  const date = new Date(cleaned);

  if (isNaN(date.getTime())) return '';

  // Force KST (UTC+9)
  const kst = new Date(date.getTime() + 9 * 60 * 60 * 1000);

  return kst.toLocaleString('ko-KR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export default function PostItem({
  postId,
  title,
  nickname,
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

  const handleCommentPress = () => {
    console.log('[PostItem] comment');
  };

  const handlePostPress = () => {
    navigation.navigate(homeScreen.POST, {
      postId: postId,
    });
  };

  return (
    <Container onPress={handlePostPress}>
      <Header>
        <View style={{flexDirection: 'row', alignItems: 'center', gap: 10}}>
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
        </View>
        <Icons.PostMoreIcon />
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
