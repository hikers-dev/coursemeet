import {useEffect, useRef, useState} from 'react';
import {View} from 'react-native';
import {useScrollToTop} from '@react-navigation/native';
import {FlashList} from '@shopify/flash-list';

import {Text4Regular} from '@components/GlobalComponents';
import GlobalColor from '../../constants/globalColor';
import {useHomeStore} from '@src/store/useHomeStore';

import WeeklyReport from './WeeklyReport';
import PostItem from './PostItem';
import {PostBottomModal} from './PostBottomModal';

export default function HomeContent() {
  const flashListRef = useRef(null);
  const postBottomModalRef = useRef(null);
  const feedData = useHomeStore(state => state.feedData);
  const updateFeedData = useHomeStore(state => state.updateFeedData);
  const isDataLoading = useHomeStore(state => state.isDataLoading);
  const [selectedPostProps, setSelectedPostProps] = useState({});

  useScrollToTop(flashListRef);
  useEffect(() => {
    const fetchData = async () => updateFeedData();
    fetchData();
  }, []);

  const handleOptionPress = async ({option, id, userId}) => {
    setSelectedPostProps({option, id, userId});
    postBottomModalRef.current?.present();
  };

  return feedData ? (
    <>
      <FlashList
        ref={flashListRef}
        ListHeaderComponent={<WeeklyReport />}
        data={feedData.content}
        renderItem={({item}) => (
          <PostItem {...item} onOptionPress={handleOptionPress} />
        )}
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
      <PostBottomModal ref={postBottomModalRef} props={selectedPostProps} />
    </>
  ) : (
    <View>
      <Text4Regular>로딩중</Text4Regular>
    </View>
  );
}
