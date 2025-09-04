<<<<<<< HEAD
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import {HomeScreen} from '../constants/ScreenNames';

import Home from '../pages/Home/Home';
import Post from '../pages/Home/Post';

const Stack = createNativeStackNavigator();

export default function HomeNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{headerShown: false}}
      initialRouteName={HomeScreen.HOME}>
      <Stack.Screen
        name={HomeScreen.HOME}
        component={Home}
        // options={{gestureEnabled: false}}
      />
      <Stack.Screen name={HomeScreen.POST} component={Post} />
    </Stack.Navigator>
  );
}
=======
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import {HomeScreen} from '../constants/ScreenNames';

import Home from '../pages/Home/Home';

const Stack = createNativeStackNavigator();

export default function HomeNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{headerShown: false}}
      initialRouteName={HomeScreen.HOME}>
      <Stack.Screen
        name={HomeScreen.HOME}
        component={Home}
        // options={{gestureEnabled: false}}
      />
    </Stack.Navigator>
  );
}
>>>>>>> 07b0382 (feat: 서버개발)
