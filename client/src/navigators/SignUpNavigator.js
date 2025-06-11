import {StatusBar} from 'react-native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {createStaticNavigation} from '@react-navigation/native';

import {SignUpProvider} from '../contexts/SignUpContext';
import {SignUpScreen} from '../constants/ScreenNames';

import SignUp from '../pages/SignUp/SignUp';
// import Contract from '../pages/SignUp/Contract';
// import TOS from '../pages/SignUp/Contract/TOS';
// import PrivacyPolicy from '../pages/SignUp/Contract/PrivacyPolicy';
// import LocationService from '../pages/SignUp/Contract/LocationService';
// import Marketing from '../pages/SignUp/Contract/Marketing';
// import Permissions from '../pages/SignUp/Permissions';
// import Nickname from '../pages/SignUp/Nickname';

const SignUpNavigator = createNativeStackNavigator({
  screens: {
    [SignUpScreen.SIGNUP]: {
      screen: SignUp,
    },
    // [SignUpScreen.CONTRACT]: {
    //   screen: Contract,
    // },
    // [SignUpScreen.CONTRACT_TOS]: {
    //   screen: TOS,
    // },
    // [SignUpScreen.CONTRACT_PRIVACY_POLICY]: {
    //   screen: PrivacyPolicy,
    // },
    // [SignUpScreen.CONTRACT_LOCATION]: {
    //   screen: LocationService,
    // },
    // [SignUpScreen.CONTRACT_MARKETING]: {
    //   screen: Marketing,
    // },
    // [SignUpScreen.PERMISSIONS]: {
    //   screen: Permissions,
    // },
    // [SignUpScreen.NICKNAME]: {
    //   screen: Nickname,
    // },
  },
  screenOptions: {
    headerShown: false,
  },
  initialRouteName: SignUpScreen.SIGNUP,
});

const Navigation = createStaticNavigation(SignUpNavigator);
export default function SignUpPages() {
  return (
    <SignUpProvider>
      <StatusBar
        animated={true}
        translucent={true}
        backgroundColor="transparent"
        barStyle="light-content"
      />
      <Navigation />
    </SignUpProvider>
  );
}
