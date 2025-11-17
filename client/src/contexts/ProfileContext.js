import {createContext, useState, useContext} from 'react';
import {useNavigation} from '@react-navigation/native';

import {delWithdraw, postLogout} from '../api/DatabaseApiController';
import {kakaoLogout, kakaoUnlink} from '../api/kakaoApi';
import {ProfileScreen} from '../constants/ScreenNames';
import {getItemByString, removeItem} from '../api/AsyncStorage';
import {STORAGE_KEYS} from '../constants/Constants';
import {useAppContext} from '../App';

const ProfileContext = createContext();
function formatPhoneNumber(number) {
  return number.slice(0, 3) + '-' + number.slice(3, 7) + '-' + number.slice(7);
}
export function ProfileProvider({children}) {
  const navigation = useNavigation();
  const {setIsLogined} = useAppContext();
  // const [profile, setProfile] = useState({
  //   nickname: '',
  //   email: '',
  //   // phoneNumber: formatPhoneNumber('01012341234'),
  //   // age: 25,
  // });

  const logout = async () => {
    // 카카오 로그아웃
    const result = await kakaoLogout();
    console.log(`[ProfileContext] kakaoLogout SUCCESS: ${result}`);

    // 로컬 스토리지에서 jwt 삭제
    const logoutResult = await postLogout(STORAGE_KEYS.JWT_ACCESS_TOKEN);
    if (logoutResult.data.success) {
      await removeItem(STORAGE_KEYS.JWT_ACCESS_TOKEN);
      await removeItem(STORAGE_KEYS.JWT_REFRESH_TOKEN);
    }
    // 로그인 상태 해제
    setIsLogined(false);
  };
  const withdraw = async () => {
    // 카카오 계정 연결끊기
    const kakaoUnlinkResult = await kakaoUnlink();
    console.log(`[ProfileContext] kakaoUnlink SUCCESS: ${kakaoUnlinkResult}`);

    // db 회원 탈퇴
    const accessToken = await getItemByString(STORAGE_KEYS.JWT_ACCESS_TOKEN);
    const dbWithdrawResult = await delWithdraw(accessToken);
    console.log(`[ProfileContext] dbWithdraw SUCCESS: ${dbWithdrawResult}`);

    // 로컬 스토리지에서 jwt 삭제
    const withdrawResult = await delWithdraw(accessToken);
    if (withdrawResult.data.success) {
      await removeItem(STORAGE_KEYS.JWT_ACCESS_TOKEN);
      await removeItem(STORAGE_KEYS.JWT_REFRESH_TOKEN);
    }
    // 로그인 상태 해제
    setIsLogined(false);
  };
  const viewTerms = () => {
    console.log('이용약관 확인');
    navigation.navigate(ProfileScreen.TERMS_OF_SERVICE);
  };
  const viewPrivacyPolicy = () => {
    console.log('개인정보방침 확인');
    navigation.navigate(ProfileScreen.PRIVACY_POLICY);
  };
  const viewAbout = () => {
    console.log('About us 확인');
  };

  return (
    <ProfileContext.Provider
      value={{
        logout,
        withdraw,
        viewAbout,
        viewPrivacyPolicy,
        viewTerms,
      }}>
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfileContext() {
  return useContext(ProfileContext);
}
