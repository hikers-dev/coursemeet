import {useNavigation} from '@react-navigation/native';
import {bottomTabs, homeScreen} from '@constants/screenNames';

export const useProfileNavigation = (): {
  goToOtherProfile: (userId: number) => void;
} => {
  const navigation = useNavigation();

  const goToOtherProfile = userId => {
    navigation.navigate(bottomTabs.HOME, {
      screen: homeScreen.PROFILE_OTHER,
      params: {userId},
    });
  };

  return {goToOtherProfile};
};
