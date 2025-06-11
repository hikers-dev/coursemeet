import React, {useState} from 'react';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {StatusBar} from 'react-native';

import BottomTab from './navigators/BottomTab';
import SignUpNavigator from './navigators/SignUpNavigator';

export default function App() {
  // 아마 jwt? 토큰으로 로그인 상태 api로 확인 후 로그인 여부 결정.
  // 토큰은 로컬 스토리지에 저장하면 되나
  // api문서대로라면 사용자 email로 로그인 여부 확인 가능
  const [isLogined, setIsLogined] = useState(false);

  return (
    <GestureHandlerRootView>
      <SafeAreaProvider>
        <StatusBar
          animated={true}
          translucent={true}
          backgroundColor="transparent"
          barStyle="dark-content"
        />
        {isLogined ? <BottomTab /> : <SignUpNavigator />}
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
