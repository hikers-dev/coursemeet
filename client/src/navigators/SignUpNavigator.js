import {StatusBar} from 'react-native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {createStaticNavigation} from '@react-navigation/native';

import {signUpScreen} from '../constants/screenNames';

import SignUp from '../pages/SignUp/SignUp';
import Contract from '../pages/SignUp/Contract';
import TOS from '../pages/SignUp/Contract/TOS';
import PrivacyPolicy from '../pages/SignUp/Contract/PrivacyPolicy';
import LocationService from '../pages/SignUp/Contract/LocationService';
import Marketing from '../pages/SignUp/Contract/Marketing';
import Permissions from '../pages/SignUp/Permissions';
import Nickname from '../pages/SignUp/Nickname';

const SignUpNavigator = createNativeStackNavigator({
  screens: {
    [signUpScreen.SIGNUP]: {
      screen: SignUp,
    },
    [signUpScreen.CONTRACT]: {
      screen: Contract,
    },
    [signUpScreen.CONTRACT_TOS]: {
      screen: TOS,
    },
    [signUpScreen.CONTRACT_PRIVACY_POLICY]: {
      screen: PrivacyPolicy,
    },
    [signUpScreen.CONTRACT_LOCATION]: {
      screen: LocationService,
    },
    [signUpScreen.CONTRACT_MARKETING]: {
      screen: Marketing,
    },
    [signUpScreen.PERMISSIONS]: {
      screen: Permissions,
    },
    [signUpScreen.NICKNAME]: {
      screen: Nickname,
    },
  },
  screenOptions: {
    headerShown: false,
  },
  initialRouteName: signUpScreen.SIGNUP,
});

const Navigation = createStaticNavigation(SignUpNavigator);
export default function SignUpPages() {
  return (
    <>
      <StatusBar
        animated={true}
        translucent={true}
        backgroundColor="transparent"
        barStyle="light-content"
      />
      <Navigation />
    </>
  );
}
