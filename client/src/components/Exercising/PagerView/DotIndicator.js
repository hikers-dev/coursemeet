<<<<<<< HEAD
import Animated, {
  interpolate,
  interpolateColor,
  useAnimatedStyle,
} from 'react-native-reanimated';
import styled from 'styled-components/native';

import GlobalColor from '../../../GlobalColor';

export default function DotIndicator({offset}) {
  const animatedDotStyle = useAnimatedStyle(() => {
    const translateXValue = interpolate(offset.value, [0, 1], [0, 26]);

    return {
      transform: [{translateX: translateXValue}],
    };
  });

  const colorTransform = useAnimatedStyle(() => {
    const colorValue = interpolateColor(
      offset.value,
      [0, 1],
      [GlobalColor.GrayScale[20], GlobalColor.GrayScale[40]],
    );
    return {
      backgroundColor: colorValue,
    };
  });

  return (
    <Container>
      <Dot style={colorTransform} />
      <Dot style={colorTransform} />
      <AnimatedDot style={animatedDotStyle} />
    </Container>
  );
}

const Container = styled.View`
  margin-bottom: 20px;
  padding: 4px;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  gap: 18px;
`;

const Dot = styled(Animated.View)`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: ${GlobalColor.GrayScale[20]};
`;

const AnimatedDot = styled(Animated.View)`
  position: absolute;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  left: 1px;
  background-color: ${GlobalColor.black};
  /* background-color: rgba(0, 0, 0, 0.4); */
`;
=======
import Animated, {
  interpolate,
  interpolateColor,
  useAnimatedStyle,
} from 'react-native-reanimated';
import styled from 'styled-components/native';

import GlobalColor from '../../../GlobalColor';

export default function DotIndicator({offset}) {
  const animatedDotStyle = useAnimatedStyle(() => {
    const translateXValue = interpolate(offset.value, [0, 1], [0, 26]);

    return {
      transform: [{translateX: translateXValue}],
    };
  });

  const colorTransform = useAnimatedStyle(() => {
    const colorValue = interpolateColor(
      offset.value,
      [0, 1],
      [GlobalColor.GrayScale[20], GlobalColor.GrayScale[40]],
    );
    return {
      backgroundColor: colorValue,
    };
  });

  return (
    <Container>
      <Dot style={colorTransform} />
      <Dot style={colorTransform} />
      <AnimatedDot style={animatedDotStyle} />
    </Container>
  );
}

const Container = styled.View`
  margin-bottom: 20px;
  padding: 4px;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  gap: 18px;
`;

const Dot = styled(Animated.View)`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: ${GlobalColor.GrayScale[20]};
`;

const AnimatedDot = styled(Animated.View)`
  position: absolute;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  left: 1px;
  background-color: ${GlobalColor.black};
  /* background-color: rgba(0, 0, 0, 0.4); */
`;
>>>>>>> 07b0382 (feat: 서버개발)
