<<<<<<< HEAD
import {Linking, Platform} from 'react-native';
import {
  check,
  checkNotifications,
  PERMISSIONS,
  request,
  requestNotifications,
  RESULTS,
} from 'react-native-permissions';

const isGranted = {
  // 해당 디바이스에서 사용 불가능.
  [RESULTS.UNAVAILABLE]: false,
  // 권한 요청 가능
  [RESULTS.DENIED]: false,
  // 권한 거절됨
  [RESULTS.BLOCKED]: false,
  // 권한 허용됨
  [RESULTS.GRANTED]: true,
  // 권한 일부 허용됨
  [RESULTS.LIMITED]: true,
};

/**
 * 권한 요청
 * @param {Permission} permission - 권한
 * @returns {Promise<boolean>}
 */
export const requestPermission = async permission => {
  try {
    const result = await check(permission);
    if (isGranted[result]) return true;
    switch (result) {
      case RESULTS.DENIED:
        return isGranted[await request(permission)];
      case RESULTS.BLOCKED:
        // TODO: 팝업 띄운 후 어플 설정 화면으로 이동.
        Linking.openSettings();
        return false;
      case RESULTS.UNAVAILABLE:
        // NOTE: 이 부분은 아직 생각해본 적 없음
        return false;
    }
  } catch (err) {
    console.log('[Permissions.requestPermission] 권한 요청 중 에러: ', err);
    return false;
  }
};

/**
 * 위치 권한 요청.
 * (요청할 수 없으면 설정 화면으로 이동)
 * @returns {Promise<boolean>}
 */
export const requireLocationPermission = async () => {
  try {
    if (Platform.OS === 'android') {
      const isGranted = await requestPermission(
        PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION,
      );
      return isGranted;
    } else {
      /* ios는 아직 구현 중 아님
      const locationAlways = await requestPermission(
        PERMISSIONS.IOS.LOCATION_ALWAYS,
      );
      const locationWhenInUse = await requestPermission(
        PERMISSIONS.IOS.LOCATION_WHEN_IN_USE,
      );
      return locationAlways && locationWhenInUse;
      */
      return false;
    }
  } catch (err) {
    console.log(
      '[Permissions.requireLocationPermission] 권한 요청 중 에러: ',
      err,
    );
    return false;
  }
};

/**
 * 활동 권한 요청.
 * (요청할 수 없으면 설정 화면으로 이동)
 * @returns {Promise<boolean>}
 */
export const requireActivityPermission = async () => {
  try {
    if (Platform.OS === 'android') {
      const isGranted = await requestPermission(
        PERMISSIONS.ANDROID.ACTIVITY_RECOGNITION,
      );
      return isGranted;
    }
  } catch (err) {
    console.log(
      '[Permissions.requireActivityPermission] 권한 요청 중 에러: ',
      err,
    );
    return false;
  }
};

/**
 * 미디어 권한 요청.
 * (요청할 수 없으면 설정 화면으로 이동)
 * @returns {Promise<boolean>}
 */
export const requireMediaPermission = async () => {
  try {
    if (Platform.OS === 'android') {
      const isGranted = await requestPermission(
        PERMISSIONS.ANDROID.READ_MEDIA_IMAGES,
      );
      return isGranted;
    }
  } catch (err) {
    console.log(
      '[Permissions.requireMediaPermission] 권한 요청 중 에러: ',
      err,
    );
    return false;
  }
};

/**
 * 알림 권한 요청.
 * (요청할 수 없으면 설정 화면으로 이동)
 * @returns {Promise<boolean>}
 */
export const requireNotificationPermission = async () => {
  try {
    // check를 굳이 할 필요는 없음.
    const state = await checkNotifications();
    if (isGranted[state]) return true;
    const result = await requestNotifications();
    return isGranted[result];
  } catch (err) {
    console.log(
      '[Permissions.requireNotificationPermission] 권한 요청 중 에러: ',
      err,
    );
    return false;
  }
};

/**
 * 모든 권한 요청.
 * (요청할 수 없으면 설정 화면으로 이동)
 * @returns {Promise<boolean>}
 */
export const requireAllPermissions = async () => {
  try {
    const locationPermission = await requireLocationPermission();
    const activityPermission = await requireActivityPermission();
    const mediaPermission = await requireMediaPermission();
    const notificationPermission = await requireNotificationPermission();
    return (
      locationPermission &&
      activityPermission &&
      mediaPermission &&
      notificationPermission
    );
  } catch (err) {
    console.log('[Permissions.requireAllPermissions] 권한 요청 중 에러: ', err);
    return false;
  }
};
=======
import {Linking, Platform} from 'react-native';
import {
  check,
  checkNotifications,
  PERMISSIONS,
  request,
  requestNotifications,
  RESULTS,
} from 'react-native-permissions';

