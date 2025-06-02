import {createNativeStackNavigator} from '@react-navigation/native-stack';

import {MapScreen} from '../constants/ScreenNames';

import Map from '../pages/Map/Map';

const MapNavigator = createNativeStackNavigator({
  screens: {
    [MapScreen.MAP]: {
      screen: Map,
    },
  },
  screenOptions: {
    headerShown: false,
  },
  initialRouteName: MapScreen.MAP,
});

export default MapNavigator;
