<<<<<<< HEAD
import styled from 'styled-components/native';
import Animated, {
  useAnimatedStyle,
  interpolate,
  withTiming,
  useSharedValue,
} from 'react-native-reanimated';

import {useExercisingContext} from '../../../contexts/ExercisingContext';
import GlobalColor from '../../../GlobalColor';

export default function TitleInput() {
  const {title, setTitle} = useExercisingContext();
  const isFocus = useSharedValue(false);

  const animatedBorder = useAnimatedStyle(() => {
    const borderWidth = interpolate(isFocus.value, [false, true], [0, 2]);
    const borderRadius = interpolate(isFocus.value, [false, true], [0, 8]);

    return {
      borderWidth: withTiming(borderWidth, {
        duration: 150,
      }),
      borderRadius: withTiming(borderRadius, {
        duration: 150,
      }),
    };
  });

  return (
    <InputContainer style={animatedBorder}>
      <InputTitle
        placeholder="ex) 성동구 자전거길 이악물고 완주하기!"
        placeholderTextColor={GlobalColor.GrayScale[45]}
        maxLength={10}
        value={title}
        onChangeText={text => {
          setTitle(text);
        }}
        onFocus={() => (isFocus.value = true)}
        onBlur={() => (isFocus.value = false)}
      />
    </InputContainer>
  );
}

const InputContainer = styled(Animated.View)`
  flex-direction: row;
  align-items: center;
  padding: 0 8px;
  border-bottom-width: 2px;
  background-color: white;
  margin-bottom: 12px;
  border-color: ${GlobalColor.GrayScale[45]};
`;
const InputTitle = styled.TextInput`
  flex: 1;
  color: ${GlobalColor.GrayScale[125]};
  font-family: 'Pretendard-Medium';
  font-size: 14px;
  font-weight: 700;
`;
=======
import styled from 'styled-components/native';
import Animated, {
  useAnimatedStyle,
  interpolate,
  withTiming,
  useSharedValue,
} from 'react-native-reanimated';

import {useExercisingContext} from '../../../contexts/ExercisingContext';
import GlobalColor from '../../../GlobalColor';

export default function TitleInput() {
  const {title, setTitle} = useExercisingContext();
  const isFocus = useSharedValue(false);

  const animatedBorder = useAnimatedStyle(() => {
    const borderWidth = interpolate(isFocus.value, [false, true], [0, 2]);
    const borderRadius = interpolate(isFocus.value, [false, true], [0, 8]);

    return {
      borderWidth: withTiming(borderWidth, {
        duration: 150,
      }),
      borderRadius: withTiming(borderRadius, {
        duration: 150,
      }),
    };
  });

  return (
    <InputContainer style={animatedBorder}>
      <InputTitle
        placeholder="ex) 성동구 자전거길 이악물고 완주하기!"
        placeholderTextColor={GlobalColor.GrayScale[45]}
        maxLength={10}
        value={title}
        onChangeText={text => {
          setTitle(text);
        }}
        onFocus={() => (isFocus.value = true)}
        onBlur={() => (isFocus.value = false)}
      />
    </InputContainer>
  );
}

const InputContainer = styled(Animated.View)`
  flex-direction: row;
  align-items: center;
  padding: 0 8px;
  border-bottom-width: 2px;
  background-color: white;
  margin-bottom: 12px;
  border-color: ${GlobalColor.GrayScale[45]};
`;
const InputTitle = styled.TextInput`
  flex: 1;
  color: ${GlobalColor.GrayScale[125]};
  font-family: 'Pretendard-Medium';
  font-size: 14px;
  font-weight: 700;
`;
>>>>>>> 07b0382 (feat: 서버개발)
