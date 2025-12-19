import {createNativeStackNavigator} from '@react-navigation/native-stack';

import {profileScreen} from '../constants/screenNames';

import Profile from '../pages/Profile/Profile';
import ProfileOther from '../pages/Profile/ProfileOther';
import TOS from '../pages/SignUp/Contract/TOS';
import PrivacyPolicy from '../pages/SignUp/Contract/PrivacyPolicy';
import Setting from '../pages/Profile/Setting';

const Stack = createNativeStackNavigator();

export default function ProfileNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{headerShown: false}}
      initialRouteName={profileScreen.PROFILE}>
      <Stack.Screen name={profileScreen.PROFILE} component={Profile} />
      <Stack.Screen
        name={profileScreen.PROFILE_OTHER}
        component={ProfileOther}
      />
      <Stack.Screen name={profileScreen.SETTING} component={Setting} />
      <Stack.Screen name={profileScreen.TERMS_OF_SERVICE} component={TOS} />
      <Stack.Screen
        name={profileScreen.PRIVACY_POLICY}
        component={PrivacyPolicy}
      />
    </Stack.Navigator>
  );
}
