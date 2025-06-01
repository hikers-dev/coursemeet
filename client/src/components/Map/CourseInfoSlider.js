import Carousel from 'react-native-reanimated-carousel';
import {WINDOW_WIDTH} from '@gorhom/bottom-sheet';

import CourseCard from './CourseCard';

// TODO: 코스 데이터 API 연동

export default function CourseInfoSlider() {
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
    <Carousel
      data={COURSES_DATA}
      renderItem={({item}) => <CourseCard item={item} />}
      mode="parallax"
      modeConfig={{
        parallaxScrollingScale: 0.9,
        parallaxScrollingOffset: 50,
      }}
      width={WINDOW_WIDTH}
      height={200}
      style={{
        marginBottom: '20%',
      }}
    />
  );
}
