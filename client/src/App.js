import React, {createContext, useContext, useEffect, useState} from 'react';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import BootSplash from 'react-native-bootsplash';
import {StatusBar} from 'react-native';

import {updateToken} from './api/DatabaseApiController';
import BottomTab from './navigators/BottomTab';
import SignUpNavigator from './navigators/SignUpNavigator';
import {getItemByString, removeItem, setItemByString} from './api/AsyncStorage';
import {STORAGE_KEYS} from './constants/Constants';
import {tokenStore} from './auth/tokenStore';

const AppContext = createContext();

export default function App() {
  const [isLogined, setIsLogined] = useState(false);

  useEffect(() => {
    // 카카오 접속 안될때, 토큰 임의 삽입용 함수
    const setRT = async () => {
      await setItemByString(
        STORAGE_KEYS.JWT_REFRESH_TOKEN,
        // 임시 리프레시 토큰(db에 있는거로)
        '358e90c8-3b4b-4b84-b69d-2715ae2862c9',
      );
      setIsLogined(true);
    };

    // 로그인 체크, 토큰 갱신
    const checkLogined = async () => {
      // 기존의 리프레시 토큰 가져오기
      const oldRefreshToken = await getItemByString(
        STORAGE_KEYS.JWT_REFRESH_TOKEN,
      );
      console.log(`[checkLogined] oldRefreshToken: ${oldRefreshToken}`);

      // 저장된 리프레시 토큰이 없다면 로그인 상태를 false로 설정
      if (!oldRefreshToken) {
        console.log('[checkLogined] oldRefreshToken is null');
        setIsLogined(false);
        return;
      }

      try {
        // 토큰 갱신
        const res = await updateToken(oldRefreshToken);
        const resData = res.data;
        console.log(
          `[checkLogined] response: ${resData.message}\n \
          user: ${resData.data.nickname}\n \
          accessToken: ${resData.data.accessToken}\n \
          refreshToken: ${resData.data.refreshToken}`,
        );
        const accessToken = resData.data.accessToken;
        const refreshToken = resData.data.refreshToken;
        await setItemByString(STORAGE_KEYS.JWT_ACCESS_TOKEN, accessToken);
        await setItemByString(STORAGE_KEYS.JWT_REFRESH_TOKEN, refreshToken);
        // NOTE: 이러면 굳이 엑세스토큰을 AsyncStorage에 저장할 필요가 없지않나?
        tokenStore.setTokens({accessToken, refreshToken});

        // 로그인 상태를 true로 설정
        setIsLogined(true);
      } catch (error) {
        // 토큰 갱신 실패 -> 로그인 상태를 false로 설정
        console.log(
          `[checkLogined] catch error: ${JSON.stringify(error.response.data)}`,
        );
        await removeItem(STORAGE_KEYS.JWT_ACCESS_TOKEN);
        await removeItem(STORAGE_KEYS.JWT_REFRESH_TOKEN);
        setIsLogined(false);
      }
    };

    const init = async () => {
      await checkLogined();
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
      <SafeAreaProvider>{children}</SafeAreaProvider>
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
      <AppContext.Provider value={{isLogined, setIsLogined}}>
        {isLogined ? <BottomTab /> : <SignUpNavigator />}
      </AppContext.Provider>
    </Wrapper>
  );
}

export const useAppContext = () => {
  return useContext(AppContext);
};
