import {useRef} from 'react';
import {View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import styled from 'styled-components/native';
import BottomSheet, {
  BottomSheetFlashList,
  BottomSheetView,
} from '@gorhom/bottom-sheet';

import {BOTTOM_TAB_HEIGHT, WINDOW_HEIGHT} from '../../constants/Constants';
import {useMapContext} from '../../contexts/MapContext';
import GlobalColor from '../../GlobalColor';
import {Text7Bold} from '../FontText';
import Icons from '../../assets/svg';

import CourseCard from './CourseCard';

// TODO: 사용자 닉네임 넣기

export default function CoursesBottomSheet() {
  const insets = useSafeAreaInsets();
  const {courses} = useMapContext();
  const bottomSheetRef = useRef(null);

  return (
    <BottomSheet
      ref={bottomSheetRef}
      handleIndicatorStyle={{
        backgroundColor: GlobalColor.GrayScale[50],
      }}
      snapPoints={[
        '20%',
        // 왜 이렇게 되는지 모르겠음 그냥 이게 알맞게 됨
        WINDOW_HEIGHT -
          BOTTOM_TAB_HEIGHT -
          insets.top -
          // insets.bottom -
          insets.top,
      ]}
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
        data={courses}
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
