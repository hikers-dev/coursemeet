import {Linking, Platform} from 'react-native';
import {
  check,
  checkMultiple,
  PERMISSIONS,
  request,
  requestMultiple,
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

export const requirePermission = async permission => {
  try {
    const checkPermissionState = async () => {
      const result = await check(permission);

      if (isGranted[result]) return true;
      return await requestPermission(result);
    };

    const requestPermission = async result => {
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
    };

    return checkPermissionState();
  } catch (err) {
    console.log('[Permissions.requirePermission] 권한 요청 중 에러: ', err);
    return false;
  }
};

/* 
하 일단 제작 중지
꼭 필요한 것도 아님
export const requireMultiplePermissions = async permissions => {
  try {
    const checkMultiplePermissionState = async () => {
      const results = await checkMultiple(permissions);

      if (Object.values(results).every(result => isGranted[result])) return true;
      return await requestMultiplePermission(results);
    };

    const requestMultiplePermission = async results => {
      switch (results) {
        case RESULTS.DENIED:
          return Object.values(await requestMultiple(permissions)).every(result => isGranted[result])
        case RESULTS.BLOCKED:
          Linking.openSettings();
          return false;
        case RESULTS.UNAVAILABLE:
          return false;
      }
    };

    return checkMultiplePermissionState();
  } catch (err) {
    console.log(
      '[Permissions.requireMultiplePermissions] 권한 요청 중 에러: ',
      err,
    );
    return false;
  }
};
*/

/* 참고용 코드
const requestLocationPermission = async () => {
  if (Platform.OS === 'android') {
    try {
      const permissions = [
        PERMISSIONS.ANDROID.ACCESS_COARSE_LOCATION,
        PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION,
        // PERMISSIONS.ANDROID.ACCESS_BACKGROUND_LOCATION,
      ];

      // ✅ Android 9(API 28) 이상일 경우 Foreground Service 권한 추가
      if (
        parseInt(Platform.Version, 10) >= 28 &&
        PermissionsAndroid.PERMISSIONS.FOREGROUND_SERVICE
      ) {
        permissions.push(PermissionsAndroid.PERMISSIONS.FOREGROUND_SERVICE);
      }

      // ✅ Android 13(API 33) 이상일 경우 POST_NOTIFICATIONS 추가
      if (parseInt(Platform.Version, 10) >= 33) {
        permissions.push(PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS);
      }      

      const granted = await requestMultiple(permissions);

      return (
        granted[PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION] ===
          PermissionsAndroid.RESULTS.GRANTED &&
        granted[PermissionsAndroid.PERMISSIONS.ACCESS_COARSE_LOCATION] ===
          PermissionsAndroid.RESULTS.GRANTED &&
        granted[PermissionsAndroid.PERMISSIONS.ACCESS_BACKGROUND_LOCATION] ===
          PermissionsAndroid.RESULTS.GRANTED &&
        (parseInt(Platform.Version, 10) < 28 ||
          (PermissionsAndroid.PERMISSIONS.FOREGROUND_SERVICE &&
            granted[PermissionsAndroid.PERMISSIONS.FOREGROUND_SERVICE] ===
              PermissionsAndroid.RESULTS.GRANTED)) &&
        (parseInt(Platform.Version, 10) < 33 ||
          granted[PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS] ===
            PermissionsAndroid.RESULTS.GRANTED)
      );
    } catch (err) {
      console.warn('❌ 권한 요청 실패:', err);
      return false;
    }
  }
  return true;
};
*/

export const requestLocationPermission = async () => {
  try {
    if (Platform.OS === 'android') {
      const coarseLocation = await requirePermission(
        PERMISSIONS.ANDROID.ACCESS_COARSE_LOCATION,
      );
      const fineLocation = await requirePermission(
        PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION,
      );
      return coarseLocation && fineLocation;
    } else {
      /* ios는 아직 구현 중 아님
      const locationAlways = await requirePermission(
        PERMISSIONS.IOS.LOCATION_ALWAYS,
      );
      const locationWhenInUse = await requirePermission(
        PERMISSIONS.IOS.LOCATION_WHEN_IN_USE,
      );
      return locationAlways && locationWhenInUse;
      */
      return false;
    }
  } catch (err) {
    console.log(
      '[Permissions.requestLocationPermission] 권한 요청 중 에러: ',
      err,
    );
    return false;
  }
};
