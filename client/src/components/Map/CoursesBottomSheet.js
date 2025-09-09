<<<<<<< HEAD
import {useEffect, useRef, useState} from 'react';
import {View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import styled from 'styled-components/native';
import BottomSheet, {
  BottomSheetFlashList,
  BottomSheetView,
} from '@gorhom/bottom-sheet';

import {
  ANDROID_STATUS_BAR_HEIGHT,
  BOTTOM_TAB_HEIGHT,
  SCREEN_HEIGHT,
  STORAGE_KEYS,
  WINDOW_HEIGHT,
  WINDOW_WIDTH,
} from '../../constants/Constants';
import {getItemByString} from '../../api/AsyncStorage';
import {useMapContext} from '../../contexts/MapContext';
import GlobalColor from '../../GlobalColor';
import {Text7Bold} from '../FontText';
import Icons from '../../assets/svg';

import CourseCard from './CourseCard';

/* TODO:
현재 불러온 코스를 띄우는 것이 아님
인기순(누적 이용순)으로 7개씩 불러오기
무한 스크롤 구현 (나중에)
[새로고침](https://gorhom.dev/react-native-bottom-sheet/pull-to-refresh)
*/

export default function CoursesBottomSheet() {
  const insets = useSafeAreaInsets();
  const {courses} = useMapContext();
  const bottomSheetRef = useRef(null);
  const [nickname, setNickname] = useState(null);

  useEffect(() => {
    const getNickname = async () => {
      const nickname = await getItemByString(STORAGE_KEYS.NICKNAME);
      setNickname(nickname);
    };
    getNickname();
  }, []);

  return (
    <>
      <BottomSheet
        ref={bottomSheetRef}
        handleIndicatorStyle={{
          backgroundColor: GlobalColor.GrayScale[50],
        }}
        snapPoints={[
          '20%',
          WINDOW_HEIGHT - ANDROID_STATUS_BAR_HEIGHT,
          // TODO: status바 제외 화면 끝까지 열리도록 수정
        ]}
        enableDynamicSizing={false}
        enableOverDrag={false}>
        <Header>
          <HeaderLeft>
            <Icons.PinIcon color={GlobalColor.Orange[3]} />
            <Title>{nickname ? nickname : '사용자'}님만을 위한 코스</Title>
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
          estimatedItemSize={128}
        />
      </BottomSheet>
      {/* <View
        style={{
          position: 'absolute',
          top: 0,
          height: ANDROID_STATUS_BAR_HEIGHT,
          width: WINDOW_WIDTH,
          backgroundColor: 'red',
        }}
      /> */}
    </>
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
=======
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
>>>>>>> 07b0382 (feat: 서버개발)