const isGranted = {
  // 해당 디바이스에서 사용 불가능.
  [RESULTS.UNAVAILABLE]: false,
  // 권한 요청 가능
  [RESULTS.DENIED]: false,
  // 권한 거절됨
  [RESULTS.BLOCKED]: false,
  // 권한 허용됨
  [RESULTS.GRANTED]: true,
  // 권한 일부 허용됨
  [RESULTS.LIMITED]: true,
};

/**
 * 권한 요청
 * @param {Permission} permission - 권한
 * @returns {Promise<boolean>}
 */
export const requestPermission = async permission => {
  try {
    const result = await check(permission);
    if (isGranted[result]) return true;
    switch (result) {
      case RESULTS.DENIED:
        return isGranted[await request(permission)];
      case RESULTS.BLOCKED:
        // TODO: 팝업 띄운 후 어플 설정 화면으로 이동.
        Linking.openSettings();
        return false;
      case RESULTS.UNAVAILABLE:
        // NOTE: 이 부분은 아직 생각해본 적 없음
        return false;
    }
  } catch (err) {
    console.log('[Permissions.requestPermission] 권한 요청 중 에러: ', err);
    return false;
  }
};

/**
 * 위치 권한 요청.
 * (요청할 수 없으면 설정 화면으로 이동)
 * @returns {Promise<boolean>}
 */
export const requireLocationPermission = async () => {
  try {
    if (Platform.OS === 'android') {
      const isGranted = await requestPermission(
        PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION,
      );
      return isGranted;
    } else {
      /* ios는 아직 구현 중 아님
      const locationAlways = await requestPermission(
        PERMISSIONS.IOS.LOCATION_ALWAYS,
      );
      const locationWhenInUse = await requestPermission(
        PERMISSIONS.IOS.LOCATION_WHEN_IN_USE,
      );
      return locationAlways && locationWhenInUse;
      */
      return false;
    }
  } catch (err) {
    console.log(
      '[Permissions.requireLocationPermission] 권한 요청 중 에러: ',
      err,
    );
    return false;
  }
};

/**
 * 활동 권한 요청.
 * (요청할 수 없으면 설정 화면으로 이동)
 * @returns {Promise<boolean>}
 */
export const requireActivityPermission = async () => {
  try {
    if (Platform.OS === 'android') {
      const isGranted = await requestPermission(
        PERMISSIONS.ANDROID.ACTIVITY_RECOGNITION,
      );
      return isGranted;
    }
  } catch (err) {
    console.log(
      '[Permissions.requireActivityPermission] 권한 요청 중 에러: ',
      err,
    );
    return false;
  }
};

/**
 * 미디어 권한 요청.
 * (요청할 수 없으면 설정 화면으로 이동)
 * @returns {Promise<boolean>}
 */
export const requireMediaPermission = async () => {
  try {
    if (Platform.OS === 'android') {
      const isGranted = await requestPermission(
        PERMISSIONS.ANDROID.READ_MEDIA_IMAGES,
      );
      return isGranted;
    }
  } catch (err) {
    console.log(
      '[Permissions.requireMediaPermission] 권한 요청 중 에러: ',
      err,
    );
    return false;
  }
};

/**
 * 알림 권한 요청.
 * (요청할 수 없으면 설정 화면으로 이동)
 * @returns {Promise<boolean>}
 */
export const requireNotificationPermission = async () => {
  try {
    // check를 굳이 할 필요는 없음.
    const state = await checkNotifications();
    if (isGranted[state]) return true;
    const result = await requestNotifications();
    return isGranted[result];
  } catch (err) {
    console.log(
      '[Permissions.requireNotificationPermission] 권한 요청 중 에러: ',
      err,
    );
    return false;
  }
};

/**
 * 모든 권한 요청.
 * (요청할 수 없으면 설정 화면으로 이동)
 * @returns {Promise<boolean>}
 */
export const requireAllPermissions = async () => {
  try {
    const locationPermission = await requireLocationPermission();
    const activityPermission = await requireActivityPermission();
    const mediaPermission = await requireMediaPermission();
    const notificationPermission = await requireNotificationPermission();
    return (
      locationPermission &&
      activityPermission &&
      mediaPermission &&
      notificationPermission
    );
  } catch (err) {
    console.log('[Permissions.requireAllPermissions] 권한 요청 중 에러: ', err);
    return false;
  }
};
>>>>>>> 07b0382 (feat: 서버개발)
