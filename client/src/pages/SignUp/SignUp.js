import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useNavigation} from '@react-navigation/native';
import styled from 'styled-components/native';
import {useStore} from 'zustand';

import {getKakaoProfile, kakaoLogin} from '../../api/kakaoApi';
import {firstSignUp, login} from '@src/auth/authService';
import {signUpScreen} from '../../constants/screenNames';
import {setItemByString} from '../../api/asyncStorage';
import {STORAGE_KEYS} from '../../constants/constants';
import {userInfoStore} from '@src/store/userInfoStore';
import {Text7Bold} from '../../components/GlobalComponents/FontText';
import GlobalColor from '../../constants/globalColor';
import Icons from '@assets/svg';

export default function SignUp() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const setEmail = useStore(userInfoStore, state => state.setEmail);

  // TODO: 사용자가 회원가입 중 어플을 끈 경우 초기화시키기 (비정상적 재로그인)

  const handleKakaoLogin = async () => {
    console.log('카카오로 시작하기');
    // 카카오 로그인
    try {
      const {accessToken, refreshToken} = await kakaoLogin();
      console.log('[SignUp] kakaoLogin SUCCESS');
      await setItemByString(STORAGE_KEYS.KAKAO_ACCESS_TOKEN, accessToken);
      await setItemByString(STORAGE_KEYS.KAKAO_REFRESH_TOKEN, refreshToken);

      // 사용자 정보 가져오기
      const {nickname, email} = await getKakaoProfile();
      console.log('[SignUp] getKakaoProfile SUCCESS');
      // 스토어에 이메일 저장
      setEmail(email);

      // 로그인 진행, 에러 -> 회원가입
      try {
        await login();
      } catch (loginErr) {
        console.log('[SignUp] catch login ERROR -> sign up: ', loginErr);

        // 회원가입 진행
        if (loginErr.status === 404) {
          const isSuccess = await firstSignUp();
          if (isSuccess) {
            console.log('[SignUp] postKakaoLogin SUCCESS');
            navigation.navigate(signUpScreen.CONTRACT);
          }
        }
      }
    } catch (err) {
      console.log('[SignUp] catch ERROR: ', err);
    }
  };

  const naverLogin = () => {
    console.log('네이버로 시작하기');
  };

  return (
    <Container style={{paddingBottom: insets.bottom}}>
      <ButtonsContainer>
        <KakaoButton onPress={handleKakaoLogin}>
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

      <BackgroundImage source={require('@assets/images/SignUpImage.png')} />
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
  color: ${GlobalColor.GRAY[130]};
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
