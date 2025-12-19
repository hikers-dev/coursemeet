import {useState} from 'react';
import {View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import styled from 'styled-components/native';

import {Text5Medium, Text6SemiBold} from '../GlobalComponents/FontText';
import {HomeScreen} from '../../constants/ScreenNames';
import GlobalColor from '../../GlobalColor';
import Icons from '../../../assets/svg';

import MapImage from '../GlobalComponents/MapImage';
// TODO: 좋아요, 댓글 갯수 api

export default function PostItem({nickname, date, title, contents = false}) {
  // const [isGreat, setIsGreat] = useState(false);
  const navigation = useNavigation();

  const handleGreatPress = () => {
    setIsGreat(!isGreat);
  };

  const handleCommentPress = () => {
    console.log('[PostItem] comment');
  };

  const handlePostPress = () => {
    navigation.navigate(HomeScreen.POST, {
      postId: 1,
      titleText: '게시물 피드',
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
              backgroundColor: GlobalColor.GrayScale[20],
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <Icons.SingleUserIcon size={36} color={GlobalColor.GrayScale[50]} />
          </View>
          <View>
            <Nickname>{nickname}</Nickname>
            <Date>{date}</Date>
          </View>
        </View>
        <Icons.PostMoreIcon />
      </Header>

      <Title>{title}</Title>

      {/* {contents} */}

      <ImageContent>
        <MapImage
          geometry={contents.geometry}
          scrollEnabled={false}
          showEndpoints={false}
        />
      </ImageContent>

      <Footer>
        {/* <FooterItem onPress={handleGreatPress}>
          <Icons.PostGreatIcon fill={isGreat} color={GlobalColor.Orange[2]} />
          <FooterText>2</FooterText>
        </FooterItem> */}
        <FooterItem onPress={handleCommentPress}>
          <Icons.PostCommentIcon />
          <FooterText>2</FooterText>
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
  background-color: ${GlobalColor.GrayScale[20]};
`;
const Nickname = styled(Text5Medium)`
  color: ${GlobalColor.GrayScale[130]};
  font-size: 14px;
`;
const Date = styled(Text5Medium)`
  color: ${GlobalColor.GrayScale[130]};
  font-size: 11px;
`;

const Title = styled(Text6SemiBold)`
  color: ${GlobalColor.GrayScale[130]};
  font-size: 20px;
  margin-bottom: 10px;
`;

const ImageContent = styled.View`
  width: 100%;
  height: 200px;
  border-radius: 8px;
  background-color: ${GlobalColor.GrayScale[20]};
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
  color: ${GlobalColor.GrayScale[130]};
  font-size: 20px;
`;
