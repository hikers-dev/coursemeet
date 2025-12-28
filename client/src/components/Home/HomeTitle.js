import {useRef, useState} from 'react';
import {Image, InteractionManager, Pressable, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import styled from 'styled-components/native';
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

import {Text7Bold, Title} from '../GlobalComponents';
import {bottomTabs, GLOBAL_COLOR} from '@constants';
import Icons from '../../../assets/svg';

import FilterModal from './FilterModal';

export default function HomeTitle() {
  const navigation = useNavigation();
  const filterButtonRef = useRef(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filterStartPosition, setFilterStartPosition] = useState({x: 0, y: 0});
  const isOpenAnim = useSharedValue(0);

  const animRotate = useAnimatedStyle(() => {
    return {
      transform: [
        {rotate: `${interpolate(isOpenAnim.value, [0, 1], [0, 180])}deg`},
      ],
    };
  });

  const handleFilterPress = () => {
    isOpenAnim.value = withSpring(1, {
      stiffness: 300,
      damping: 20,
    });
    filterButtonRef.current.measure((x, y, width, height, screenX, screenY) => {
      setFilterStartPosition({
        x: screenX + width / 2,
        y: screenY + height,
      });
    });
    setIsFilterOpen(true);
  };

  const onFilterDismiss = () => {
    setIsFilterOpen(false);
    isOpenAnim.value = withSpring(0, {
      stiffness: 300,
      damping: 20,
    });
  };

  const handleNotificationPress = () => {
    console.log('[HomeTitle] 알림');
  };

  const handleProfilePress = () => {
    navigation.navigate(bottomTabs.PROFILE);
  };

  const titleComponent = (
    <>
      <Image
        source={require('@assets/images/RunningIcon.png')}
        style={{width: 36, height: 36}}
      />
      <Pressable
        onPress={handleFilterPress}
        style={{flexDirection: 'row', alignItems: 'center', gap: 4}}>
        <TitleText>코스밋</TitleText>
        <Animated.View ref={filterButtonRef} style={animRotate}>
          <Icons.ArrowIcon size={24} color={GLOBAL_COLOR.GRAY[130]} />
        </Animated.View>
      </Pressable>
    </>
  );

  const titleButtons = [
    // <Pressable onPress={handleNotificationPress}>
    //   <Icons.NotificationIcon size={24} color={GLOBAL_COLOR.GRAY[130]} redDot />
    // </Pressable>,
    <Pressable onPress={handleProfilePress}>
      <View
        style={{
          width: 24,
          height: 24,
          borderRadius: 12,
          backgroundColor: GLOBAL_COLOR.GRAY[30],
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <Icons.SingleUserIcon size={20} color={GLOBAL_COLOR.GRAY[50]} />
      </View>
    </Pressable>,
  ];

  return (
    <>
      <Title goBack={false} title={titleComponent} buttons={titleButtons} />
      <FilterModal
        isFilterOpen={isFilterOpen}
        position={filterStartPosition}
        onDismiss={onFilterDismiss}
      />
    </>
  );
}

const TitleText = styled(Text7Bold)`
  color: ${GLOBAL_COLOR.ORANGE[1]};
  font-size: 24px;
`;
