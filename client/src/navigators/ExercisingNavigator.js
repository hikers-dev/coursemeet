<<<<<<< HEAD
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import {ExercisingScreen} from '../constants/ScreenNames';

import {ExercisingProvider} from '../contexts/ExercisingContext';
import ReadyPage from '../pages/Exercising/ReadyPage';
import Exercising from '../pages/Exercising/Exercising';
import ResultPage from '../pages/Exercising/ResultPage';

const Stack = createNativeStackNavigator();

export default function ExercisingNavigator() {
  return (
    <ExercisingProvider>
      <Stack.Navigator
        screenOptions={{headerShown: false}}
        initialRouteName={ExercisingScreen.READY}>
        <Stack.Screen name={ExercisingScreen.READY} component={ReadyPage} />
        <Stack.Screen
          name={ExercisingScreen.EXERCISING}
          component={Exercising}
        />
        <Stack.Screen name={ExercisingScreen.RESULT} component={ResultPage} />
      </Stack.Navigator>
    </ExercisingProvider>
  );
}
=======
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import {ExercisingScreen} from '../constants/ScreenNames';

import {ExercisingProvider} from '../contexts/ExercisingContext';
import ReadyPage from '../pages/Exercising/ReadyPage';
import Exercising from '../pages/Exercising/Exercising';
import ResultPage from '../pages/Exercising/ResultPage';

const Stack = createNativeStackNavigator();

export default function ExercisingNavigator() {
  return (
    <ExercisingProvider>
      <Stack.Navigator
        screenOptions={{headerShown: false}}
        initialRouteName={ExercisingScreen.READY}>
        <Stack.Screen name={ExercisingScreen.READY} component={ReadyPage} />
        <Stack.Screen
          name={ExercisingScreen.EXERCISING}
          component={Exercising}
        />
        <Stack.Screen name={ExercisingScreen.RESULT} component={ResultPage} />
      </Stack.Navigator>
    </ExercisingProvider>
  );
}
>>>>>>> 07b0382 (feat: 서버개발)
