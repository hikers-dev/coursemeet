import React from 'react';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {StatusBar} from 'react-native';
import BottomTab from './navigators/BottomTab';

export default function App() {
    return (
      <SafeAreaProvider>
        <StatusBar
          animated={true}
          translucent={true}
          backgroundColor="transparent"
          barStyle="dark-content"
        />
        <BottomTab />
      </SafeAreaProvider>
    );
}