import Carousel from 'react-native-reanimated-carousel';

import {useMapStateStore} from '@src/store/useMapStateStore';
import {useMapContext} from '../../contexts/MapContext';
import {WINDOW_WIDTH} from '../../constants/Constants';

import CourseCard from './CourseCard';

// 스크롤로 카드를 넘기면 그에 맞는 코스가 선택되야 하나?
// 그렇다면 아무것도 선택되지 않았을 때에는 어떻게 되지?
// TODO: 아무것도 선택되지 않았을 때 슬라이더 내리기

export default function CourseInfoSlider() {
  const {carouselRef} = useMapContext();
  const courses = useMapStateStore(state => state.courses);

  return (
    <Carousel
      ref={carouselRef}
      data={courses}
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
