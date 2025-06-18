import {createStaticNavigation} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';

import {BOTTOM_TAB_HEIGHT} from '../constants/Constants';
import GlobalColor from '../GlobalColor';
import Icons from '../assets/svg';

import HomeNavigator from './HomeNavigator';
import MapNavigator from './MapNavigator';
import Exercising from '../pages/Exercising/Exercising';
import Chart from '../pages/Chart/Chart';
import ProfileNavigator from './ProfileNavigator';

const Tabs = createBottomTabNavigator({
  screens: {
    HomeNavigator: {
      screen: HomeNavigator,
      options: {
        tabBarLabel: '홈',
        // tabBarBadge: 4,
        tabBarIcon: ({focused}) => <Icons.TabHomeIcon focused={focused} />,
      },
    },
    MapNavigator: {
      screen: MapNavigator,
      options: {
        tabBarLabel: '지도',
        tabBarIcon: ({focused}) => <Icons.TabMapIcon focused={focused} />,
      },
    },
    Exercising: {
      screen: Exercising,
      options: {
        tabBarLabel: '운동하기',
        tabBarIcon: ({focused}) => (
          <Icons.TabExercisingIcon focused={focused} />
        ),
      },
    },
    Chart: {
      screen: Chart,
      options: {
        tabBarLabel: '차트',
        tabBarIcon: ({focused}) => <Icons.TabChartIcon focused={focused} />,
      },
    },
    ProfileNavigator: {
      screen: ProfileNavigator,
      options: {
        tabBarLabel: '마이페이지',
        tabBarIcon: ({focused}) => <Icons.TabProfileIcon focused={focused} />,
      },
    },
  },
  screenOptions: {
    tabBarActiveTintColor: GlobalColor.Main.main,
    tabBarInactiveTintColor: GlobalColor.GrayScale[50],
    tabBarLabelStyle: {
      fontSize: 12,
      fontWeight: 400,
      fontStyle: 'normal',
      fontFamily: 'Pretendard-Regular',
    },
    tabBarStyle: {height: BOTTOM_TAB_HEIGHT},
    headerShown: false,
  },
  initialRouteName: 'HomeNavigator',
});

const Navigation = createStaticNavigation(Tabs);
export default function BottomTab() {
  return <Navigation />;
}
