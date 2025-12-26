import {AxiosError} from 'axios';
import {
  delWithdraw,
  postKakaoLogin,
  postLogin,
  postLogout,
  postSignUp,
  updateToken,
} from '@src/api/databaseApiController';
import {kakaoLogout, kakaoUnlink} from '@src/api/kakaoApi';
import {STORAGE_KEYS} from '@src/constants/constants';
import {
  getItemByString,
  removeItem,
  setItemByString,
} from '@src/api/asyncStorage';
import {userInfoStore} from '@src/store/userInfoStore';
import {isLoginStore} from '@src/store/isLoginStore';

export const firstSignUp = async () => {
  const email = userInfoStore.getState().email;

  try {
    const response = await postKakaoLogin(email);
    return response.data.success;
  } catch (e) {
    console.log(`[AuthService] firstSignUp ERROR: ${e}`);
    throw e;
  }
};

export const secondSignUp = async () => {
  const {email, nickname} = userInfoStore.getState();

  try {
    const res = await postSignUp(email, nickname);
    console.log(`[AuthService] postSignUp SUCCESS`);

    const {userId, accessToken, refreshToken} = res.data.data;
    userInfoStore.getState().setUserId(userId);
    userInfoStore.getState().setTokens(accessToken, refreshToken);
    await setItemByString(STORAGE_KEYS.JWT_REFRESH_TOKEN, refreshToken);
  } catch (error) {
    console.log(`[AuthService] postSignUp ERROR: ${JSON.stringify(error)}`);
    // TODO: 회원가입 실패 시 초기화, 첫 화면으로
  }

  // 홈으로 이동
  isLoginStore.getState().setIsLogin(true);
};

export const login = async () => {
  const email = userInfoStore.getState().email;

  try {
    const res = await postLogin(email);
    const {userId, nickname, accessToken, refreshToken} = res.data.data;
    // NOTE: response email은 null이 들어옴
    console.log(`[AuthService] postLogin SUCCESS: \n \
              { \n \
                user: ${nickname}(id: ${userId}) \n \
                email: ${email} \n \
              }`);

    userInfoStore
      .getState()
      .setUserInfo(userId, nickname, email, accessToken, refreshToken);
    await setItemByString(STORAGE_KEYS.JWT_REFRESH_TOKEN, refreshToken);

    // 홈으로 이동
    isLoginStore.getState().setIsLogin(true);
  } catch (e) {
    console.log(`[AuthService] login ERROR: ${e}`);
    throw e;
  }
};

export const loginCheck = async () => {
  // 기존의 리프레시 토큰 가져오기
  const oldRefreshToken = await getItemByString(STORAGE_KEYS.JWT_REFRESH_TOKEN);
  console.log(`[AuthService] oldRefreshToken: ${oldRefreshToken}`);

  // 저장된 리프레시 토큰이 없다면 로그인 상태를 false로 설정
  if (!oldRefreshToken) {
    console.log('[AuthService] oldRefreshToken is null');
    isLoginStore.getState().setIsLogin(false);
    return;
  }

  try {
    // 토큰 갱신
    const res = await updateToken(oldRefreshToken);
    const {userId, nickname, email, accessToken, refreshToken} = res.data.data;
    console.log(
      `[AuthService] response: ${res.data.message}\n \
            user: ${nickname}(id: ${userId})\n \
            email: ${email} \n `,
      // accessToken: ${accessToken}\n \
      // refreshToken: ${refreshToken}`,
    );

    await setItemByString(STORAGE_KEYS.JWT_REFRESH_TOKEN, refreshToken);
    userInfoStore
      .getState()
      .setUserInfo(userId, nickname, email, accessToken, refreshToken);

    // 로그인 상태를 true로 설정
    isLoginStore.getState().setIsLogin(true);
  } catch (error) {
    const err = error as AxiosError;
    // 토큰 갱신 실패 -> 로그인 상태를 false로 설정
    console.log(
      `[AuthService] catch error: ${JSON.stringify(err.response?.data)}`,
    );
    await removeItem(STORAGE_KEYS.JWT_REFRESH_TOKEN);
    isLoginStore.getState().setIsLogin(false);
  }
};

export const logout = async () => {
  // 카카오 로그아웃
  try {
    const result = await kakaoLogout();
    console.log(`[AuthService] kakaoLogout SUCCESS: ${result}`);
  } catch (error) {
    // NOTE: 카카오 로그아웃이 됐는데 어플 로그아웃이 안되는 버그때문에 일단 넣음
    isLoginStore.getState().setIsLogin(false);
    return;
  }

  try {
    // db 로그아웃
    const logoutResult = await postLogout();
    console.log(
      `[AuthService] postLogout SUCCESS: ${logoutResult.data.message}`,
    );

    // 로컬 스토리지에서 jwt 삭제
    await removeItem(STORAGE_KEYS.JWT_REFRESH_TOKEN);

    // 로그인 상태 해제
    isLoginStore.getState().setIsLogin(false);
  } catch (e) {
    console.log(`[AuthService] postLogout ERROR: ${e}`);
  }
};

export const withdraw = async () => {
  // 카카오 계정 연결끊기
  const kakaoUnlinkResult = await kakaoUnlink();
  console.log(`[AuthService] kakaoUnlink SUCCESS: ${kakaoUnlinkResult}`);

  try {
    // db 회원 탈퇴
    const dbWithdrawResult = await delWithdraw();
    console.log(
      `[AuthService] dbWithdraw SUCCESS: ${dbWithdrawResult.data.message}`,
    );

    // 로컬 스토리지에서 jwt 삭제
    await removeItem(STORAGE_KEYS.JWT_REFRESH_TOKEN);

    // 로그인 상태 해제
    isLoginStore.getState().setIsLogin(false);
  } catch (e) {
    console.log(`[AuthService] dbWithdraw ERROR: ${e}`);
  }
};
