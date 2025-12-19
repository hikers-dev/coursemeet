import {create} from 'zustand';
import {getWeeklyReport} from '../api/databaseApiController';
import {combine} from 'zustand/middleware';

type WeeklyReportState = {
  weeklyData: {
    activityCount: number;
    totalDuration: number;
    totalDistance: number;
  };
};
type WeeklyReportActions = {
  setWeeklyData: () => Promise<void>;
};

const initialWeeklyReportState: WeeklyReportState = {
  weeklyData: {
    activityCount: 0,
    totalDuration: 0,
    totalDistance: 0,
  },
};

export const useWeeklyReportStore = create(
  combine(
    initialWeeklyReportState,
    (set): WeeklyReportActions => ({
      setWeeklyData: async () => {
        try {
          const res = await getWeeklyReport();
          set({weeklyData: res.data.data});
        } catch (error) {
          console.error(
            '[ useWeeklyReportStore ] 주간 리포트 데이터 가져오기 실패:',
            error,
          );
        }
      },
    }),
  ),
);
