<<<<<<< HEAD
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import {MapScreen} from '../constants/ScreenNames';

import Map from '../pages/Map/Map';
import CourseDetail from '../pages/Map/CourseDetail';

const Stack = createNativeStackNavigator();

export default function MapNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{headerShown: false}}
      initialRouteName={MapScreen.MAP}>
      <Stack.Screen name={MapScreen.MAP} component={Map} />
      <Stack.Screen name={MapScreen.COURSE_DETAIL} component={CourseDetail} />
    </Stack.Navigator>
  );
}
=======
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import {MapScreen} from '../constants/ScreenNames';

import Map from '../pages/Map/Map';
import CourseDetail from '../pages/Map/CourseDetail';

const Stack = createNativeStackNavigator();

export default function MapNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{headerShown: false}}
      initialRouteName={MapScreen.MAP}>
      <Stack.Screen name={MapScreen.MAP} component={Map} />
      <Stack.Screen name={MapScreen.COURSE_DETAIL} component={CourseDetail} />
    </Stack.Navigator>
  );
}
>>>>>>> 07b0382 (feat: 서버개발)
