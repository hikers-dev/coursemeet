import {FlashList} from '@shopify/flash-list';

import PostItem from './PostItem';
import WeeklyReport from './WeeklyReport';
import GlobalColor from '../../GlobalColor';
import {View} from 'react-native';

const SAMPLE_DATA = [
  {
    nickname: '하이커즈',
    date: '오전 8:20, 2025년 7월 18일',
    title: '안녕하세요! 코스밋 팀입니다 👋',
  },
  {
    nickname: '하이커즈',
    date: '오전 8:20, 2025년 7월 18일',
    title: '안녕하세요! 코스밋 팀입니다 👋',
  },
  {
    nickname: '하이커즈',
    date: '오전 8:20, 2025년 7월 18일',
    title: '안녕하세요! 코스밋 팀입니다 👋',
  },
  {
    nickname: '하이커즈',
    date: '오전 8:20, 2025년 7월 18일',
    title: '안녕하세요! 코스밋 팀입니다 👋',
  },
  {
    nickname: '하이커즈',
    date: '오전 8:20, 2025년 7월 18일',
    title: '안녕하세요! 코스밋 팀입니다 👋',
  },
  {
    nickname: '하이커즈',
    date: '오전 8:20, 2025년 7월 18일',
    title: '안녕하세요! 코스밋 팀입니다 👋',
  },
];

export default function HomeContent() {
  return (
    <FlashList
      ListHeaderComponent={<WeeklyReport />}
      data={SAMPLE_DATA}
      renderItem={({item}) => <PostItem {...item} />}
      ItemSeparatorComponent={() => (
        <View
          style={{
            height: 1,
            backgroundColor: GlobalColor.GrayScale[20],
            marginHorizontal: 20,
          }}
        />
      )}
      removeClippedSubviews={true}
      estimatedItemSize={128}
    />
  );
}
