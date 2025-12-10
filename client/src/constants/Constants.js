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
  // JWT_ACCESS_TOKEN: 'jwt_access_token',
  JWT_REFRESH_TOKEN: 'jwt_refresh_token',
  KAKAO_ACCESS_TOKEN: 'kakao_access_token',
  KAKAO_REFRESH_TOKEN: 'kakao_refresh_token',
  // NICKNAME: 'nickname',
  // EMAIL: 'email',
};
