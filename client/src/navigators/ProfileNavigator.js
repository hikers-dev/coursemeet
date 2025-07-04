import {createNativeStackNavigator} from '@react-navigation/native-stack';

import {ProfileScreen} from '../constants/ScreenNames';

import Profile from '../pages/Profile/Profile';
import TOS from '../pages/SignUp/Contract/TOS';
import PrivacyPolicy from '../pages/SignUp/Contract/PrivacyPolicy';

const ProfileNavigator = createNativeStackNavigator({
  screens: {
    [ProfileScreen.PROFILE]: {
      screen: Profile,
    },
    [ProfileScreen.TERMS_OF_SERVICE]: {
      screen: TOS,
    },
    [ProfileScreen.PRIVACY_POLICY]: {
      screen: PrivacyPolicy,
    },
  },
  screenOptions: {
    headerShown: false,
  },
  initialRouteName: ProfileScreen.PROFILE,
});

export default ProfileNavigator;
