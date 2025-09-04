<<<<<<< HEAD
import {useState, useRef} from 'react';
import {
  startForegroundService,
  stopForegroundService,
  stopWatchingPosition,
  addLocationTrackingTask,
} from '../services/LocationTracker';

export default function useLocationTracker(setRoutes) {
  const [metrics, setMetrics] = useState({
    distance: 0,
    calories: 0,
    elevation: 0,
  });
  // routes: [{latitude, longitude}]
  const tracking = useRef(false);

  const startTracking = (activityType = 'walk') => {
    if (tracking.current) return;
    tracking.current = true;

    startForegroundService();
    addLocationTrackingTask(setMetrics, setRoutes, activityType);
  };

  const stopTracking = () => {
    if (!tracking.current) return;
    tracking.current = false;

    stopForegroundService();
    stopWatchingPosition();
  };
  const resetTrackingData = () => {
    setMetrics({
      distance: 0,
      calories: 0,
      elevation: 0,
    });
    setRoutes([]);
  };

  return {
    metrics,
    startTracking,
    stopTracking,
    resetTrackingData,
  };
}
=======
import {useState, useRef} from 'react';
import {
  startForegroundService,
  stopForegroundService,
  stopWatchingPosition,
  addLocationTrackingTask,
} from '../services/LocationTracker';

export default function useLocationTracker() {
  const [metrics, setMetrics] = useState(null);
  const tracking = useRef(false);

  const startTracking = (activityType = 'walk') => {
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
  };

  return {metrics, setMetrics, startTracking, stopTracking};
}
>>>>>>> 07b0382 (feat: 서버개발)
