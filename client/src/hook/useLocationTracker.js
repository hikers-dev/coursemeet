import {useState, useRef} from 'react';
import {addLocationTrackingTask} from '../services/LocationTracker';
import {
  startForegroundService,
  stopForegroundService,
  stopWatchingPosition,
} from '../services/LocationTracker';

export const useLocationTracker = (activityType = 'walk', duration) => {
  const [metrics, setMetrics] = useState(null);
  const tracking = useRef(false);

  const startTracking = () => {
    if (tracking.current) return;
    tracking.current = true;

    startForegroundService();
    addLocationTrackingTask(setMetrics, activityType);
  };

  const stopTracking = () => {
    if (!tracking.current) return;
    tracking.current = false;

    stopForegroundService();
    stopWatchingPosition();
    setMetrics(null); // 기록 초기화
  };

  return {metrics, startTracking, stopTracking};
};
// 사용 예시:
// const {metrics, startTracking, stopTracking} = useLocationTracker('run');
