import {
  delWithdraw,
  postKakaoLogin,
  postLogin,
  postLogout,
} from '@src/api/DatabaseApiController';
import {kakaoLogout, kakaoUnlink} from '@src/api/kakaoApi';
import {STORAGE_KEYS} from '@src/constants/Constants';
import {removeItem, setItemByString} from '@src/api/AsyncStorage';
import {useAppContext} from '@src/App';

const {setIsLogined} = useAppContext();

export const firstSignUp = async () => {
  try {
    const response = await postKakaoLogin(email);
    return response.data.success;
  } catch (e) {
    console.log(`[AuthService] firstSignUp ERROR: ${e}`);
    throw e;
  }
};

export const secondSignUp = async () => {
  // 회원가입 api post
  await setItemByString(STORAGE_KEYS.NICKNAME, nickName);
  const email = await getItemByString(STORAGE_KEYS.EMAIL);
  await postSignUp(email, nickName)
    .then(async res => {
      console.log(`[Nickname] postSignUp SUCCESS`);
      const signUpRes = res.data;
      await setItemByString(
        STORAGE_KEYS.JWT_ACCESS_TOKEN,
        signUpRes.data.accessToken,
      );
      await setItemByString(
        STORAGE_KEYS.JWT_REFRESH_TOKEN,
        signUpRes.data.refreshToken,
      );
    })
    .catch(error => {
      console.log(`[Nickname] postSignUp ERROR: ${JSON.stringify(error)}`);
      // TODO: 회원가입 실패 시 초기화, 첫 화면으로
    });

  // 홈으로 이동
  setIsLogined(true);
};

export const login = async email => {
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
  } catch (e) {
    console.log(`[AuthService] login ERROR: ${e}`);
    throw e;
  }
};

export const logout = async () => {
  // 카카오 로그아웃
  try {
    const result = await kakaoLogout();
    console.log(`[ProfileContext] kakaoLogout SUCCESS: ${result}`);
  } catch (error) {
    // NOTE: 카카오 로그아웃이 됐는데 어플 로그아웃이 안되는 버그때문에 일단 넣음
    setIsLogined(false);
    return;
  }

  try {
    // db 로그아웃
    const logoutResult = await postLogout();
    console.log(
      `[ProfileContext] postLogout SUCCESS: ${logoutResult.data.message}`,
    );

    // 로컬 스토리지에서 jwt 삭제
    await removeItem(STORAGE_KEYS.JWT_ACCESS_TOKEN);
    await removeItem(STORAGE_KEYS.JWT_REFRESH_TOKEN);

    // 로그인 상태 해제
    setIsLogined(false);
  } catch (e) {
    console.log(`[ProfileContext] postLogout ERROR: ${e}`);
  }
};

export const withdraw = async () => {
  // 카카오 계정 연결끊기
  const kakaoUnlinkResult = await kakaoUnlink();
  console.log(`[ProfileContext] kakaoUnlink SUCCESS: ${kakaoUnlinkResult}`);

  try {
    // db 회원 탈퇴
    const dbWithdrawResult = await delWithdraw();
    console.log(
      `[ProfileContext] dbWithdraw SUCCESS: ${dbWithdrawResult.data.message}`,
    );

    // 로컬 스토리지에서 jwt 삭제
    await removeItem(STORAGE_KEYS.JWT_ACCESS_TOKEN);
    await removeItem(STORAGE_KEYS.JWT_REFRESH_TOKEN);

    // 로그인 상태 해제
    setIsLogined(false);
  } catch (e) {
    console.log(`[ProfileContext] dbWithdraw ERROR: ${e}`);
  }
};
