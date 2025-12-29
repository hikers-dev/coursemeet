import {useState} from 'react';
import {Modal, Pressable, View} from 'react-native';
import styled from 'styled-components/native';
import {Portal} from 'react-native-portalize';
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import {Text5Medium} from '@components/GlobalComponents';
import {filterType, useHomeStore} from '@src/store/useHomeStore';
import {GLOBAL_COLOR} from '@constants';
import Icons from '@assets/svg';

const MODAL_WIDTH = 130;

export default function FilterModal({
  isFilterOpen,
  position,
  onDismiss,
}: {
  isFilterOpen: boolean;
  position: {x: number; y: number};
  onDismiss: () => void;
}) {
  const setCurrentFilter = useHomeStore(state => state.setCurrentFilter);
  const updateFeedData = useHomeStore(state => state.updateFeedData);
  const isOpenAnim = useSharedValue(0);

  const animModal = useAnimatedStyle(() => {
    const height = interpolate(isOpenAnim.value, [0, 1], [0, 96]);

    return {
      height,
    };
  });

  const dismissModal = () => {
    isOpenAnim.value = withTiming(0, {
      duration: 100,
    });
    onDismiss();
  };

  const handlePressButton = (filter: filterType) => {
    setCurrentFilter(filter);
    dismissModal();
    updateFeedData();
  };

  const ItemButton = ({
    onPress,
    Icon,
    text,
  }: {
    onPress: () => void;
    Icon: () => JSX.Element;
    text: string;
  }) => {
    const [isSelected, setIsSelected] = useState(false);

    return (
      <ContentItem
        onPress={onPress}
        style={{
          backgroundColor: isSelected ? GLOBAL_COLOR.ORANGE[1] : 'transparent',
        }}
        onPressIn={() => setIsSelected(true)}
        onPressOut={() => setIsSelected(false)}>
        <Icon selected={isSelected} />
        <ItemText
          style={{
            color: isSelected ? GLOBAL_COLOR.WHITE : GLOBAL_COLOR.GRAY[100],
          }}>
          {text}
        </ItemText>
      </ContentItem>
    );
  };

  return (
    <Portal>
      <Modal
        visible={isFilterOpen}
        onRequestClose={dismissModal}
        onShow={() =>
          (isOpenAnim.value = withTiming(1, {
            duration: 100,
          }))
        }
        transparent
        statusBarTranslucent>
        <Pressable
          onPress={dismissModal}
          style={{
            flex: 1,
          }}
        />

        <ModalContent
          style={[
            {left: position.x - MODAL_WIDTH / 2, top: position.y + 12},
            animModal,
          ]}>
          <ItemButton
            onPress={() => handlePressButton('feed')}
            Icon={Icons.FilterFlameIcon}
            text="피드"
          />

          <View
            style={{
              backgroundColor: GLOBAL_COLOR.GRAY.BORDER,
              height: 1,
              marginHorizontal: 12,
            }}
          />

          <ItemButton
            onPress={() => handlePressButton('myPost')}
            Icon={Icons.FilterWriteIcon}
            text="내 게시물"
          />
        </ModalContent>
      </Modal>
    </Portal>
  );
}

const ModalContent = styled(Animated.View)`
  background-color: white;
  position: absolute;
  width: ${MODAL_WIDTH}px;
  /* top: 70px; */
  /* left: 50px; */
  /* padding: 2px; */
  border-width: 1px;
  border-color: ${GLOBAL_COLOR.GRAY.BORDER};
  border-radius: 8px;
  overflow: hidden;
`;

const ContentItem = styled.Pressable`
  flex-direction: row;
  align-items: center;
  padding: 10px 12px;
  gap: 5px;
  border-radius: 8px;
`;

const ItemText = styled(Text5Medium)`
  color: ${GLOBAL_COLOR.GRAY[100]};
  font-size: 16px;
`;
