import {createNativeStackNavigator} from '@react-navigation/native-stack';

import {mapScreen} from '../constants/screenNames';

import Map from '../pages/Map/Map';
import CourseDetail from '../pages/Map/CourseDetail';

const Stack = createNativeStackNavigator();

export default function MapNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{headerShown: false}}
      initialRouteName={mapScreen.MAP}>
      <Stack.Screen name={mapScreen.MAP} component={Map} />
      <Stack.Screen name={mapScreen.COURSE_DETAIL} component={CourseDetail} />
    </Stack.Navigator>
  );
}
