import {useRef} from 'react';
import {View} from 'react-native';
import styled from 'styled-components/native';
import BottomSheet, {
  BottomSheetFlashList,
  BottomSheetView,
} from '@gorhom/bottom-sheet';

import {Text4Regular, Text6SemiBold, Text7Bold} from '../FontText';
import GlobalColor from '../../GlobalColor';
import Icons from '../../assets/svg';

// TODO: 각 코스의 이미지, 정보 추가 (API 연동)

export default function CoursesBottomSheet() {
  const bottomSheetRef = useRef(null);
  const COURSES_DATA = [
    {
      img: null,
      title: '카메라 필수!! 관악산 벚꽃길 코스 🌸🌸🌸🌸',
      type: '등산',
      distance: 2.1,
      altitude: 425,
      location: '과천시 중앙동 - 관악구 남현동',
    },
    {
      img: null,
      title: '탄천 자전거도로-판교로-대왕판교로',
      type: '런닝',
      distance: 2.1,
      altitude: 425,
      location: '강남구 대치1동 - 강남구 대치2동',
    },
    {
      img: null,
      title: '🔥관악산 핫플찍기🔥',
      type: '산책',
      distance: 2.1,
      altitude: 425,
      location: '강남구 대치1동 - 강남구 대치2동',
    },
    {
      img: null,
      title: '로컬만끽 산책코스',
      type: '등산',
      distance: 2.1,
      altitude: 425,
      location: '강남구 대치1동 - 강남구 대치2동',
    },
    {
      img: null,
      title: '재수생 구경하기 코스',
      type: '등산',
      distance: 2.1,
      altitude: 425,
      location: '강남구 대치1동 - 강남구 대치2동',
    },
    {
      img: null,
      title: '카메라 필수!! 관악산 벚꽃길 코스 🌸🌸🌸🌸',
      type: '등산',
      distance: 2.1,
      altitude: 425,
      location: '과천시 중앙동 - 관악구 남현동',
    },
    {
      img: null,
      title: '탄천 자전거도로-판교로-대왕판교로',
      type: '런닝',
      distance: 2.1,
      altitude: 425,
      location: '강남구 대치1동 - 강남구 대치2동',
    },
    {
      img: null,
      title: '🔥관악산 핫플찍기🔥',
      type: '산책',
      distance: 2.1,
      altitude: 425,
      location: '강남구 대치1동 - 강남구 대치2동',
    },
    {
      img: null,
      title: '로컬만끽 산책코스',
      type: '등산',
      distance: 2.1,
      altitude: 425,
      location: '강남구 대치1동 - 강남구 대치2동',
    },
    {
      img: null,
      title: '재수생 구경하기 코스',
      type: '등산',
      distance: 2.1,
      altitude: 425,
      location: '강남구 대치1동 - 강남구 대치2동',
    },
  ];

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

  const renderItem = ({item}) => {
    return (
      <ItemContainer onPress={() => {}}>
        <ImgContainer />

        <InfoContainer>
          <TitleText>{item.title}</TitleText>

          <InnerContainer>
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
  };

  return (
    <BottomSheet
      ref={bottomSheetRef}
      handleIndicatorStyle={{
        backgroundColor: GlobalColor.GrayScale[50],
      }}
      snapPoints={['20%', '80%']}
      enableDynamicSizing={false}
      enableOverDrag={false}>
      <Header>
        <HeaderLeft>
          <Icons.PinIcon />
          <Title>사용자님만을 위한 코스</Title>
        </HeaderLeft>
        <Icons.InformationIcon />
      </Header>

      <BottomSheetFlashList
        data={COURSES_DATA}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderItem}
        ItemSeparatorComponent={() => <View style={{height: 24}} />}
        contentContainerStyle={{
          paddingHorizontal: 24,
          paddingVertical: 12,
        }}
        showsVerticalScrollIndicator={false}
        removeClippedSubviews={true}
      />
    </BottomSheet>
  );
}

const Header = styled(BottomSheetView)`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;

  padding: 8px 24px;
`;
const HeaderLeft = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 8px;
`;
const Title = styled(Text7Bold)`
  font-size: 22px;
  color: ${GlobalColor.GrayScale[130]};
`;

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
  gap: 8px;
`;

const InfoText = styled(Text4Regular)`
  font-size: 12px;
  color: ${GlobalColor.GrayScale[90]};
`;
