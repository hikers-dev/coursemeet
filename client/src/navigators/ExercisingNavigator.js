import {createNativeStackNavigator} from '@react-navigation/native-stack';

import {exercisingScreen} from '../constants/screenNames';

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
        initialRouteName={exercisingScreen.READY}>
        <Stack.Screen name={exercisingScreen.READY} component={ReadyPage} />
        <Stack.Screen
          name={exercisingScreen.EXERCISING}
          component={Exercising}
        />
        <Stack.Screen name={exercisingScreen.RESULT} component={ResultPage} />
      </Stack.Navigator>
    </ExercisingProvider>
  );
}
