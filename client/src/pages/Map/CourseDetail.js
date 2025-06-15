import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {useCallback, useEffect} from 'react';
import {BackHandler, View} from 'react-native';

// 테스트하려고 만들어놓고 네비게이터에만 올려놓고 정작 이 파일은 안 올렸네요..
// 지금 커밋 올리는데, 이 파일에다가 UI 구현 하셔도 되고 아니면 따로 새로 만드셔도 됩니다.
// 만약 이 파일에 UI 구현 하시면, 주석은 삭제해주세요.

export default function CourseDetail() {
  const navigation = useNavigation();

  // 뒤로가기 버튼 핸들링
  useFocusEffect(
    useCallback(() => {
      const backAction = () => {
        navigation.goBack();
      };

      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        backAction,
      );

      return () => {
        backHandler.remove();
      };
    }, []),
  );

  //   useEffect(() => {
  //     const backAction = () => {
  //       navigation.goBack();
  //     };

  //     const backHandler = BackHandler.addEventListener(
  //       'hardwareBackPress',
  //       backAction,
  //     );

  //     return () => {
  //       backHandler.remove();
  //     };
  //   }, []);

  return <View style={{flex: 1}}></View>;
}
