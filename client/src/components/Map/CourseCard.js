import {View} from 'react-native';
import styled from 'styled-components/native';

import {Text6SemiBold, Text4Regular} from '../FontText';
import GlobalColor from '../../GlobalColor';
import Icons from '../../assets/svg';

// TODO: 각 코스의 이미지, 정보 추가 (API 연동)
// TODO: 코스 상세보기로 이동기능 추가

export default function CourseCard({item}) {
  const modeBadge = type => {
    const ICON_SIZE = 13;
    const ICON_COLOR = GlobalColor.white;
    const BADGE_SIZE = 18;
    const badgeColor = {
      산책: '#A9BCD0',
      런닝: '#E07A5F',
      등산: '#6A994E',
    };

    const badgeCreator = (type, icon) => {
      return (
        <View
          style={{
            backgroundColor: badgeColor[type],
            alignItems: 'center',
            justifyContent: 'center',
            width: BADGE_SIZE,
            height: BADGE_SIZE,
            borderRadius: 5,
          }}>
          {icon}
        </View>
      );
    };

    switch (type) {
      case '산책':
        return badgeCreator(
          type,
          <Icons.MapWalkingIcon size={ICON_SIZE} color={ICON_COLOR} />,
        );
      case '런닝':
        return badgeCreator(
          type,
          <Icons.MapRunningIcon size={ICON_SIZE} color={ICON_COLOR} />,
        );
      case '등산':
        return badgeCreator(
          type,
          <Icons.MapClimbingIcon size={ICON_SIZE} color={ICON_COLOR} />,
        );
      default:
        return null;
    }
  };

  return (
    <ItemContainer onPress={() => {}}>
      <ImgContainer />

      <InfoContainer>
        <TitleText numberOfLines={1}>{item.title}</TitleText>

        <InnerContainer style={{gap: 8}}>
          {modeBadge(item.type)}
          <InfoText>
            {item.distance}km ∙ {item.altitude}m
          </InfoText>
        </InnerContainer>

        <InnerContainer>
          <Icons.PlaceIcon />
          <InfoText>{item.location}</InfoText>
        </InnerContainer>
      </InfoContainer>
    </ItemContainer>
  );
}

const ItemContainer = styled.Pressable`
  flex-direction: row;
  align-items: center;
  overflow: hidden;

  border-radius: 12px;
  border-width: 1px;
  border-color: ${GlobalColor.GrayScale[20]};
  background-color: ${GlobalColor.white};

  /* android only box shadow */
  elevation: 2;
`;

// 임시
const ImgContainer = styled.View`
  width: 100px;
  height: 100%;
  background-color: ${GlobalColor.GrayScale[10]};
`;

const InfoContainer = styled.View`
  flex: 1;
  padding: 16px;
  gap: 8px;
`;

const TitleText = styled(Text6SemiBold)`
  font-size: 16px;
  color: ${GlobalColor.GrayScale[130]};

  /* overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap; */
`;

const InnerContainer = styled.View`
  flex-direction: row;
  align-items: center;
`;

const InfoText = styled(Text4Regular)`
  font-size: 12px;
  color: ${GlobalColor.GrayScale[90]};
`;
