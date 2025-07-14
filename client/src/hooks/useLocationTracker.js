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
