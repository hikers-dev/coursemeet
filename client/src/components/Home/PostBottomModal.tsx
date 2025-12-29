import {forwardRef, useState} from 'react';
import {Alert, ColorValue, Pressable, Text} from 'react-native';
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

import {Text5Medium} from '@components/GlobalComponents';
import {GLOBAL_COLOR} from '@constants';
import Icons from '@assets/svg';
import {delPost, delPostComment} from '@src/api/databaseApiController';
import {useHomeStore} from '@src/store/useHomeStore';
import useConfirmModal from '@src/hooks/useConfirmModal';
import {useNavigation} from '@react-navigation/native';
import {useProfileNavigation} from '@src/hooks/useProfileNavigation';

// TODO: commentdelcallback 사용하지 않게 바꾸기

export const PostBottomModal = forwardRef(
  (
    {
      props,
    }: {
      props: {
        option: {isOwn: boolean; type: '게시글' | '댓글'};
        id: number;
        userId: number;
        commentdelcallback?: () => void;
      };
    },
    ref: React.ForwardedRef<BottomSheetModal>,
  ) => {
    const bottomSheetRef = ref as React.RefObject<BottomSheetModal>;
    const isModalOpen = useSharedValue(0);
    const updateFeedData = useHomeStore(state => state.updateFeedData);
    const navigation = useNavigation();
    const {goToOtherProfile} = useProfileNavigation();
    // TODO: 커스텀 모달 적용
    const {openModal, modalComponent} = useConfirmModal();

    const {option, id, userId} = props;

    const backgroundAnimColor = useAnimatedStyle(() => {
      const colorValue = interpolateColor(
        isModalOpen.value,
        [0, 1],
        ['rgba(0, 0, 0, 0)', 'rgba(0, 0, 0, 0.4)'],
      );
      return {
        backgroundColor: colorValue,
      };
    });

    const onDismiss = () => {
      isModalOpen.value = withTiming(0, {
        duration: 150,
      });
      bottomSheetRef.current?.dismiss();
    };

    const handleProfileView = () => {
      console.log('유저 프로필 보기');
      goToOtherProfile(userId);
      onDismiss();
    };

    const handlePostDelete = async () => {
      console.log('게시물 삭제 id: ', id);

      try {
        await delPost(id);
        Alert.alert('알림', '게시물이 성공적으로 삭제되었습니다.', [
          {text: '확인'},
        ]);
        // openModal({
        //   title: '알림',
        //   description: '게시물이 성공적으로 삭제되었습니다.',
        //   confirm: {
        //     text: '확인',
        //     onConfirm: () => {},
        //   },
        // });

        // is it ok??
        if (navigation.canGoBack()) navigation.goBack();

        updateFeedData();
      } catch (error) {
        console.error('게시물 삭제 중 오류:', error);
        Alert.alert('오류', '게시물 삭제에 실패했습니다.', [{text: '확인'}]);
      }

      onDismiss();
    };

    const handlePostEdit = () => {
      console.log('게시물 수정');
      onDismiss();
    };

    const handleCommentDelete = async () => {
      console.log('댓글 삭제');

      try {
        await delPostComment(id);
        Alert.alert('알림', '댓글이 성공적으로 삭제되었습니다.', [
          {text: '확인'},
        ]);

        props.commentdelcallback?.();
      } catch (error) {
        console.error('댓글 삭제 중 오류:', error);
        Alert.alert('오류', '댓글 삭제에 실패했습니다.', [{text: '확인'}]);
      }

      onDismiss();
    };

    const ContentItem = ({
      text,
      textColor,
      icon,
      onPress,
    }: {
      text: string;
      textColor?: ColorValue;
      icon?: JSX.Element;
      onPress: () => void;
    }) => {
      const isPressedIn = useSharedValue(0);

      const buttonAnimColor = useAnimatedStyle(() => {
        const colorValue = interpolateColor(
          isPressedIn.value,
          [0, 1],
          ['rgba(0, 0, 0, 0)', 'rgba(0, 0, 0, 0.1)'],
        );
        return {
          backgroundColor: colorValue,
        };
      });

      return (
        <AnimatedPressable
          onPress={() => {
            onPress();
            onDismiss();
          }}
          onPressIn={() => {
            isPressedIn.value = 1;
          }}
          onPressOut={() => {
            isPressedIn.value = 0;
          }}
          style={buttonAnimColor}>
          {icon && icon}
          <Text5Medium style={{color: textColor || GLOBAL_COLOR.GRAY[100]}}>
            {text}
          </Text5Medium>
        </AnimatedPressable>
      );
    };

    return (
      <BottomSheetModalProvider>
        <BottomSheetModal
          ref={bottomSheetRef}
          handleIndicatorStyle={{
            backgroundColor: GLOBAL_COLOR.GRAY[50],
          }}
          backdropComponent={() => (
            <BackdropComponent
              style={backgroundAnimColor}
              onPress={onDismiss}
            />
          )}>
          <BottomSheetView
            style={{padding: 16, gap: 8, minHeight: 90}}
            onLayout={() => {
              isModalOpen.value = withTiming(1, {
                duration: 150,
              });
            }}>
            {/* <Text style={{backgroundColor: 'yellow'}}>DEBUG ALWAYS</Text> */}

            <ContentView>
              <ContentItem
                text="유저 프로필 보기"
                icon={<Icons.CircleUserIcon color={GLOBAL_COLOR.GRAY[100]} />}
                onPress={handleProfileView}
              />
            </ContentView>

            {option?.isOwn && (
              <ContentView>
                <ContentItem
                  text={`${option.type} 삭제`}
                  textColor={GLOBAL_COLOR.RED}
                  icon={<Icons.TrashIcon color={GLOBAL_COLOR.RED} />}
                  onPress={() => {
                    switch (option.type) {
                      case '게시글':
                        handlePostDelete();
                        return;
                      case '댓글':
                        handleCommentDelete();
                        return;
                      default:
                        console.log('unknown type', option.type);
                        return;
                    }
                  }}
                />
                {/* <ContentItem text="게시물 수정" onPress={handlePostEdit} /> */}
              </ContentView>
            )}
            {/* {modalComponent} */}
          </BottomSheetView>
        </BottomSheetModal>
      </BottomSheetModalProvider>
    );
  },
);

const BackdropComponent = styled(Animated.createAnimatedComponent(Pressable))`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
`;

const ContentView = styled.View`
  flex: 1;
  border-radius: 12px;
  background-color: ${GLOBAL_COLOR.GRAY[10]};
  overflow: hidden;
`;

const AnimatedPressable = styled(Animated.createAnimatedComponent(Pressable))`
  flex-direction: row;
  align-items: center;
  padding: 16px;
  gap: 16px;
`;
