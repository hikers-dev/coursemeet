import {createContext, useState, useContext} from 'react';

const ProfileContext = createContext();
function formatPhoneNumber(number) {
  return number.slice(0, 3) + '-' + number.slice(3, 7) + '-' + number.slice(7);
}
export function ProfileProvider({children}) {
  const [profile, setProfile] = useState({
    nickname: '현종',
    phoneNumber: formatPhoneNumber('01012341234'),
    age: 25,
  });
  const logout = () => {
    console.log('로그아웃');
  };
  const withdraw = () => {
    console.log('회원 탈퇴');
  };
  const viewTerms = () => {
    console.log('이용약관 확인');
  };
  const viewPrivacyPolicy = () => {
    console.log('개인정보방침 확인');
  };
  const viewAbout = () => {
    console.log('About us 확인');
  };

  return (
    <ProfileContext.Provider
      value={{
        profile,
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
