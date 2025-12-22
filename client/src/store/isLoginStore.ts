import {createStore} from 'zustand';

export const isLoginStore = createStore<{
  isLogin: boolean;
  setIsLogin: (bool: boolean) => void;
}>(set => ({
  isLogin: false,
  setIsLogin: (bool: boolean) => set({isLogin: bool}),
}));
