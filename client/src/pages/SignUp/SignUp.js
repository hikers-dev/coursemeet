import {useCallback} from 'react';
import {BackHandler} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import styled from 'styled-components/native';

import {SignUpScreen} from '../../constants/ScreenNames';
import {Text7Bold} from '../../components/FontText';
import GlobalColor from '../../GlobalColor';
import Icons from '../../assets/svg';

export default function SignUp() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  const kakaoLogin = () => {
    console.log('카카오로 시작하기');
    // TODO: 카카오 토큰 발급

    // 이메일과 이름 보내기

    // 로그인확인부터 해야되나?

    // 홈으로 이동 혹은 회원가입 진행.
    // navigation.navigate(SignUpScreen.CONTRACT);
  };

  const naverLogin = () => {
    console.log('네이버로 시작하기');
  };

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

  return (
    <Container style={{paddingBottom: insets.bottom}}>
      <ButtonsContainer>
        <KakaoButton onPress={kakaoLogin}>
          <Icons.KakaoIcon />
          <KakaoText>카카오로 시작하기</KakaoText>
        </KakaoButton>

        {/* 현재 네이버가 없어서 주석처리
        <NaverButton
          onPress={naverLogin}>
          <Icons.NaverIcon />
          <NaverText>네이버로 시작하기</NaverText>
        </NaverButton>
        */}
      </ButtonsContainer>

      <BackgroundImage
        source={require('../../assets/images/SignUpImage.png')}
      />
    </Container>
  );
}

const Container = styled.View`
  flex: 1;
`;
const ButtonsContainer = styled.View`
  flex: 1;
  justify-content: flex-end;
  padding: 16px 23px;
  gap: 16px;
`;

const ButtonStyle = styled.Pressable`
  flex-direction: row;
  align-items: center;
  /* justify-content: center; */
  padding: 12px 16px;

  border-radius: 32px;
`;
const KakaoButton = styled(ButtonStyle)`
  background-color: #ffdb00;
`;
const NaverButton = styled(ButtonStyle)`
  background-color: #2db400;
`;

const TextStyle = styled(Text7Bold)`
  font-size: 16px;
  position: relative;
  margin: 0 auto;
`;
const KakaoText = styled(TextStyle)`
  color: ${GlobalColor.GrayScale[130]};
`;
const NaverText = styled(TextStyle)`
  color: white;
`;

const BackgroundImage = styled.Image`
  position: absolute;
  width: 100%;
  height: 100%;
  z-index: -1;
`;
