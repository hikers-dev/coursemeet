import {useEffect, useState} from 'react';
import {Modal, Pressable, View} from 'react-native';
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import styled from 'styled-components/native';

import GlobalColor from '../../GlobalColor';
import {Text5Medium} from '../FontText';
import Icons from '../../../assets/svg';

export default function FilterModal({isFilterOpen, setIsFilterOpen}) {
  const [tempFilterIdx, setTempFilterIdx] = useState(-1);
  const isOpenAnim = useSharedValue(false);

  useEffect(() => {
    if (isFilterOpen) isOpenAnim.value = true;
  }, [isFilterOpen]);

  const animModal = useAnimatedStyle(() => {
    const heightValue = interpolate(isOpenAnim.value, [false, true], [0, 96]);
    const height = withTiming(heightValue, {
      duration: 200,
    });

    return {
      height,
    };
  });

  const dismissModal = () => {
    setIsFilterOpen(false);
    isOpenAnim.value = false;
  };

  const handlePressFeed = () => {
    console.log('피드');
    dismissModal();
  };

  const handlePressMyPost = () => {
    console.log('내 게시물');
    dismissModal();
  };

  return (
    <Modal visible={isFilterOpen} transparent>
      <Pressable onPress={dismissModal} style={{flex: 1}}>
        <ModalContent style={animModal}>
          <ContentItem
            onPress={handlePressFeed}
            style={{
              backgroundColor:
                tempFilterIdx === 0 ? GlobalColor.Orange[1] : 'transparent',
            }}
            onPressIn={() => setTempFilterIdx(0)}
            onPressOut={() => setTempFilterIdx(-1)}>
            <Icons.FilterFlameIcon selected={tempFilterIdx === 0} />
            <ItemText
              style={{
                color:
                  tempFilterIdx === 0
                    ? GlobalColor.white
                    : GlobalColor.GrayScale[100],
              }}>
              피드
            </ItemText>
          </ContentItem>

          <View
            style={{
              backgroundColor: GlobalColor.GrayScale.border,
              height: 1,
              marginHorizontal: 12,
            }}
          />

          <ContentItem
            onPress={handlePressMyPost}
            style={{
              backgroundColor:
                tempFilterIdx === 1 ? GlobalColor.Orange[1] : 'transparent',
            }}
            onPressIn={() => setTempFilterIdx(1)}
            onPressOut={() => setTempFilterIdx(-1)}>
            <Icons.FilterWriteIcon selected={tempFilterIdx === 1} />
            <ItemText
              style={{
                color:
                  tempFilterIdx === 1
                    ? GlobalColor.white
                    : GlobalColor.GrayScale[100],
              }}>
              내 게시물
            </ItemText>
          </ContentItem>
        </ModalContent>
      </Pressable>
    </Modal>
  );
}

const ModalContent = styled(Animated.View)`
  background-color: white;
  position: absolute;
  top: 70px;
  left: 50px;
  padding: 2px;
  border-width: 1px;
  border-color: ${GlobalColor.GrayScale.border};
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
  color: ${GlobalColor.GrayScale[100]};
  font-size: 16px;
`;
