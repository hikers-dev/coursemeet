<<<<<<< HEAD
import {useCallback} from 'react';
import {BackHandler, ScrollView, StatusBar} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import styled from 'styled-components/native';

import {Text6SemiBold, Text7Bold} from '../../components/FontText';
import {requireAllPermissions} from '../../utils/Permissions';
import {SignUpScreen} from '../../constants/ScreenNames';
import GlobalColor from '../../GlobalColor';

export default function Permissions() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();

  // 현재 화면에서 뒤로가기 막기
  useFocusEffect(
    useCallback(() => {
      const backAction = () => {
        return true;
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

  // 다음 버튼 핸들러
  const handleContinue = () => {
    // 권한 요청
    const isGranted = requireAllPermissions();
    if (!isGranted) return;

    // 다음 화면으로 이동
    navigation.navigate(SignUpScreen.NICKNAME);
  };

  const contentItem = (title, description) => {
    const ContentItem = styled.View`
      gap: 17px;
    `;
    const ItemTitle = styled(Text7Bold)`
      color: ${GlobalColor.Orange[1]};
      font-size: 18px;
    `;

    const DescriptionContainer = styled.View``;
    const DescriptionText = styled(Text6SemiBold)`
      color: #767676;
      font-size: 14px;
    `;

    return (
      <ContentItem>
        <ItemTitle>{title}</ItemTitle>
        <DescriptionContainer>
          <DescriptionText>{description}</DescriptionText>
        </DescriptionContainer>
      </ContentItem>
    );
  };

  return (
    <Container style={{paddingTop: insets.top}}>
      <StatusBar barStyle="dark-content" />

      <ContentContainer>
        <TitleContainer>
          <TitleText>코스밋 앱 이용에</TitleText>
          <TitleText>필요한 권한들을 알려드려요.</TitleText>
        </TitleContainer>

        <ScrollView style={{flex: 1}}>
          {contentItem(
            '위치',
            ' · 실시간 위치를 기반으로 거리, 속도, 경로를 측정하고 기록할 때 필요합니다.\n' +
              ' · 운동 중 화면을 꺼도 기록이 유지되도록 백그라운드에서도 위치를 사용합니다.\n' +
              ' · 운동 기록 외의 목적으로 사용되지 않으며, 언제든 설정에서 변경할 수 있습니다.',
          )}
          {contentItem('신체활동', ' · 센서를 활용하여 걸음 수를 측정합니다.')}
          {contentItem(
            '파일 및 미디어',
            ' · 코스 리뷰/피드 작성 시 사진을 첨부할 수 있습니다.\n' +
              ' · 코스의 대표이미지를 설정할 수 있습니다.\n' +
              ' · Android 13 이상에서는 갤러리 이미지 접근 권한만 요청합니다.',
          )}
          {contentItem(
            '알림',
            ' · 운동 기록, 친구 요청, 댓글 등 놓치면 아쉬운 소식을 알려드립니다.',
          )}
        </ScrollView>
      </ContentContainer>

      <Bottom style={{paddingBottom: insets.bottom}}>
        <ContinueButton onPress={handleContinue}>
          <ButtonText>네, 알겠어요</ButtonText>
        </ContinueButton>
      </Bottom>
    </Container>
  );
}

const Container = styled.View`
  flex: 1;
  background-color: white;
`;

// style={{flex: 1, marginHorizontal: 34, paddingVertical: 26, gap: 24}}
const ContentContainer = styled.View`
  flex: 1;
  margin: 0 34px;
  padding: 26px 0;
  gap: 24px;
`;
const TitleContainer = styled.View`
  /* flex: 1; */
  justify-content: center;
  padding: 12px;
  /* margin-top: 65px; */

  border-bottom-width: 2px;
  border-color: ${GlobalColor.GrayScale[45]};
`;
const TitleText = styled(Text7Bold)`
  font-size: 23px;
  text-align: center;
  color: ${GlobalColor.GrayScale[125]};
`;

const Bottom = styled.View`
  /* flex: 1; */
  justify-content: flex-end;
`;
const ContinueButton = styled.Pressable`
  margin: 10px 20px;
  padding: 10px 18px;
  justify-content: center;
  align-items: center;

  border-radius: 100px;
  background-color: ${GlobalColor.Orange[1]};
`;
const ButtonText = styled(Text7Bold)`
  font-size: 17px;
  color: white;
`;
=======
import {useCallback} from 'react';
import {BackHandler, ScrollView, StatusBar} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import styled from 'styled-components/native';

import {Text6SemiBold, Text7Bold} from '../../components/FontText';
import {requireAllPermissions} from '../../utils/Permissions';
import {SignUpScreen} from '../../constants/ScreenNames';
import GlobalColor from '../../GlobalColor';

// FIXME: Color hex값 직접입력한거 수정 가능성 있음

export default function Permissions() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();

  // 현재 화면에서 뒤로가기 막기
  useFocusEffect(
    useCallback(() => {
      const backAction = () => {
        return true;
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

  // 다음 버튼 핸들러
  const handleContinue = () => {
    // 권한 요청
    const isGranted = requireAllPermissions();
    if (!isGranted) return;

    // 다음 화면으로 이동
    navigation.navigate(SignUpScreen.NICKNAME);
  };

  const contentItem = (title, description) => {
    const ContentItem = styled.View`
      gap: 17px;
    `;
    const ItemTitle = styled(Text7Bold)`
      color: #6a994e;
      font-size: 18px;
    `;

    const DescriptionContainer = styled.View``;
    const DescriptionText = styled(Text6SemiBold)`
      color: #767676;
      font-size: 14px;
    `;

    return (
      <ContentItem>
        <ItemTitle>{title}</ItemTitle>
        <DescriptionContainer>
          <DescriptionText>{description}</DescriptionText>
        </DescriptionContainer>
      </ContentItem>
    );
  };

  return (
    <Container style={{paddingTop: insets.top}}>
      <StatusBar barStyle="dark-content" />

      <ContentContainer>
        <TitleContainer>
          <TitleText>코스밋 앱 이용에</TitleText>
          <TitleText>필요한 권한들을 알려드려요.</TitleText>
        </TitleContainer>

        <ScrollView style={{flex: 1}}>
          {contentItem(
            '위치',
            ' · 실시간 위치를 기반으로 거리, 속도, 경로를 측정하고 기록할 때 필요합니다.\n' +
              ' · 운동 중 화면을 꺼도 기록이 유지되도록 백그라운드에서도 위치를 사용합니다.\n' +
              ' · 운동 기록 외의 목적으로 사용되지 않으며, 언제든 설정에서 변경할 수 있습니다.',
          )}
          {contentItem('신체활동', ' · 센서를 활용하여 걸음 수를 측정합니다.')}
          {contentItem(
            '파일 및 미디어',
            ' · 코스 리뷰/피드 작성 시 사진을 첨부할 수 있습니다.\n' +
              ' · 코스의 대표이미지를 설정할 수 있습니다.\n' +
              ' · Android 13 이상에서는 갤러리 이미지 접근 권한만 요청합니다.',
          )}
          {contentItem(
            '알림',
            ' · 운동 기록, 친구 요청, 댓글 등 놓치면 아쉬운 소식을 알려드립니다.',
          )}
        </ScrollView>
      </ContentContainer>

      <Bottom style={{paddingBottom: insets.bottom}}>
        <ContinueButton onPress={handleContinue}>
          <ButtonText>네, 알겠어요</ButtonText>
        </ContinueButton>
      </Bottom>
    </Container>
  );
}

const Container = styled.View`
  flex: 1;
  background-color: white;
`;

// style={{flex: 1, marginHorizontal: 34, paddingVertical: 26, gap: 24}}
const ContentContainer = styled.View`
  flex: 1;
  margin: 0 34px;
  padding: 26px 0;
  gap: 24px;
`;
const TitleContainer = styled.View`
  /* flex: 1; */
  justify-content: center;
  padding: 12px;
  /* margin-top: 65px; */

  border-bottom-width: 2px;
  border-color: ${GlobalColor.GrayScale[45]};
`;
const TitleText = styled(Text7Bold)`
  font-size: 23px;
  text-align: center;
  color: ${GlobalColor.GrayScale[125]};
`;

const Bottom = styled.View`
  /* flex: 1; */
  justify-content: flex-end;
`;
const ContinueButton = styled.Pressable`
  margin: 10px 20px;
  padding: 10px 18px;
  justify-content: center;
  align-items: center;

  border-radius: 100px;
  background-color: ${GlobalColor.Main.main};
`;
const ButtonText = styled(Text7Bold)`
  font-size: 17px;
  color: white;
`;
>>>>>>> 07b0382 (feat: 서버개발)
