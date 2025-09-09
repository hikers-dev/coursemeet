<<<<<<< HEAD
import {useCallback, useState} from 'react';
import {BackHandler, Pressable} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import styled from 'styled-components/native';
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import {Text4Regular, Text5Medium, Text7Bold} from '../../components/FontText';
import {getItemByString, setItemByString} from '../../api/AsyncStorage';
import {postSignUp} from '../../api/DatabaseApiController';
import {STORAGE_KEYS} from '../../constants/Constants';
import GlobalColor from '../../GlobalColor';
import {useAppContext} from '../../App';
import Icons from '../../assets/svg';

export default function Nickname() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const {setIsLogined} = useAppContext();

  const [nickName, setNickName] = useState('');
  const [isDuplicated, setIsDuplicated] = useState(false);
  const isFocus = useSharedValue(false);

  // 현재 화면에서 뒤로가기 막기
  useFocusEffect(
    useCallback(() => {
      const backAction = () => {
        return true;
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

  // 다음 버튼 핸들러
  const handleContinue = async () => {
    // TODO: nickname 중복 체크
    console.log(`Nickname: [${nickName}] Duplicated 체크하기`);
    if (false) {
      setIsDuplicated(true);
      return;
    }

    // TODO: db api post하기
    const name = await getItemByString(STORAGE_KEYS.NICKNAME);
    const email = await getItemByString(STORAGE_KEYS.EMAIL);
    const res = await postSignUp(name, email);
    console.log(`[Nickname] postSignUp SUCCESS`);
    await setItemByString(STORAGE_KEYS.JWT, res.data.token);

    // TODO: 홈으로 이동
    setIsLogined(true);
  };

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
    <Container style={{paddingTop: insets.top}}>
      <ContentContainer>
        <TitleContainer>
          <TitleText>멋진 별명을 만들어볼까요?</TitleText>
          <SummaryText>프로필에 표시되는 이름이에요.</SummaryText>
        </TitleContainer>

        <InputContainer
          style={[
            animatedBorder,
            {
              borderColor: isDuplicated
                ? '#EE434E' // RED
                : nickName
                ? GlobalColor.Orange[1]
                : GlobalColor.GrayScale[45],
            },
          ]}>
          <InputNickname
            placeholder="최대 10글자"
            placeholderTextColor={GlobalColor.GrayScale[45]}
            maxLength={10}
            value={nickName}
            onChangeText={text => {
              setNickName(text.replace(' ', ''));
              setIsDuplicated(false);
            }}
            onFocus={() => (isFocus.value = true)}
            onBlur={() => (isFocus.value = false)}
          />
          {nickName && (
            <Pressable onPress={() => setNickName('')}>
              <Icons.XIcon />
            </Pressable>
          )}
        </InputContainer>
        {isDuplicated && (
          <DuplicatedText>
            중복된 닉네임이에요. 다시 입력해 주세요.
          </DuplicatedText>
        )}
      </ContentContainer>

      <Bottom style={{paddingBottom: insets.bottom}}>
        <ContinueButton
          onPress={handleContinue}
          style={{
            backgroundColor:
              nickName && !isDuplicated
                ? GlobalColor.Orange[1]
                : GlobalColor.GrayScale[50],
          }}
          disabled={!nickName || isDuplicated}>
          <ButtonText>계속하기</ButtonText>
        </ContinueButton>
      </Bottom>
    </Container>
  );
}

const Container = styled.View`
  flex: 1;
  background-color: white;
`;

const ContentContainer = styled.View`
  flex: 1;
  padding: 20px;
  justify-content: center;
`;

const TitleContainer = styled.View`
  gap: 12px;
  margin-bottom: 50px;
`;
const TitleText = styled(Text7Bold)`
  font-size: 23px;
  color: ${GlobalColor.GrayScale[125]};
`;
const SummaryText = styled(Text5Medium)`
  font-size: 15px;
  color: ${GlobalColor.GrayScale[105]};
`;

const InputContainer = styled(Animated.View)`
  flex-direction: row;
  align-items: center;
  padding: 0 8px;
  border-bottom-width: 2px;
  background-color: white;
  margin-bottom: 12px;
`;
const InputNickname = styled.TextInput`
  flex: 1;
  color: ${GlobalColor.GrayScale[125]};
  font-family: 'Pretendard-Medium';
  font-size: 19px;
  font-weight: 500;
`;

const DuplicatedText = styled(Text4Regular)`
  font-size: 12px;
  color: ${GlobalColor.red};
`;

const Bottom = styled.View`
  flex: 1;
  justify-content: flex-end;
`;
const ContinueButton = styled.Pressable`
  margin: 10px 20px;
  padding: 10px 18px;
  justify-content: center;
  align-items: center;

  border-radius: 100px;
  background-color: ${GlobalColor.Orange[1]};
`;
const ButtonText = styled(Text7Bold)`
  font-size: 17px;
  color: white;
`;
=======
import {useCallback, useState} from 'react';
import {BackHandler, Pressable} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import styled from 'styled-components/native';
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import {Text4Regular, Text5Medium, Text7Bold} from '../../components/FontText';
import {getItemByString, setItemByString} from '../../api/AsyncStorage';
import {postSignUp} from '../../api/DatabaseApiController';
import {STORAGE_KEYS} from '../../constants/Constants';
import GlobalColor from '../../GlobalColor';
import {useAppContext} from '../../App';
import Icons from '../../assets/svg';

export default function Nickname() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const {setIsLogined} = useAppContext();

  const [nickName, setNickName] = useState('');
  const [isDuplicated, setIsDuplicated] = useState(false);
  const isFocus = useSharedValue(false);

  // 현재 화면에서 뒤로가기 막기
  useFocusEffect(
    useCallback(() => {
      const backAction = () => {
        return true;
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

  // 다음 버튼 핸들러
  const handleContinue = async () => {
    // TODO: nickname 중복 체크
    console.log(`Nickname: [${nickName}] Duplicated 체크하기`);
    if (false) {
      setIsDuplicated(true);
      return;
    }

    // TODO: db api post하기
    const name = await getItemByString(STORAGE_KEYS.NICKNAME);
    const email = await getItemByString(STORAGE_KEYS.EMAIL);
    const res = await postSignUp(name, email);
    console.log(`[Nickname] postSignUp SUCCESS`);
    await setItemByString(STORAGE_KEYS.JWT, res.data.token);

    // TODO: 홈으로 이동
    setIsLogined(true);
  };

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
    <Container style={{paddingTop: insets.top}}>
      <ContentContainer>
        <TitleContainer>
          <TitleText>멋진 별명을 만들어볼까요?</TitleText>
          <SummaryText>프로필에 표시되는 이름이에요.</SummaryText>
        </TitleContainer>

        <InputContainer
          style={[
            animatedBorder,
            {
              // FIXME: Color hex값 직접 입력한거 수정 가능성 있음
              borderColor: isDuplicated
                ? '#EE434E' // RED
                : nickName
                ? GlobalColor.Main.main
                : GlobalColor.GrayScale[45],
            },
          ]}>
          <InputNickname
            placeholder="최대 10글자"
            placeholderTextColor={GlobalColor.GrayScale[45]}
            maxLength={10}
            value={nickName}
            onChangeText={text => {
              setNickName(text.replace(' ', ''));
              setIsDuplicated(false);
            }}
            onFocus={() => (isFocus.value = true)}
            onBlur={() => (isFocus.value = false)}
          />
          {nickName && (
            <Pressable onPress={() => setNickName('')}>
              <Icons.XIcon />
            </Pressable>
          )}
        </InputContainer>
        {isDuplicated && (
          <DuplicatedText>
            중복된 닉네임이에요. 다시 입력해 주세요.
          </DuplicatedText>
        )}
      </ContentContainer>

      <Bottom style={{paddingBottom: insets.bottom}}>
        <ContinueButton
          onPress={handleContinue}
          style={{
            backgroundColor:
              nickName && !isDuplicated
                ? GlobalColor.Main.main
                : GlobalColor.GrayScale[50],
          }}
          disabled={!nickName || isDuplicated}>
          <ButtonText>계속하기</ButtonText>
        </ContinueButton>
      </Bottom>
    </Container>
  );
}

const Container = styled.View`
  flex: 1;
  background-color: white;
`;

const ContentContainer = styled.View`
  flex: 1;
  padding: 20px;
  justify-content: center;
`;

const TitleContainer = styled.View`
  gap: 12px;
  margin-bottom: 50px;
`;
const TitleText = styled(Text7Bold)`
  font-size: 23px;
  color: ${GlobalColor.GrayScale[125]};
`;
const SummaryText = styled(Text5Medium)`
  font-size: 15px;
  color: ${GlobalColor.GrayScale[105]};
`;

const InputContainer = styled(Animated.View)`
  flex-direction: row;
  align-items: center;
  padding: 0 8px;
  border-bottom-width: 2px;
  background-color: white;
  margin-bottom: 12px;
`;
const InputNickname = styled.TextInput`
  flex: 1;
  color: ${GlobalColor.GrayScale[125]};
  font-family: 'Pretendard-Medium';
  font-size: 19px;
  font-weight: 500;
`;

const DuplicatedText = styled(Text4Regular)`
  font-size: 12px;
  color: ${GlobalColor.red};
`;

const Bottom = styled.View`
  flex: 1;
  justify-content: flex-end;
`;
const ContinueButton = styled.Pressable`
  margin: 10px 20px;
  padding: 10px 18px;
  justify-content: center;
  align-items: center;

  border-radius: 100px;
  background-color: ${GlobalColor.Main.main};
`;
const ButtonText = styled(Text7Bold)`
  font-size: 17px;
  color: white;
`;
>>>>>>> 07b0382 (feat: 서버개발)
