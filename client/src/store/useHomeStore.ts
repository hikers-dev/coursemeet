import {create} from 'zustand';

import {getPostByUserId, getPosts} from '@src/api/databaseApiController';
import {userInfoStore} from './userInfoStore';

export type filterType = 'feed' | 'myPost';

interface homeState {
  currentFilter: filterType;
  feedData: FeedResponseType | undefined;
  isDataLoading: boolean;
}
interface homeActions {
  setCurrentFilter: (filter: filterType) => void;
  //   setFeedData: (data: feedDataType) => void;
  updateFeedData: () => void;
}

const initialHomeState: homeState = {
  currentFilter: 'feed',
  feedData: undefined,
  isDataLoading: false,
};

export const useHomeStore = create<homeState & homeActions>((set, get) => ({
  ...initialHomeState,
  setCurrentFilter: (filter: filterType) =>
    set(() => ({currentFilter: filter})),
  //   setFeedData: (data: feedDataType) => set(() => ({feedData: data})),
  updateFeedData: async () => {
    set(() => ({isDataLoading: true}));

    const response =
      get().currentFilter === 'feed'
        ? await getPosts()
        : await getPostByUserId(userInfoStore.getState().userId);

    set(() => ({feedData: response.data.data, isDataLoading: false}));
  },
}));
