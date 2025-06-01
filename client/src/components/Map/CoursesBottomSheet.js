import {useRef} from 'react';
import {View} from 'react-native';
import styled from 'styled-components/native';
import BottomSheet, {
  BottomSheetFlashList,
  BottomSheetView,
} from '@gorhom/bottom-sheet';

import GlobalColor from '../../GlobalColor';
import {Text7Bold} from '../FontText';
import Icons from '../../assets/svg';

import CourseCard from './CourseCard';

// TODO: 코스 데이터 API 연동

export default function CoursesBottomSheet() {
  const bottomSheetRef = useRef(null);
  // 임시 데이터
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
        renderItem={({item}) => <CourseCard item={item} />}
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
