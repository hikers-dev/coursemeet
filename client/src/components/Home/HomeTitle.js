import {useEffect, useState} from 'react';
import {Image, Pressable, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import styled from 'styled-components/native';

import {BottomTabs} from '../../constants/ScreenNames';
import GlobalColor from '../../GlobalColor';
import {Title} from '../ReusableComponents';
import {Text7Bold} from '../FontText';
import Icons from '../../assets/svg';
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

import FilterModal from './FilterModal';

export default function HomeTitle() {
  const navigation = useNavigation();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const isOpenAnim = useSharedValue(false);

  useEffect(() => {
    if (!isFilterOpen) isOpenAnim.value = false;
  }, [isFilterOpen]);

  const animRotate = useAnimatedStyle(() => {
    const rotateValue = interpolate(isOpenAnim.value, [false, true], [0, 180]);
    const rotate = withSpring(`${rotateValue}deg`, {
      stiffness: 300,
      damping: 17,
    });

    return {
      transform: [{rotate}],
    };
  });

  const handleFilterPress = () => {
    isOpenAnim.value = true;
    setIsFilterOpen(true);
  };

  const handleNotificationPress = () => {
    console.log('[HomeTitle] 알림');
  };

  const handleProfilePress = () => {
    navigation.navigate(BottomTabs.PROFILE);
  };

  const titleComponent = (
    <>
      <Image
        source={require('../../assets/images/RunningIcon.png')}
        style={{width: 36, height: 36}}
      />
      <Pressable
        onPress={handleFilterPress}
        style={{flexDirection: 'row', alignItems: 'center', gap: 4}}>
        <TitleText>코스밋</TitleText>
        <Animated.View style={animRotate}>
          <Icons.ArrowIcon size={24} color={GlobalColor.GrayScale[130]} />
        </Animated.View>
      </Pressable>
    </>
  );

  const titleButtons = [
    <Pressable onPress={handleNotificationPress}>
      <Icons.NotificationIcon
        size={24}
        color={GlobalColor.GrayScale[130]}
        redDot
      />
    </Pressable>,
    <Pressable onPress={handleProfilePress}>
      <View
        style={{
          width: 24,
          height: 24,
          borderRadius: 12,
          backgroundColor: GlobalColor.GrayScale[30],
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <Icons.SingleUserIcon size={20} color={GlobalColor.GrayScale[50]} />
      </View>
    </Pressable>,
  ];

  return (
    <>
      <Title
        goBack={false}
        titleComponent={titleComponent}
        buttons={titleButtons}
      />
      <FilterModal
        isFilterOpen={isFilterOpen}
        setIsFilterOpen={setIsFilterOpen}
      />
    </>
  );
}

const TitleText = styled(Text7Bold)`
  color: ${GlobalColor.Orange[1]};
  font-size: 24px;
`;
