import * as React from 'react';
import {createStaticNavigation} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';

import HomeNavigator from './HomeNavigator';
import MapNavigator from './MapNavigator';
import Exercising from '../pages/Exercising/Exercising';
import Chart from '../pages/Chart/Chart';
import Profile from '../pages/Profile/Profile';

import Icons from '../assets/svg';
import GlobalColor from '../GlobalColor';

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
    Profile: {
      screen: Profile,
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
    tabBarStyle: {
      // height: 54,
    },
    headerShown: false,
  },
  initialRouteName: 'HomeNavigator',
});

const Navigation = createStaticNavigation(Tabs);
export default function BottomTab() {
  return <Navigation />;
}
