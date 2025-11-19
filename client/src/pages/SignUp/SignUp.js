import {useCallback} from 'react';
import {BackHandler} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import styled from 'styled-components/native';

import {postKakaoLogin, postLogin} from '../../api/DatabaseApiController';
import {getKakaoProfile, kakaoLogin} from '../../api/kakaoApi';
import {SignUpScreen} from '../../constants/ScreenNames';
import {setItemByString} from '../../api/AsyncStorage';
import {STORAGE_KEYS} from '../../constants/Constants';
import {Text7Bold} from '../../components/FontText';
import GlobalColor from '../../GlobalColor';
import {useAppContext} from '../../App';
import Icons from '../../assets/svg';

export default function SignUp() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const {setIsLogined} = useAppContext();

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
      await setItemByString(STORAGE_KEYS.EMAIL, email);

      // 로그인 진행, 에러 -> 회원가입
      try {
        const res = await postLogin(email);
        const response_data = res.data.data;
        console.log(`[SignUp] postLogin SUCCESS: \n \
          { \n \
            user: ${response_data.nickname} \n \
            email: ${response_data.email} \n \
          }`);

        await setItemByString(
          STORAGE_KEYS.JWT_ACCESS_TOKEN,
          response_data.accessToken,
        );
        await setItemByString(
          STORAGE_KEYS.JWT_REFRESH_TOKEN,
          response_data.refreshToken,
        );
        await setItemByString(STORAGE_KEYS.NICKNAME, response_data.nickname);
        // await setItemByString(STORAGE_KEYS.EMAIL, response_data.email);
        // NOTE: response_data.email이 null이어서 email로 저장
        await setItemByString(STORAGE_KEYS.EMAIL, email);

        // 홈으로 이동
        setIsLogined(true);
      } catch (loginErr) {
        console.log('[SignUp] catch postLogin ERROR: ', loginErr);

        // 회원가입 진행
        if (loginErr.status === 404) {
          postKakaoLogin(email)
            .then(res => {
              if (res.data.success) {
                console.log('[SignUp] postKakaoLogin SUCCESS');
                navigation.navigate(SignUpScreen.CONTRACT);
              }
            })
            .catch(err => {
              console.log('[SignUp] catch postKakaoLogin ERROR: ', err);
            });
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
