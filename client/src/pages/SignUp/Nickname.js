import {useCallback, useState} from 'react';
import {BackHandler, Pressable} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useFocusEffect} from '@react-navigation/native';
import styled from 'styled-components/native';
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import {useStore} from 'zustand';

import {
  Text4Regular,
  Text5Medium,
  Text7Bold,
} from '../../components/GlobalComponents/FontText';
import {postNicknameDuplicate} from '../../api/databaseApiController';
import {userInfoStore} from '@src/store/userInfoStore';
import {secondSignUp} from '@src/auth/authService';
import GlobalColor from '../../constants/globalColor';
import Icons from '../../../assets/svg';

export default function Nickname() {
  const insets = useSafeAreaInsets();
  const setNickname = useStore(userInfoStore, state => state.setNickname);

  const [nickName, setNickName] = useState('');
  const [isDuplicated, setIsDuplicated] = useState(false);
  const [isInvalid, setIsInvalid] = useState(false);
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
    // 닉네임 유효성 검사
    const regex = /^[a-zA-Z0-9가-힣]{2,10}$/;
    if (!regex.test(nickName)) {
      setIsInvalid(true);
      return;
    }

    // nickname 중복 체크
    const nicknameRes = await postNicknameDuplicate(nickName);
    if (!nicknameRes.data.success) {
      console.log(nicknameRes.data.data.message);
      setIsDuplicated(true);
      return;
    }
    // 스토어에 닉네임 저장
    setNickname(nickName);

    // 회원가입 진행
    secondSignUp();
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
              borderColor:
                isDuplicated || isInvalid
                  ? '#EE434E' // RED
                  : nickName
                  ? GlobalColor.ORANGE[1]
                  : GlobalColor.GRAY[45],
            },
          ]}>
          <InputNickname
            placeholder="2~10글자 입력 가능해요"
            placeholderTextColor={GlobalColor.GRAY[45]}
            maxLength={10}
            value={nickName}
            onChangeText={text => {
              setNickName(text.replace(' ', ''));
              setIsDuplicated(false);
              setIsInvalid(false);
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
          <WarningText>중복된 닉네임이에요. 다시 입력해 주세요.</WarningText>
        )}
        {isInvalid && (
          <WarningText>닉네임은 한글, 영문, 숫자만 사용 가능해요.</WarningText>
        )}
      </ContentContainer>

      <Bottom style={{paddingBottom: insets.bottom}}>
        <ContinueButton
          onPress={handleContinue}
          style={{
            backgroundColor:
              nickName.length >= 2 && !isDuplicated && !isInvalid
                ? GlobalColor.ORANGE[1]
                : GlobalColor.GRAY[50],
          }}
          disabled={nickName.length < 2 || isDuplicated || isInvalid}>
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
  color: ${GlobalColor.GRAY[125]};
`;
const SummaryText = styled(Text5Medium)`
  font-size: 15px;
  color: ${GlobalColor.GRAY[105]};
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
  color: ${GlobalColor.GRAY[125]};
  font-family: 'Pretendard-Medium';
  font-size: 19px;
  font-weight: 500;
`;

const WarningText = styled(Text4Regular)`
  font-size: 12px;
  color: ${GlobalColor.RED};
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
  background-color: ${GlobalColor.ORANGE[1]};
`;
const ButtonText = styled(Text7Bold)`
  font-size: 17px;
  color: white;
`;
