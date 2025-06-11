import {createNativeStackNavigator} from '@react-navigation/native-stack';

import {HomeScreen} from '../constants/ScreenNames';

import Home from '../pages/Home/Home';

const HomeNavigator = createNativeStackNavigator({
  screens: {
    [HomeScreen.HOME]: {
      screen: Home,
      // options: {
      //   gestureEnabled: false,
      // },
    },
  },
  screenOptions: {
    headerShown: false,
  },
  initialRouteName: HomeScreen.HOME,
});

export default HomeNavigator;
