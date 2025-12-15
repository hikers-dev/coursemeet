import React, {useEffect} from 'react';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import BootSplash from 'react-native-bootsplash';
import {StatusBar} from 'react-native';
import {useStore} from 'zustand';
import {QueryClient, QueryClientProvider} from '@tanstack/react-query';

import BottomTab from './navigators/BottomTab';
import SignUpNavigator from './navigators/SignUpNavigator';
import {setItemByString} from './api/AsyncStorage';
import {STORAGE_KEYS} from './constants/Constants';
import {isLoginStore} from './store/IsLoginStore';
import {loginCheck} from './auth/AuthService';

export default function App() {
  const queryClient = new QueryClient();
  const isLogin = useStore(isLoginStore, state => state.isLogin);
  const setIsLogin = useStore(isLoginStore, state => state.setIsLogin);

  useEffect(() => {
    // 카카오 접속 안될때, 토큰 임의 삽입용 함수
    const setRT = async () => {
      await setItemByString(
        STORAGE_KEYS.JWT_REFRESH_TOKEN,
        // 임시 리프레시 토큰(db에 있는거로)
        '358e90c8-3b4b-4b84-b69d-2715ae2862c9',
      );
      setIsLogin(true);
    };

    const init = async () => {
      // 로그인 체크, 토큰 갱신
      await loginCheck();

      // 토큰 임의 삽입
      // setRT(); --> 1회 사용 후 주석 처리
    };

    init().finally(() => {
      setTimeout(() => {
        BootSplash.hide({fade: true});
      }, 500);
    });
  }, []);

  const Wrapper = ({children}) => (
    <GestureHandlerRootView>
      <QueryClientProvider client={queryClient}>
        <SafeAreaProvider>{children}</SafeAreaProvider>
      </QueryClientProvider>
    </GestureHandlerRootView>
  );

  return (
    <Wrapper>
      <StatusBar
        animated={true}
        translucent={true}
        backgroundColor="transparent"
        barStyle="dark-content"
      />
      {isLogin ? <BottomTab /> : <SignUpNavigator />}
    </Wrapper>
  );
}
