<<<<<<< HEAD
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import {ProfileScreen} from '../constants/ScreenNames';

import Profile from '../pages/Profile/Profile';
import TOS from '../pages/SignUp/Contract/TOS';
import PrivacyPolicy from '../pages/SignUp/Contract/PrivacyPolicy';
import Setting from '../pages/Profile/Setting';

const Stack = createNativeStackNavigator();

export default function ProfileNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{headerShown: false}}
      initialRouteName={ProfileScreen.PROFILE}>
      <Stack.Screen name={ProfileScreen.PROFILE} component={Profile} />
      <Stack.Screen name={ProfileScreen.SETTING} component={Setting} />
      <Stack.Screen name={ProfileScreen.TERMS_OF_SERVICE} component={TOS} />
      <Stack.Screen
        name={ProfileScreen.PRIVACY_POLICY}
        component={PrivacyPolicy}
      />
    </Stack.Navigator>
  );
}
=======
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import {ProfileScreen} from '../constants/ScreenNames';

import Profile from '../pages/Profile/Profile';
import TOS from '../pages/SignUp/Contract/TOS';
import PrivacyPolicy from '../pages/SignUp/Contract/PrivacyPolicy';

const Stack = createNativeStackNavigator();

export default function ProfileNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{headerShown: false}}
      initialRouteName={ProfileScreen.PROFILE}>
      <Stack.Screen name={ProfileScreen.PROFILE} component={Profile} />
      <Stack.Screen name={ProfileScreen.TERMS_OF_SERVICE} component={TOS} />
      <Stack.Screen
        name={ProfileScreen.PRIVACY_POLICY}
        component={PrivacyPolicy}
      />
    </Stack.Navigator>
  );
}
>>>>>>> 07b0382 (feat: 서버개발)
