import {create} from 'zustand';

export const weeklyReportStore = create(set => ({
  weeklyData: {
    activityCount: 0,
    totalDuration: 0,
    totalDistance: 0,
  },
  setWeeklyData: data => set({weeklyData: data}),
}));
