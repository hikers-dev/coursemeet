<<<<<<< HEAD
import {Dimensions, StatusBar} from 'react-native';

export const BOTTOM_TAB_HEIGHT = 54;
/**
 * WINDOW: Size of the visible Application window.
 * SCREEN: Size of the device's screen.
 */
export const {height: WINDOW_HEIGHT, width: WINDOW_WIDTH} =
  Dimensions.get('window');
export const {height: SCREEN_HEIGHT, width: SCREEN_WIDTH} =
  Dimensions.get('window');

export const ANDROID_STATUS_BAR_HEIGHT = StatusBar.currentHeight;

export const STORAGE_KEYS = {
  JWT: 'jwt',
  KAKAO_ACCESS_TOKEN: 'kakao_access_token',
  KAKAO_REFRESH_TOKEN: 'kakao_refresh_token',
  NICKNAME: 'nickname',
  EMAIL: 'email',
};
=======
import {Dimensions} from 'react-native';

export const BOTTOM_TAB_HEIGHT = 54;
/**
 * WINDOW: Size of the visible Application window.
 * SCREEN: Size of the device's screen.
 */
export const {height: WINDOW_HEIGHT, width: WINDOW_WIDTH} =
  Dimensions.get('window');
export const {height: SCREEN_HEIGHT, width: SCREEN_WIDTH} =
  Dimensions.get('window');

export const STORAGE_KEYS = {
  JWT: 'jwt',
  KAKAO_ACCESS_TOKEN: 'kakao_access_token',
  KAKAO_REFRESH_TOKEN: 'kakao_refresh_token',
  NICKNAME: 'nickname',
  EMAIL: 'email',
};
>>>>>>> 07b0382 (feat: 서버개발)
