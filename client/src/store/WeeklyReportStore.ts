import {create} from 'zustand';
import {getWeeklyReport} from '../api/DatabaseApiController';

interface WeeklyReportState {
  weeklyData: {
    activityCount: number;
    totalDuration: number;
    totalDistance: number;
  };
}
interface WeeklyReportActions {
  setWeeklyData: () => void;
}

const initialWeeklyReportState = {
  weeklyData: {
    activityCount: 0,
    totalDuration: 0,
    totalDistance: 0,
  },
};
export const weeklyReportStore = create<
  WeeklyReportState & WeeklyReportActions
>(set => ({
  ...initialWeeklyReportState,
  setWeeklyData: async () => {
    try {
      const res = await getWeeklyReport();
      set({weeklyData: res.data.data});
    } catch (error) {
      console.error('주간 리포트 데이터 가져오기 실패:', error);
    }
  },
}));
