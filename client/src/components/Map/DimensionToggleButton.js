import styled from 'styled-components/native';
import Animated, {
  interpolate,
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import GlobalColor from '../../GlobalColor';

// TODO: 2D, 3D 모드 구현

/** 맵 화면의 2D, 3D 모드를 전환합니다 */
export default function DimensionToggleButton() {
  const isOn = useSharedValue(false);

  const toggleColor2D = useAnimatedStyle(() => {
    const colorValue = interpolateColor(
      isOn.value,
      [false, true],
      ['white', GlobalColor.GrayScale[60]],
    );

    return {
      color: withTiming(colorValue, {
        duration: 150,
      }),
    };
  });

  const toggleColor3D = useAnimatedStyle(() => {
    const colorValue = interpolateColor(
      isOn.value,
      [false, true],
      [GlobalColor.GrayScale[60], 'white'],
    );

    return {
      color: withTiming(colorValue, {
        duration: 150,
      }),
    };
  });

  const animatedTransform = useAnimatedStyle(() => {
    const moveValue = interpolate(isOn.value, [false, true], [0, 34]);
    const translateValue = withTiming(moveValue, {
      duration: 150,
    });

    return {
      transform: [{translateY: translateValue}],
    };
  });

  return (
    <Container onPress={() => (isOn.value = !isOn.value)}>
      <ButtonText style={toggleColor2D}>2D</ButtonText>
      <ButtonText style={toggleColor3D}>3D</ButtonText>
      <ActiveMode style={animatedTransform} />
    </Container>
  );
}

const Container = styled.Pressable`
  width: 40px;
  height: 80px;
  padding: 4px;
  margin-left: 5%;
  margin-bottom: 16px;
  justify-content: space-around;

  background-color: white;
  border-radius: 100px;
  border-width: 1px;
  border-color: ${GlobalColor.GrayScale[40]};
`;

const ButtonText = styled(Animated.Text)`
  font-style: normal;
  font-family: 'Pretendard-Regular';
  font-weight: 700;
  text-align: center;
  font-size: 14px;
`;

const ActiveMode = styled(Animated.View)`
  position: absolute;
  z-index: -1;
  top: 4px;
  left: 4px;
  /* transform: translateY(${80 / 2 - 8}px); */
  width: 100%;
  height: 36px;

  border-radius: 16px;
  background-color: ${GlobalColor.GrayScale[130]};
`;
