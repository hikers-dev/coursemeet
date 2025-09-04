/**
 * @format
 */

import {AppRegistry} from 'react-native';
import App from './src/App';
import {name as appName} from './app.json';
import ReactNativeForegroundService from '@supersami/rn-foreground-service';

ReactNativeForegroundService.register({
  config: {
    alert: true,
    onServiceErrorCallBack: () => console.error('foreground service error'),
  },
});
AppRegistry.registerComponent(appName, () => App);
