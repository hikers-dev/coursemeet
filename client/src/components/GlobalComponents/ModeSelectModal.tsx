import React, {forwardRef, useCallback, useState} from 'react';
import {useFocusEffect} from '@react-navigation/native';
import {BackHandler, Pressable} from 'react-native';
import {Portal} from 'react-native-portalize';
import styled from 'styled-components/native';
import Animated, {
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import {
  BottomSheetModal,
  BottomSheetModalProvider,
  BottomSheetView,
} from '@gorhom/bottom-sheet';

import GlobalColor from '@src/constants/globalColor';
import {Text7Bold} from './FontText';
import {getMode} from '@src/utils/getMode';
import {EXERCISE_MODE, ExerciseType} from '@src/constants/constants';

interface ModeSelectModalProps {
  // 제목
  title: string;
  // 전체 포함 여부
  containAll: boolean;
  // 선택된 인덱스 반환 함수
  onSelected: (type: ExerciseType) => void;
}

/**
 * 모드 선택 모달
 */
export const ModeSelectModal = forwardRef(
  (
    {title, containAll = true, onSelected}: ModeSelectModalProps,
    ref: React.ForwardedRef<BottomSheetModal>,
  ) => {
    const isModalOpen = useSharedValue(1);
    const modeList = containAll
      ? [EXERCISE_MODE.WALKING, EXERCISE_MODE.RUNNING, EXERCISE_MODE.ALL]
      : [EXERCISE_MODE.WALKING, EXERCISE_MODE.RUNNING];

    // 뒤로가기 버튼으로 모달 닫기
    useFocusEffect(
      // useFocusEffect: 해당화면 == 지도 화면 전체를 말함. 모달이 열리지 않은 상태도 포함
      useCallback(() => {
        const backAction = () => {
          onDismiss();
          return true;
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

    // 배경 색 애니메이션
    const backgroundAnimColor = useAnimatedStyle(() => {
      const colorValue = interpolateColor(
        isModalOpen.value,
        [0, 1],
        ['rgba(0, 0, 0, 0)', 'rgba(0, 0, 0, 0.4)'],
      );
      return {
        backgroundColor: withTiming(colorValue, {
          duration: 150,
        }),
      };
    });

    // 모달 닫기
    const onDismiss = () => {
      isModalOpen.value = 0;
      ref.current?.dismiss();
    };

    // 선택
    const handlePress = (type: ExerciseType) => {
      onSelected(type);
      onDismiss();
    };

    // 배경 컴포넌트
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

    // styles
    const ModeSelectView = styled(BottomSheetView)`
      flex: 1;
      padding: 8px;
      align-items: center;
      gap: 10px;
    `;

    const TitleText = styled(Text7Bold)`
      font-size: 18px;
      color: ${GlobalColor.GRAY[110]};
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

    const ModeSelectButton = ({type}: {type: ExerciseType}) => {
      const [isHighlighted, setIsHighlighted] = useState(false);

      return (
        <ModeSelectItem
          style={{
            backgroundColor: isHighlighted
              ? GlobalColor.ORANGE[3]
              : GlobalColor.WHITE,
          }}
          onPressIn={() => setIsHighlighted(true)}
          onPressOut={() => setIsHighlighted(false)}
          onPress={() => handlePress(type)}>
          {getMode(type, !isHighlighted)?.icon}
          <ModeSelectItemText
            style={{
              color: isHighlighted ? GlobalColor.WHITE : GlobalColor.ORANGE[3],
            }}>
            {getMode(type, isHighlighted)?.name}
          </ModeSelectItemText>
        </ModeSelectItem>
      );
    };

    return (
      <Portal>
        <BottomSheetModalProvider>
          <BottomSheetModal
            ref={ref}
            handleIndicatorStyle={{
              backgroundColor: GlobalColor.GRAY[50],
            }}
            enableOverDrag={false}
            enablePanDownToClose={false}
            backdropComponent={backDropComponent}>
            <ModeSelectView onLayout={() => (isModalOpen.value = 1)}>
              {title && <TitleText>{title}</TitleText>}

              {modeList.map((type, idx) => (
                <ModeSelectButton key={idx} type={type} />
              ))}
            </ModeSelectView>
          </BottomSheetModal>
        </BottomSheetModalProvider>
      </Portal>
    );
  },
);
