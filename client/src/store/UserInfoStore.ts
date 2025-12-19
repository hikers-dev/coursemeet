import {createStore} from 'zustand';
import {combine} from 'zustand/middleware';

interface UserInfo {
  nickname: string;
  email: string;
  accessToken: string;
  refreshToken: string;
}

const initialUserInfo: UserInfo = {
  nickname: '',
  email: '',
  accessToken: '',
  refreshToken: '',
};

export const userInfoStore = createStore(
  combine(initialUserInfo, set => ({
    setNickname: (nickname: string) => set({nickname}),
    setEmail: (email: string) => set({email}),
    setTokens: (accessToken: string, refreshToken: string) =>
      set({accessToken, refreshToken}),
    setUserInfo: (
      nickname: string,
      email: string,
      accessToken: string,
      refreshToken: string,
    ) => set({nickname, email, accessToken, refreshToken}),
    resetUserInfo: () => set(initialUserInfo),
  })),
);
