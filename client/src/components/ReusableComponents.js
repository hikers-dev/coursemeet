<<<<<<< HEAD
import {forwardRef, Fragment, useCallback, useState} from 'react';
import {BackHandler, Modal, Pressable, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {Portal} from 'react-native-portalize';
import styled from 'styled-components/native';
import {
  BottomSheetModal,
  BottomSheetModalProvider,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import Animated, {
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import {Text5Medium, Text6SemiBold, Text7Bold} from './FontText';
import GlobalColor from '../GlobalColor';
import Icons from '../assets/svg';

/**
 * 코스 타입에 따른 배지 생성
 *
 * @param {'walking' | 'running' | 'hiking'} type 코스 타입
 * @returns {ViewComponent} 배지
 */
export const getModeBadge = (type, ICON_SIZE = 13, BADGE_SIZE = 18) => {
  const ICON_COLOR = GlobalColor.white;
  const badgeColor = {
    walking: '#A9BCD0',
    running: '#E07A5F',
    hiking: '#6A994E',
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
    case 'walking':
      return badgeCreator(
        type,
        <Icons.MapWalkingIcon size={ICON_SIZE} color={ICON_COLOR} />,
      );
    case 'running':
      return badgeCreator(
        type,
        <Icons.MapRunningIcon size={ICON_SIZE} color={ICON_COLOR} />,
      );
    case 'hiking':
      return badgeCreator(
        type,
        <Icons.MapClimbingIcon size={ICON_SIZE} color={ICON_COLOR} />,
      );
    default:
      return null;
  }
};

/**
 * 제목 컴포넌트
 *
 * @param {string} [title] 제목
 * @param {boolean} [goBack=true] 뒤로가기 버튼 유무
 * @param {ViewComponent} [titleComponent] 제목 컴포넌트
 * @param {ViewComponent[]} [buttons] 버튼 컴포넌트
 * @returns {ViewComponent} 제목 컴포넌트
 */
export const Title = ({
  title = null,
  goBack = true,
  titleComponent = null,
  buttons = null,
}) => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  const TitleComponent = () => (
    <TitleContainer style={{marginTop: insets.top}}>
      <Left>
        {goBack && (
          <Pressable onPress={() => navigation.goBack()}>
            <Icons.ArrowIcon size={20} color={'black'} rotate={90} />
          </Pressable>
        )}
        {title && <TitleText>{title}</TitleText>}
        {titleComponent && !title && titleComponent}
      </Left>
      <Right>
        {buttons &&
          buttons.map((item, index) => <Fragment key={index}>{item}</Fragment>)}
      </Right>
    </TitleContainer>
  );

  const TitleContainer = styled.View`
    padding: 20px 16px 12px 16px;
    /* border-bottom-color: #f2f4f6; */
    /* border-bottom-width: 1px; */
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  `;

  const Left = styled.View`
    flex: 1;
    flex-direction: row;
    align-items: center;
    gap: 8px;
  `;

  const Right = styled.View`
    flex-direction: row;
    align-items: center;
    justify-content: flex-end;
    gap: 8px;
  `;

  const TitleText = styled(Text7Bold)`
    font-size: 20px;
    color: ${GlobalColor.GrayScale[130]};
  `;

  return <TitleComponent />;
};

/**
 * idx에 따른 object(모드) 반환
 *
 * 산책 | 런닝 | 전체
 *
 * @param {1 | 2 | 3} idx 인덱스
 * @param {boolean} isColored 활성화 여부
 * @returns {Object} idx에 맞는 object
 */
export const getMode = (idx, isColored) => {
  const Modes = [
    {
      name: '산책',
      icon: (
        <Icons.MapWalkingIcon
          size={30}
          color={isColored ? GlobalColor.Orange[3] : GlobalColor.white}
        />
      ),
    },
    {
      name: '런닝',
      icon: (
        <Icons.MapRunningIcon
          size={30}
          color={isColored ? GlobalColor.Orange[3] : GlobalColor.white}
        />
      ),
    },
    // {
    //   name: '등산',
    //   icon: (
    //     <Icons.MapClimbingIcon
    //       size={30}
    //       color={isGreen ? GlobalColor.Orange[3] : GlobalColor.white}
    //     />
    //   ),
    // },
    {
      name: '전체',
      icon: (
        <Text6SemiBold
          style={{
            fontSize: 18,
            color: isColored ? GlobalColor.Orange[3] : GlobalColor.white,
          }}>
          ALL
        </Text6SemiBold>
      ),
    },
  ];

  return Modes[idx];
};

/**
 * 모드 선택 모달
 *
 * @param {BottomSheetModalRef} ref 모달 ref
 * @param {string} [title] 제목
 * @param {boolean} [containAll=true] 전체 포함 여부
 * @param {function} onSelected 선택된 인덱스 반환 함수
 * @returns {ViewComponent} 모드 선택 모달
 */
export const ModeSelectModal = forwardRef(
  ({title, containAll = true, onSelected}, ref) => {
    // TODO: onPressOut 동작안함 고칠방법 생각해야됨
    const isModalOpen = useSharedValue(false);
    const [tempModeIdx, setTempModeIdx] = useState(-1);
    const modeList = containAll ? [0, 1, 2] : [0, 1];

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

    // 배경 색 애니메이션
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

    // 모달 닫기
    const onDismiss = () => {
      isModalOpen.value = false;
      ref.current?.dismiss();
    };

    // 선택
    const handlePress = idx => {
      onSelected(idx);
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

    return (
      <Portal>
        <BottomSheetModalProvider>
          <BottomSheetModal
            ref={ref}
            handleIndicatorStyle={{
              backgroundColor: GlobalColor.GrayScale[50],
            }}
            enableOverDrag={false}
            enablePanDownToClose={false}
            backdropComponent={backDropComponent}
            enableBackdropDismiss={true}>
            <ModeSelectView onLayout={() => (isModalOpen.value = true)}>
              {title && <TitleText>{title}</TitleText>}

              {modeList.map(idx => (
                <ModeSelectItem
                  key={idx}
                  style={{
                    backgroundColor:
                      idx === tempModeIdx
                        ? GlobalColor.Orange[3]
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
                          : GlobalColor.Orange[3],
                    }}>
                    {getMode(idx, idx === tempModeIdx).name}
                  </ModeSelectItemText>
                </ModeSelectItem>
              ))}
            </ModeSelectView>
          </BottomSheetModal>
        </BottomSheetModalProvider>
      </Portal>
    );
  },
);

/**
 * 확인 모달
 *
 * @param {boolean} visible 모달 표시 여부
 * @param {string} [title] 제목
 * @param {string} description 설명
 * @param {function} onConfirm 확인 버튼 핸들러
 * @param {function} onCancel 취소 버튼 핸들러
 * @param {string} [cancelText] 취소 버튼 텍스트
 * @param {string} [confirmText] 확인 버튼 텍스트
 * @param {string} [cancelColor] 취소 버튼 색상
 * @param {string} [confirmColor] 확인 버튼 색상
 * @param {ViewComponent} [cancelButton] 커스텀 취소 버튼
 * @param {ViewComponent} [confirmButton] 커스텀 확인 버튼
 * @param {number} [radius] 모달 둥근 모서리
 * @returns {ViewComponent} 확인 모달
 */
export const ConfirmModal = ({
  visible,
  title = '',
  description,
  onConfirm,
  onCancel,
  cancelText = '취소',
  confirmText = '확인',
  cancelColor = GlobalColor.white,
  confirmColor = GlobalColor.red,
  cancelButton = null,
  confirmButton = null,
  radius = 16,
}) => {
  const Backdrop = styled.Pressable`
    flex: 1;
    background-color: rgba(0, 0, 0, 0.4);
    justify-content: center;
    align-items: center;
  `;

  const ModalBox = styled.View`
    width: 80%;
    background-color: ${GlobalColor.white};
    border-radius: ${radius}px;
    padding: 20px 30px;
    elevation: 5;
  `;

  const Title = styled(Text6SemiBold)`
    font-size: 18px;
    margin-bottom: 10px;
    text-align: center;
  `;

  const Description = styled(Text5Medium)`
    font-size: 15px;
    color: ${GlobalColor.GrayScale[110]};
    text-align: center;
    margin-bottom: 28px;
  `;

  const ButtonRow = styled.View`
    flex-direction: row;
    justify-content: space-between;
    gap: 20px;
  `;

  const CancelButton = cancelButton
    ? cancelButton
    : styled.TouchableOpacity`
        flex: 1;
        padding: 10px;
        border-radius: 6px;
        background-color: ${cancelColor};
        border-width: 1px;
        border-color: ${GlobalColor.GrayScale[60]};
      `;

  const ConfirmButton = confirmButton
    ? confirmButton
    : styled.TouchableOpacity`
        flex: 1;
        padding: 10px;
        border-radius: 6px;
        background-color: ${confirmColor};
      `;

  const CancelButtonText = styled(Text6SemiBold)`
    color: ${GlobalColor.GrayScale[100]};
    font-size: 15px;
    text-align: center;
  `;

  const ConfirmButtonText = styled(Text7Bold)`
    color: ${GlobalColor.white};
    font-size: 15px;
    text-align: center;
  `;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent>
      <Backdrop onPress={onCancel}>
        <ModalBox>
          {title && <Title>{title}</Title>}
          <Description>{description}</Description>
          <ButtonRow>
            <CancelButton onPress={onCancel}>
              <CancelButtonText>{cancelText}</CancelButtonText>
            </CancelButton>
            <ConfirmButton onPress={onConfirm}>
              <ConfirmButtonText>{confirmText}</ConfirmButtonText>
            </ConfirmButton>
          </ButtonRow>
        </ModalBox>
      </Backdrop>
    </Modal>
  );
};
=======
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {BackHandler, Modal, Pressable, View} from 'react-native';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import styled from 'styled-components/native';

import GlobalColor from '../GlobalColor';
import {Text5Medium, Text6SemiBold, Text7Bold} from './FontText';
import Icons from '../assets/svg';
import {forwardRef, useCallback, useState} from 'react';
import {
  BottomSheetModal,
  BottomSheetModalProvider,
  BottomSheetView,
  useBottomSheetModal,
} from '@gorhom/bottom-sheet';
import Animated, {
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import {Portal} from 'react-native-portalize';

/**
 * 코스 타입에 따른 배지 생성
 *
 * @param {'walking' | 'running' | 'hiking'} type 코스 타입
 * @returns {ViewComponent} 배지
 */
export const getModeBadge = (type, ICON_SIZE = 13, BADGE_SIZE = 18) => {
  const ICON_COLOR = GlobalColor.white;
  const badgeColor = {
    walking: '#A9BCD0',
    running: '#E07A5F',
    hiking: '#6A994E',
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
    case 'walking':
      return badgeCreator(
        type,
        <Icons.MapWalkingIcon size={ICON_SIZE} color={ICON_COLOR} />,
      );
    case 'running':
      return badgeCreator(
        type,
        <Icons.MapRunningIcon size={ICON_SIZE} color={ICON_COLOR} />,
      );
    case 'hiking':
      return badgeCreator(
        type,
        <Icons.MapClimbingIcon size={ICON_SIZE} color={ICON_COLOR} />,
      );
    default:
      return null;
  }
};

/**
 * 제목 컴포넌트
 *
 * @param {string} title 제목
 * @param {boolean} [goBack=true] 뒤로가기 버튼 유무
 * @returns {ViewComponent} 제목 컴포넌트
 */
export const Title = ({title, goBack = true}) => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  const TitleComponent = () => (
    <TitleContainer style={{marginTop: insets.top}}>
      {goBack && (
        <Pressable onPress={() => navigation.goBack()}>
          <Icons.ArrowIcon size={20} color={'black'} rotate={90} />
        </Pressable>
      )}
      <TitleText>{title}</TitleText>
    </TitleContainer>
  );

  const TitleContainer = styled.View`
    padding: 12px;
    padding-top: 20px;
    gap: 8px;
    /* border-bottom-color: #f2f4f6; */
    /* border-bottom-width: 1px; */
    flex-direction: row;
    align-items: center;
  `;

  const TitleText = styled(Text7Bold)`
    font-size: 20px;
    color: ${GlobalColor.GrayScale[130]};
  `;

  return <TitleComponent />;
};

/**
 * idx에 따른 object(모드) 반환
 *
 * 산책 | 런닝 | 전체
 *
 * @param {1 | 2 | 3} idx 인덱스
 * @param {boolean} isGreen 활성화 여부
 * @returns {Object} idx에 맞는 object
 */
export const getMode = (idx, isGreen) => {
  const Modes = [
    {
      name: '산책',
      icon: (
        <Icons.MapWalkingIcon
          size={30}
          color={isGreen ? GlobalColor.Main[70] : GlobalColor.white}
        />
      ),
    },
    {
      name: '런닝',
      icon: (
        <Icons.MapRunningIcon
          size={30}
          color={isGreen ? GlobalColor.Main[70] : GlobalColor.white}
        />
      ),
    },
    // {
    //   name: '등산',
    //   icon: (
    //     <Icons.MapClimbingIcon
    //       size={30}
    //       color={isGreen ? GlobalColor.Main[70] : GlobalColor.white}
    //     />
    //   ),
    // },
    {
      name: '전체',
      icon: (
        <Text6SemiBold
          style={{
            fontSize: 18,
            color: isGreen ? GlobalColor.Main[70] : GlobalColor.white,
          }}>
          ALL
        </Text6SemiBold>
      ),
    },
  ];

  return Modes[idx];
};

/**
 * 모드 선택 모달
 *
 * @param {BottomSheetModalRef} ref 모달 ref
 * @param {string} [title] 제목
 * @param {boolean} [containAll=true] 전체 포함 여부
 * @param {function} onSelected 선택된 인덱스 반환 함수
 * @returns {ViewComponent} 모드 선택 모달
 */
export const ModeSelectModal = forwardRef(
  ({title, containAll = true, onSelected}, ref) => {
    // TODO: onPressOut 동작안함 고칠방법 생각해야됨
    const isModalOpen = useSharedValue(false);
    const [tempModeIdx, setTempModeIdx] = useState(-1);
    const modeList = containAll ? [0, 1, 2] : [0, 1];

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

    // 배경 색 애니메이션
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

    // 모달 닫기
    const onDismiss = () => {
      isModalOpen.value = false;
      ref.current?.dismiss();
    };

    // 선택
    const handlePress = idx => {
      onSelected(idx);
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

    return (
      <Portal>
        <BottomSheetModalProvider>
          <BottomSheetModal
            ref={ref}
            handleIndicatorStyle={{
              backgroundColor: GlobalColor.GrayScale[50],
            }}
            enableOverDrag={false}
            enablePanDownToClose={false}
            backdropComponent={backDropComponent}
            enableBackdropDismiss={true}>
            <ModeSelectView onLayout={() => (isModalOpen.value = true)}>
              {title && <TitleText>{title}</TitleText>}

              {modeList.map(idx => (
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
          </BottomSheetModal>
        </BottomSheetModalProvider>
      </Portal>
    );
  },
);

/**
 * 확인 모달
 *
 * @param {boolean} visible 모달 표시 여부
 * @param {string} [title] 제목
 * @param {string} description 설명
 * @param {function} onConfirm 확인 버튼 핸들러
 * @param {function} onCancel 취소 버튼 핸들러
 * @param {string} [cancelText] 취소 버튼 텍스트
 * @param {string} [confirmText] 확인 버튼 텍스트
 * @param {string} [cancelColor] 취소 버튼 색상
 * @param {string} [confirmColor] 확인 버튼 색상
 * @param {ViewComponent} [cancelButton] 커스텀 취소 버튼
 * @param {ViewComponent} [confirmButton] 커스텀 확인 버튼
 * @param {number} [radius] 모달 둥근 모서리
 * @returns {ViewComponent} 확인 모달
 */
export const ConfirmModal = ({
  visible,
  title = '',
  description,
  onConfirm,
  onCancel,
  cancelText = '취소',
  confirmText = '확인',
  cancelColor = GlobalColor.white,
  confirmColor = GlobalColor.red,
  cancelButton = null,
  confirmButton = null,
  radius = 16,
}) => {
  const Backdrop = styled.Pressable`
    flex: 1;
    background-color: rgba(0, 0, 0, 0.4);
    justify-content: center;
    align-items: center;
  `;

  const ModalBox = styled.View`
    width: 80%;
    background-color: ${GlobalColor.white};
    border-radius: ${radius}px;
    padding: 20px 30px;
    elevation: 5;
  `;

  const Title = styled(Text6SemiBold)`
    font-size: 18px;
    margin-bottom: 10px;
    text-align: center;
  `;

  const Description = styled(Text5Medium)`
    font-size: 15px;
    color: ${GlobalColor.GrayScale[110]};
    text-align: center;
    margin-bottom: 28px;
  `;

  const ButtonRow = styled.View`
    flex-direction: row;
    justify-content: space-between;
    gap: 20px;
  `;

  const CancelButton = cancelButton
    ? cancelButton
    : styled.TouchableOpacity`
        flex: 1;
        padding: 10px;
        border-radius: 6px;
        background-color: ${cancelColor};
        border-width: 1px;
        border-color: ${GlobalColor.GrayScale[60]};
      `;

  const ConfirmButton = confirmButton
    ? confirmButton
    : styled.TouchableOpacity`
        flex: 1;
        padding: 10px;
        border-radius: 6px;
        background-color: ${confirmColor};
      `;

  const CancelButtonText = styled(Text6SemiBold)`
    color: ${GlobalColor.GrayScale[100]};
    font-size: 15px;
    text-align: center;
  `;

  const ConfirmButtonText = styled(Text7Bold)`
    color: ${GlobalColor.white};
    font-size: 15px;
    text-align: center;
  `;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent>
      <Backdrop onPress={onCancel}>
        <ModalBox>
          {title && <Title>{title}</Title>}
          <Description>{description}</Description>
          <ButtonRow>
            <CancelButton onPress={onCancel}>
              <CancelButtonText>{cancelText}</CancelButtonText>
            </CancelButton>
            <ConfirmButton onPress={onConfirm}>
              <ConfirmButtonText>{confirmText}</ConfirmButtonText>
            </ConfirmButton>
          </ButtonRow>
        </ModalBox>
      </Backdrop>
    </Modal>
  );
};
>>>>>>> 07b0382 (feat: 서버개발)
