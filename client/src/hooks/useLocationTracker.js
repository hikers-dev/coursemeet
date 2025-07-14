import {useState, useRef} from 'react';
import {
  startForegroundService,
  stopForegroundService,
  stopWatchingPosition,
  addLocationTrackingTask,
} from '../services/LocationTracker';

export default function useLocationTracker() {
  const [metrics, setMetrics] = useState({
    distance: 0,
    calories: 0,
    elevation: 0,
  });
  // routes: [{latitude, longitude}]
  const [routes, setRoutes] = useState([]);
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
    routes,
    startTracking,
    stopTracking,
    resetTrackingData,
  };
}
