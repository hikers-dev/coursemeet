import {createNativeStackNavigator} from '@react-navigation/native-stack';

import {homeScreen} from '../constants/screenNames';

import Home from '../pages/Home/Home';
import Post from '../pages/Home/Post';
import ProfileOther from '../pages/Home/ProfileOther';

const Stack = createNativeStackNavigator();

export default function HomeNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{headerShown: false}}
      initialRouteName={homeScreen.HOME}>
      <Stack.Screen
        name={homeScreen.HOME}
        component={Home}
        // options={{gestureEnabled: false}}
      />
      <Stack.Screen name={homeScreen.POST} component={Post} />
      <Stack.Screen name={homeScreen.PROFILE_OTHER} component={ProfileOther} />
    </Stack.Navigator>
  );
}
