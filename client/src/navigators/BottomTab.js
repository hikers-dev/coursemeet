<<<<<<< HEAD
import {NavigationContainer} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';

import {BOTTOM_TAB_HEIGHT} from '../constants/Constants';
import {BottomTabs} from '../constants/ScreenNames';
import {Host} from 'react-native-portalize';
import GlobalColor from '../GlobalColor';
import Icons from '../assets/svg';

import HomeNavigator from './HomeNavigator';
import MapNavigator from './MapNavigator';
import ExercisingNavigator from './ExercisingNavigator';
import Chart from '../pages/Chart/Chart';
import ProfileNavigator from './ProfileNavigator';
import {Text4Regular, Text7Bold} from '../components/FontText';

// TODO: Active된 탭의 라벨 텍스트 굵기 변경

const Tab = createBottomTabNavigator();

const MyTabs = () => {
  const CustomLabel = ({focused, children}) => {
    const color = focused ? GlobalColor.Orange[1] : GlobalColor.GrayScale[50];
    const LabelText = focused ? Text7Bold : Text4Regular;

    return (
      <LabelText
        style={{
          color,
          fontSize: 12,
        }}>
        {children}
      </LabelText>
    );
  };

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarStyle: {height: BOTTOM_TAB_HEIGHT},
        headerShown: false,
      }}
      initialRouteName={BottomTabs.HOME}>
      <Tab.Screen
        name={BottomTabs.HOME}
        component={HomeNavigator}
        options={{
          tabBarLabel: ({focused}) => {
            return <CustomLabel focused={focused}>홈</CustomLabel>;
          },
          // tabBarBadge: 4,
          tabBarIcon: ({focused}) => <Icons.TabHomeIcon focused={focused} />,
        }}
      />
      <Tab.Screen
        name={BottomTabs.MAP}
        component={MapNavigator}
        options={{
          tabBarLabel: ({focused}) => {
            return <CustomLabel focused={focused}>지도</CustomLabel>;
          },
          tabBarIcon: ({focused}) => <Icons.TabMapIcon focused={focused} />,
        }}
      />
      <Tab.Screen
        name={BottomTabs.EXERCISING}
        component={ExercisingNavigator}
        options={{
          tabBarLabel: ({focused}) => {
            return <CustomLabel focused={focused}>운동하기</CustomLabel>;
          },
          tabBarIcon: ({focused}) => (
            <Icons.TabExercisingIcon focused={focused} />
          ),
        }}
      />
      {/* NOTE: 2차 mvp까지 차트는 제외 */}
      {/* <Tab.Screen
        name="ChartTab"
        component={Chart}
        options={{
          tabBarLabel: '차트',
          tabBarIcon: ({focused}) => <Icons.TabChartIcon focused={focused} />,
        }}
      /> */}
      <Tab.Screen
        name={BottomTabs.PROFILE}
        component={ProfileNavigator}
        options={{
          tabBarLabel: ({focused}) => {
            return <CustomLabel focused={focused}>마이페이지</CustomLabel>;
          },
          tabBarIcon: ({focused}) => <Icons.TabProfileIcon focused={focused} />,
        }}
      />
    </Tab.Navigator>
  );
};

export default function BottomTab() {
  return (
    <NavigationContainer>
      <Host>
        <MyTabs />
      </Host>
    </NavigationContainer>
  );
}
=======
import {
  createStaticNavigation,
  NavigationContainer,
} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';

import {BOTTOM_TAB_HEIGHT} from '../constants/Constants';
import GlobalColor from '../GlobalColor';
import Icons from '../assets/svg';

import HomeNavigator from './HomeNavigator';
import MapNavigator from './MapNavigator';
import ExercisingNavigator from './ExercisingNavigator';
import Chart from '../pages/Chart/Chart';
import ProfileNavigator from './ProfileNavigator';
import {Host} from 'react-native-portalize';

// TODO: Active된 탭의 라벨 텍스트 굵기 변경

const Tab = createBottomTabNavigator();

const MyTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={{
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
      }}
      initialRouteName="HomeTab">
      <Tab.Screen
        name="HomeTab"
        component={HomeNavigator}
        options={{
          tabBarLabel: '홈',
          // tabBarBadge: 4,
          tabBarIcon: ({focused}) => <Icons.TabHomeIcon focused={focused} />,
        }}
      />
      <Tab.Screen
        name="MapTab"
        component={MapNavigator}
        options={{
          tabBarLabel: '지도',
          tabBarIcon: ({focused}) => <Icons.TabMapIcon focused={focused} />,
        }}
      />
      <Tab.Screen
        name="ExercisingTab"
        component={ExercisingNavigator}
        options={{
          tabBarLabel: '운동하기',
          tabBarIcon: ({focused}) => (
            <Icons.TabExercisingIcon focused={focused} />
          ),
        }}
      />
      {/* NOTE: 2차 mvp까지 차트는 제외 */}
      {/* <Tab.Screen
        name="ChartTab"
        component={Chart}
        options={{
          tabBarLabel: '차트',
          tabBarIcon: ({focused}) => <Icons.TabChartIcon focused={focused} />,
        }}
      /> */}
      <Tab.Screen
        name="ProfileTab"
        component={ProfileNavigator}
        options={{
          tabBarLabel: '마이페이지',
          tabBarIcon: ({focused}) => <Icons.TabProfileIcon focused={focused} />,
        }}
      />
    </Tab.Navigator>
  );
};

export default function BottomTab() {
  return (
    <NavigationContainer>
      <Host>
        <MyTabs />
      </Host>
    </NavigationContainer>
  );
}
>>>>>>> 07b0382 (feat: 서버개발)
