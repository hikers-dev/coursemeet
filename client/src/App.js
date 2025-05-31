import React from 'react';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {StatusBar} from 'react-native';

import BottomTab from './navigators/BottomTab';

export default function App() {
    return (
      <GestureHandlerRootView>
        <SafeAreaProvider>
          <StatusBar
            animated={true}
            translucent={true}
            backgroundColor="transparent"
            barStyle="dark-content"
          />
          <BottomTab />
        </SafeAreaProvider>
      </GestureHandlerRootView>
    );
}