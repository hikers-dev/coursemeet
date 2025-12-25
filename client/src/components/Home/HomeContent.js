import {useEffect, useRef, useState} from 'react';
import {View} from 'react-native';
import {useScrollToTop} from '@react-navigation/native';
import {FlashList} from '@shopify/flash-list';

import {getPosts} from '@src/api/databaseApiController';
import GlobalColor from '../../constants/globalColor';

import WeeklyReport from './WeeklyReport';
import PostItem from './PostItem';

const SAMPLE_DATA = [
  {
    nickname: '하이커즈',
    date: '오전 8:20, 2025년 7월 18일',
    title: '안녕하세요! 코스밋 팀입니다 👋',
    contents: {
      geometry: {
        type: 'LineString',
        coordinates: [
          [126.9784, 37.5665],
          [126.9785, 37.5666],
          [126.9786, 37.5667],
          [126.9787, 37.5668],
          [126.9788, 37.5669],
        ],
      },
    },
  },
  {
    nickname: '하이커즈',
    date: '오전 8:20, 2025년 7월 18일',
    title: '안녕하세요! 코스밋 팀입니다 👋',
    contents: {
      geometry: {
        type: 'LineString',
        coordinates: [
          [126.9784, 37.5665],
          [126.9785, 37.5666],
          [126.9786, 37.5667],
          [126.9787, 37.5668],
          [126.9788, 37.5669],
        ],
      },
    },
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
  const flashListRef = useRef(null);
  const [contentOnlyForTest, setContentOnlyForTest] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      const response = await getPosts();
      setContentOnlyForTest(response.data.data.content);
    };
    fetchPosts();
  }, []);

  useScrollToTop(flashListRef);

  return (
    <FlashList
      ref={flashListRef}
      ListHeaderComponent={<WeeklyReport />}
      data={contentOnlyForTest}
      renderItem={({item}) => <PostItem {...item} />}
      ItemSeparatorComponent={() => (
        <View
          style={{
            height: 1,
            backgroundColor: GlobalColor.GRAY[20],
            marginHorizontal: 20,
          }}
        />
      )}
      removeClippedSubviews={true}
      estimatedItemSize={128}
    />
  );
}
