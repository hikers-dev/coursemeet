import {createStore} from 'zustand';
import {combine} from 'zustand/middleware';

interface UserInfo {
  userId: number;
  nickname: string;
  email: string;
  accessToken: string;
  refreshToken: string;
}

const initialUserInfo: UserInfo = {
  userId: 0,
  nickname: '',
  email: '',
  accessToken: '',
  refreshToken: '',
};

export const userInfoStore = createStore(
  combine(initialUserInfo, set => ({
    setUserId: (userId: number) => set({userId}),
    setNickname: (nickname: string) => set({nickname}),
    setEmail: (email: string) => set({email}),
    setTokens: (accessToken: string, refreshToken: string) =>
      set({accessToken, refreshToken}),
    setUserInfo: (
      userId: number,
      nickname: string,
      email: string,
      accessToken: string,
      refreshToken: string,
    ) => set({userId, nickname, email, accessToken, refreshToken}),
    resetUserInfo: () => set(initialUserInfo),
  })),
);
