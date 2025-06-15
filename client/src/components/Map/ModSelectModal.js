import {useCallback, useEffect} from 'react';
import {BackHandler, Pressable} from 'react-native';
import styled from 'styled-components/native';
import {
  BottomSheetModal,
  BottomSheetModalProvider,
  BottomSheetView,
} from '@gorhom/bottom-sheet';

import {useMapContext} from '../../contexts/MapContext';
import GlobalColor from '../../GlobalColor';
import {Text7Bold} from '../../components/FontText';
import {useFocusEffect} from '@react-navigation/native';
import Animated, {
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import {getCourses} from '../../api/DatabaseApiController';

// TODO: 모달이 Navigation보다 앞으로 오게 (덮이게)

export default function ModSelectModal() {
  const {
    getMode,
    modeIdx,
    setModeIdx,
    tempModeIdx,
    setTempModeIdx,
    modeSelectRef,
    setCourses,
  } = useMapContext();
  const isModalOpen = useSharedValue(false);

  // 뒤로가기 버튼으로 모달 닫기
  useFocusEffect(
    // useFocusEffect: 해당화면 == 지도 화면 전체를 말함. 모달이 열리지 않은 상태도 포함
    useCallback(() => {
      const backAction = () => {
        onDismiss();
        // return true;
      };

      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        backAction,
      );

      return () => {
        backHandler.remove();
      };
    }, []),
  );

  const backgroundAnimColor = useAnimatedStyle(() => {
    const colorValue = interpolateColor(
      isModalOpen.value,
      [false, true],
      ['rgba(0, 0, 0, 0)', 'rgba(0, 0, 0, 0.4)'],
    );
    return {
      backgroundColor: withTiming(colorValue, {
        duration: 150,
      }),
    };
  });

  const onDismiss = () => {
    isModalOpen.value = false;
    modeSelectRef.current?.dismiss();
  };

  const handlePress = idx => {
    onDismiss();
    if (idx !== modeIdx) {
      getCourses(['walking', 'running', 'hiking', undefined][idx])
        .then(res => setCourses(res.data))
        .catch(err => console.log(`[ModSelectModal] ${err}`));
      setModeIdx(idx);
    }
  };

  const backDropComponent = () => {
    return (
      <Animated.View
        style={[
          {
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
          },
          backgroundAnimColor,
        ]}>
        <Pressable
          style={{
            flex: 1,
          }}
          onPress={onDismiss}
        />
      </Animated.View>
    );
  };

  return (
    <BottomSheetModalProvider>
      <ModeSelect
        ref={modeSelectRef}
        handleIndicatorStyle={{
          backgroundColor: GlobalColor.GrayScale[50],
        }}
        enableOverDrag={false}
        enablePanDownToClose={false}
        backdropComponent={backDropComponent}
        enableBackdropDismiss={true}>
        <ModeSelectView onLayout={() => (isModalOpen.value = true)}>
          <TitleText>운동 종류 선택</TitleText>

          {[0, 1, 2, 3].map(idx => (
            <ModeSelectItem
              key={idx}
              style={{
                backgroundColor:
                  idx === tempModeIdx
                    ? GlobalColor.Main[70]
                    : GlobalColor.white,
              }}
              onPressIn={() => setTempModeIdx(idx)}
              onPressOut={() => setTempModeIdx(-1)}
              onPress={() => handlePress(idx)}>
              {getMode(idx, idx !== tempModeIdx).icon}
              <ModeSelectItemText
                style={{
                  color:
                    idx === tempModeIdx
                      ? GlobalColor.white
                      : GlobalColor.Main[70],
                }}>
                {getMode(idx, idx === tempModeIdx).name}
              </ModeSelectItemText>
            </ModeSelectItem>
          ))}
        </ModeSelectView>
      </ModeSelect>
    </BottomSheetModalProvider>
  );
}

const ModeSelect = styled(BottomSheetModal)``;
const ModeSelectView = styled(BottomSheetView)`
  flex: 1;
  padding: 8px;
  align-items: center;
  gap: 10px;
`;

const TitleText = styled(Text7Bold)`
  font-size: 18px;
  color: ${GlobalColor.GrayScale[110]};
`;

const ModeSelectItem = styled.Pressable`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  width: 100%;
  padding: 9px;
  gap: 8px;
`;

const ModeSelectItemText = styled(Text7Bold)`
  font-size: 16px;
`;
