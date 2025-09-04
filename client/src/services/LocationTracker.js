<<<<<<< HEAD
import ReactNativeForegroundService from '@supersami/rn-foreground-service';
import Geolocation from 'react-native-geolocation-service';
import {CalculateCalories, HaversineDistance} from '../utils/Metrics';
export const startForegroundService = () => {
  ReactNativeForegroundService.start({
    id: 1,
    title: '운동 기록 추적',
    message: '백그라운드에서 운동 기록을 추적합니다.',
    icon: 'ic_launcher',
    ServiceType: 'location',
  });
};

export const stopForegroundService = () => {
  ReactNativeForegroundService.stopAll();
};

export const addLocationTrackingTask = (onSuccess, setRoutes, activityType) => {
  ReactNativeForegroundService.add_task(
    () => {
      startWatchingPosition(onSuccess, setRoutes, null, activityType);
    },
    {
      delay: 5000,
      onLoop: true,
      taskId: 'locationTrackingTask',
    },
  );
};

// 위치 추적을 위한 선언 변수
let watchId = null;
let elevation = 0;
let distance = 0;
let localRoutes = [];

export const startWatchingPosition = (
  onSuccess,
  setRoutes,
  onError,
  activityType,
) => {
  if (watchId !== null) {
    return;
  }
  watchId = Geolocation.watchPosition(
    position => {
      const newCoord = {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        altitude: position.coords.altitude ?? 0,
      };

      localRoutes.push(newCoord);
      const cleanRoutes = localRoutes.map(({latitude, longitude}) => ({
        latitude,
        longitude,
      }));
      setRoutes(cleanRoutes);
      const len = localRoutes.length;
      if (len < 2) return;
      const prev = localRoutes[len - 2];
      const curr = localRoutes[len - 1];

      const calories = CalculateCalories(distance, activityType); // 'run' 또는 'walk'로 가능

      // 고도 차이 계산
      if (curr.altitude > prev.altitude) {
        elevation += curr.altitude - prev.altitude;
      }
      // 거리 계산
      distance += HaversineDistance(curr, prev) / 1000;
      const metrics = {
        distance,
        calories,
        elevation,
        routes: cleanRoutes,
      };
      onSuccess(metrics);
      console.log('coordinates:', cleanRoutes);
    },
    error => {
      console.error('위치 추적 오류:', error);
      if (error.code === 1) {
        console.log(
          '위치 권한이 거부되었습니다. 설정에서 권한을 허용해주세요.',
        );
      } else if (error.code === 2) {
        console.log('위치를 찾을 수 없습니다. GPS가 켜져 있는지 확인해주세요.');
      } else {
        console.log('알 수 없는 오류가 발생했습니다:', error.message);
      }
      if (onError) {
        onError(error);
      }
    },
    {
      accuracy: {
        android: 'high',
      },
      enableHighAccuracy: true,
      interval: 5000, // 5초마다 위치 업데이트
      distanceFilter: 0,
    },
  );
};
export const stopWatchingPosition = () => {
  if (watchId !== null) {
    Geolocation.clearWatch(watchId);
    watchId = null;
    elevation = 0;
    distance = 0;
    localRoutes = [];
  }
};
=======
import ReactNativeForegroundService from '@supersami/rn-foreground-service';
import Geolocation from 'react-native-geolocation-service';
import {CalculateCalories, haversineDistance} from '../utils/Metrics';
export const startForegroundService = () => {
  ReactNativeForegroundService.start({
    id: 1,
    title: '운동 기록 추적',
    message: '백그라운드에서 운동 기록을 추적합니다.',
    icon: 'ic_launcher',
    ServiceType: 'location',
  });
};

export const stopForegroundService = () => {
  ReactNativeForegroundService.stopAll();
};

export const addLocationTrackingTask = (onSuccess, activityType) => {
  ReactNativeForegroundService.add_task(
    () => {
      startWatchingPosition(onSuccess, null, activityType);
    },
    {
      delay: 5000,
      onLoop: true,
      taskId: 'locationTrackingTask',
    },
  );
};

// 위치 추적을 위한 선언 변수
let watchId = null;
let routes = [];
let elevation = 0;
let distance = 0;

export const startWatchingPosition = (onSuccess, onError, activityType) => {
  if (watchId !== null) {
    return;
  }
  watchId = Geolocation.watchPosition(
    position => {
      routes.push(position.coords);
      const len = routes.length;
      if (len < 2) return;
      const prev = routes[len - 2];
      const curr = routes[len - 1];

      const calories = CalculateCalories(distance, activityType); // 'run' 또는 'walk'로 가능

      // 고도 차이 계산
      if (curr.altitude > prev.altitude) {
        elevation += curr.altitude - prev.altitude;
      }
      // 거리 계산
      distance += haversineDistance(curr, prev) / 1000;
      const metrics = {
        distance,
        calories,
        elevation,
        routes,
      };
      onSuccess(metrics);
      console.log(
        'coordinates: ' +
          curr.latitude +
          ',' +
          curr.longitude +
          ',' +
          altitude +
          '\n',
      );
    },
    error => {
      console.error('위치 추적 오류:', error);
      if (error.code === 1) {
        console.log(
          '위치 권한이 거부되었습니다. 설정에서 권한을 허용해주세요.',
        );
      } else if (error.code === 2) {
        console.log('위치를 찾을 수 없습니다. GPS가 켜져 있는지 확인해주세요.');
      } else {
        console.log('알 수 없는 오류가 발생했습니다:', error.message);
      }
      if (onError) {
        onError(error);
      }
    },
    {
      accuracy: {
        android: 'high',
      },
      enableHighAccuracy: true,
      interval: 5000, // 5초마다 위치 업데이트
      distanceFilter: 0,
    },
  );
};
export const stopWatchingPosition = () => {
  if (watchId !== null) {
    Geolocation.clearWatch(watchId);
    watchId = null;
    routes = [];
    elevation = 0;
    distance = 0;
  }
};
>>>>>>> 07b0382 (feat: 서버개발)
