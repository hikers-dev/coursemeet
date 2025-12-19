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

// NOTE: 텍스트 대치가 아니라 값 그 자체로 사용 가능할까
// 지금은 ExerciseType 사용하면 자동완성이 "running"등 텍스트로 뜸. 이걸 ExerciseMode를 사용해야하게끔?
export const EXERCISE_MODE = {
  RUNNING: 'running',
  WALKING: 'walking',
  HIKING: 'hiking',
  ALL: 'all',
} as const;
export type ExerciseType = (typeof EXERCISE_MODE)[keyof typeof EXERCISE_MODE];
