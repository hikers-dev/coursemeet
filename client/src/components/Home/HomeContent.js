import {useEffect, useRef} from 'react';
import {View} from 'react-native';
import {useScrollToTop} from '@react-navigation/native';
import {FlashList} from '@shopify/flash-list';

import {Text4Regular} from '@components/GlobalComponents';
import GlobalColor from '../../constants/globalColor';
import {useHomeStore} from '@src/store/useHomeStore';

import WeeklyReport from './WeeklyReport';
import PostItem from './PostItem';

export default function HomeContent() {
  const flashListRef = useRef(null);
  const feedData = useHomeStore(state => state.feedData);
  const updateFeedData = useHomeStore(state => state.updateFeedData);
  const isDataLoading = useHomeStore(state => state.isDataLoading);

  useScrollToTop(flashListRef);
  useEffect(() => {
    const fetchData = async () => updateFeedData();
    fetchData();
  }, []);

  return feedData ? (
    <FlashList
      ref={flashListRef}
      ListHeaderComponent={<WeeklyReport />}
      data={feedData.content}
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
      refreshing={isDataLoading}
      onRefresh={updateFeedData}
    />
  ) : (
    <View>
      <Text4Regular>로딩중</Text4Regular>
    </View>
  );
}
