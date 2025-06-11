import {createNativeStackNavigator} from '@react-navigation/native-stack';

import {MapScreen} from '../constants/ScreenNames';

import Map from '../pages/Map/Map';
import CourseDetail from '../pages/Map/CourseDetail';

const MapNavigator = createNativeStackNavigator({
  screens: {
    [MapScreen.MAP]: {
      screen: Map,
    },
    [MapScreen.COURSE_DETAIL]: {
      screen: CourseDetail,
    },
  },
  screenOptions: {
    headerShown: false,
  },
  initialRouteName: MapScreen.MAP,
});

export default MapNavigator;
