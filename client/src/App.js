import React, {createContext, useContext, useEffect, useState} from 'react';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {StatusBar} from 'react-native';

import BottomTab from './navigators/BottomTab';
import SignUpNavigator from './navigators/SignUpNavigator';
import {getItemByString, setItemByString} from './api/AsyncStorage';
import {STORAGE_KEYS} from './constants/Constants';

const AppContext = createContext();

export default function App() {
  // 아마 jwt? 토큰으로 로그인 상태 api로 확인 후 로그인 여부 결정.
  // 토큰은 로컬 스토리지에 저장하면 되나
  // api문서대로라면 사용자 email로 로그인 여부 확인 가능
  const [isLogined, setIsLogined] = useState(false);

  useEffect(() => {
    // 로그인 체크
    const checkLogined = async () => {
      // const token = await getItemByString(STORAGE_KEYS.JWT_ACCESS_TOKEN);
      if (false) {
        setIsLogined(true);
      }
    };

    checkLogined();
    // setIsLogined(true); // 임시로 로그인 상태로 설정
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
