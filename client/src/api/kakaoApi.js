import {
  getProfile,
  login,
  logout,
  unlink,
} from '@react-native-seoul/kakao-login';

/**
 * 카카오 로그인
 * @returns {Promise<{
 * accessToken: string,
 * refreshToken: string,
 * idToken: string,
 * accessTokenExpiresAt: Date,
 * refreshTokenExpiresAt: Date,
 * scopes: string[],
 * }>}
 * @throws {Error}
 */
export const kakaoLogin = async () => {
  try {
    const token = await login();
    return token;
  } catch (error) {
    console.log('[kakaoApi] kakaoLogin ERROR: ', error);
    throw error;
  }
};

/**
 * 카카오 로그아웃
 * @returns {Promise<string>}
 * @throws {Error}
 */
export const kakaoLogout = async () => {
  try {
    const result = await logout();
    return result;
  } catch (error) {
    console.log('[kakaoApi] kakaoLogout ERROR: ', error);
    throw error;
  }
};

/**
 * 카카오 프로필 가져오기
 * @returns {Promise<{
    id: number,
    email: string,
    name: string,
    nickname: string,
    profileImageUrl: string,
    thumbnailImageUrl: string,
    phoneNumber: string,
    ageRange: string,
    birthday: string,
    birthdayType: string,
    birthyear: string,
    gender: string,
    isEmailValid: boolean,
    isEmailVerified: boolean,
    isKorean: boolean,
    ageRangeNeedsAgreement?: boolean,
    birthdayNeedsAgreement?: boolean,
    birthyearNeedsAgreement?: boolean,
    emailNeedsAgreement?: boolean,
    genderNeedsAgreement?: boolean,
    isKoreanNeedsAgreement?: boolean,
    phoneNumberNeedsAgreement?: boolean,
    profileNeedsAgreement?: boolean,
}>}
 * @throws {Error}
 */
export const getKakaoProfile = async () => {
  try {
    const result = await getProfile();
    return result;
  } catch (error) {
    console.log('[kakaoApi] getKakaoProfile ERROR: ', error);
    throw error;
  }
};

/**
 * 카카오 연동 해제
 * @returns {Promise<string>}
 * @throws {Error}
 */
export const kakaoUnlink = async () => {
  try {
    const result = await unlink();
    return result;
  } catch (error) {
    console.log('[kakaoApi] kakaoUnlink ERROR: ', error);
    throw error;
  }
};
