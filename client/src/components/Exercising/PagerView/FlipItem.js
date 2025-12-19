import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import styled from 'styled-components/native';

import {Text6SemiBold, Text7Bold} from '../../GlobalComponents/FontText';
import GlobalColor from '../../../constants/globalColor';
import {View} from 'react-native';

export default function FlipItem({item1, item2}) {
  const isFlipped = useSharedValue(false);

  const frontAnimatedStyle = useAnimatedStyle(() => {
    const spinValue = interpolate(isFlipped.value, [false, true], [0, 180]);
    const rotateValue = withTiming(`${spinValue}deg`, {
      duration: 200,
    });

    return {
      transform: [
        {
          rotateY: rotateValue,
        },
      ],
    };
  });

  const backAnimatedStyle = useAnimatedStyle(() => {
    const spinValue = interpolate(isFlipped.value, [false, true], [180, 360]);
    const rotateValue = withTiming(`${spinValue}deg`, {
      duration: 200,
    });

    return {
      transform: [
        {
          rotateY: rotateValue,
        },
      ],
    };
  });

  const Item = item => {
    return (
      <>
        <TopItemText>{item.value}</TopItemText>
        <InfoText>{item.text}</InfoText>
      </>
    );
  };

  const pressHandler = () => {
    if (item1.text === item2.text) return;
    isFlipped.value = !isFlipped.value;
  };

  return (
    <Container onPress={pressHandler}>
      <Front style={frontAnimatedStyle}>{Item(item1)}</Front>
      <Back style={backAnimatedStyle}>{Item(item2)}</Back>
    </Container>
  );
}

const Container = styled.Pressable`
  flex: 1;
  align-items: center;
  justify-content: center;
`;

const Front = styled(Animated.View)`
  position: absolute;
  width: 100%;
  z-index: 1;
  align-items: center;
  justify-content: center;
  backface-visibility: hidden;
`;

const Back = styled(Animated.View)`
  width: 100%;
  z-index: 2;
  align-items: center;
  justify-content: center;
  backface-visibility: hidden;
`;

const TopItemText = styled(Text7Bold)`
  color: ${GlobalColor.GRAY[130]};
  font-size: 20px;
`;
const InfoText = styled(Text6SemiBold)`
  color: ${GlobalColor.GRAY[90]};
  font-size: 16px;
`;
