<<<<<<< HEAD
import {useCallback, useEffect, useState} from 'react';
import {BackHandler, Pressable, StatusBar} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import styled from 'styled-components/native';

import {Text5Medium, Text6SemiBold, Text7Bold} from '../../components/FontText';
import GlobalColor from '../../GlobalColor';
import Icons from '../../assets/svg';
import {SignUpScreen} from '../../constants/ScreenNames';

export default function Contract() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();

  const [isAllAgree, setIsAllAgree] = useState(false); // 전체동의
  const [isTOS, setIsTOS] = useState(false); // 서비스 이용 약관
  const [isPrivacyPolicy, setIsPrivacyPolicy] = useState(false); // 개인정보
  const [isLocation, setIsLocation] = useState(false); // 위치기반 서비스 이용약관
  const [isMarketing, setIsMarketing] = useState(false); // 마케팅 수신 동의
  const [isContinue, setIsContinue] = useState(false); // 다음 버튼 활성화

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

  // 전체동의 체크
  useEffect(
    () => setIsAllAgree(isTOS && isPrivacyPolicy && isLocation && isMarketing),
    [isTOS, isPrivacyPolicy, isLocation, isMarketing],
  );
  // 다음 버튼 체크
  useEffect(
    () => setIsContinue(isTOS && isPrivacyPolicy && isLocation),
    [isTOS, isPrivacyPolicy, isLocation],
  );

  // 전체동의 버튼 핸들러
  const handleAllAgree = curValue => {
    setIsAllAgree(!curValue);
    setIsTOS(!curValue);
    setIsPrivacyPolicy(!curValue);
    setIsLocation(!curValue);
    setIsMarketing(!curValue);
  };
  // 다음 버튼 핸들러
  const handleContinue = () => {
    navigation.navigate(SignUpScreen.PERMISSIONS);
  };

  // 약관항목 컴포넌트
  const AgreementItem = ({title, onPress, value, readMore}) => {
    const ItemContainer = styled.View`
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
    `;

    return (
      <ItemContainer>
        <AgreeItem onPress={onPress}>
          <Icons.CheckCircleIcon
            color={value ? GlobalColor.Orange[1] : GlobalColor.GrayScale[45]}
          />
          <AgreeText>{title}</AgreeText>
        </AgreeItem>
        <Pressable onPress={readMore}>
          <Icons.ArrowIcon
            size={16}
            color={GlobalColor.GrayScale[65]}
            rotate={-90}
          />
        </Pressable>
      </ItemContainer>
    );
  };

  return (
    <Container style={{paddingTop: insets.top}}>
      <StatusBar barStyle="dark-content" />

      <TitleContainer>
        <TitleText>코스밋에 오신 걸 환영해요!</TitleText>
        <SummaryText>앱 사용을 위해 약관동의가 필요해요.</SummaryText>
      </TitleContainer>

      <Bottom style={{paddingBottom: insets.bottom}}>
        <AgreementContainer>
          <AgreeItem onPress={() => handleAllAgree(isAllAgree)}>
            <Icons.CheckCircleIcon
              color={
                isAllAgree ? GlobalColor.Orange[1] : GlobalColor.GrayScale[45]
              }
            />
            <AllAgreeText>전체동의</AllAgreeText>
          </AgreeItem>

          <Line />

          <AgreementItemContainer>
            <AgreementItem
              title="(필수) 서비스 이용약관"
              onPress={() => setIsTOS(!isTOS)}
              value={isTOS}
              readMore={() => navigation.navigate(SignUpScreen.CONTRACT_TOS)}
            />
            <AgreementItem
              title="(필수) 개인정보 처리방침"
              onPress={() => setIsPrivacyPolicy(!isPrivacyPolicy)}
              value={isPrivacyPolicy}
              readMore={() =>
                navigation.navigate(SignUpScreen.CONTRACT_PRIVACY_POLICY)
              }
            />
            <AgreementItem
              title="(필수) 위치기반 서비스 이용약관"
              onPress={() => setIsLocation(!isLocation)}
              value={isLocation}
              readMore={() =>
                navigation.navigate(SignUpScreen.CONTRACT_LOCATION)
              }
            />
            <AgreementItem
              title="(선택) 마케팅 수신 동의"
              onPress={() => setIsMarketing(!isMarketing)}
              value={isMarketing}
              readMore={() =>
                navigation.navigate(SignUpScreen.CONTRACT_MARKETING)
              }
            />
          </AgreementItemContainer>
        </AgreementContainer>

        <ContinueButton
          onPress={handleContinue}
          style={{
            backgroundColor: isContinue
              ? GlobalColor.Orange[1]
              : GlobalColor.GrayScale[50],
          }}
          disabled={!isContinue}>
          <ButtonText>다음</ButtonText>
        </ContinueButton>
      </Bottom>
    </Container>
  );
}

const Container = styled.View`
  flex: 1;
  background-color: white;
`;

const TitleContainer = styled.View`
  flex: 1;
  justify-content: center;
  /* margin-top: 65px; */
`;
const TitleText = styled(Text7Bold)`
  font-size: 23px;
  text-align: center;
  color: ${GlobalColor.GrayScale[125]};
`;
const SummaryText = styled(Text5Medium)`
  font-size: 15px;
  text-align: center;
  color: ${GlobalColor.GrayScale[105]};
`;

const Bottom = styled.View`
  flex: 1;
  justify-content: flex-end;
`;

const AgreementContainer = styled.View`
  padding: 16px 32px;
  gap: 18px;
`;

const AgreeItem = styled.Pressable`
  flex-direction: row;
  align-items: center;
  gap: 10px;
`;
const AllAgreeText = styled(Text6SemiBold)`
  color: ${GlobalColor.GrayScale[100]};
  font-size: 18px;
`;
const AgreeText = styled(Text6SemiBold)`
  color: ${GlobalColor.GrayScale[100]};
  font-size: 15px;
`;

const Line = styled.View`
  height: 2px;
  background-color: ${GlobalColor.GrayScale[45]};
`;

const AgreementItemContainer = styled.View`
  gap: 16px;
`;

const ContinueButton = styled.Pressable`
  margin: 10px 20px;
  padding: 10px 18px;
  justify-content: center;
  align-items: center;

  border-radius: 100px;
`;
const ButtonText = styled(Text7Bold)`
  font-size: 17px;
  color: white;
`;
=======
import {useCallback, useEffect, useState} from 'react';
import {BackHandler, Pressable, StatusBar} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import styled from 'styled-components/native';

import {Text5Medium, Text6SemiBold, Text7Bold} from '../../components/FontText';
import GlobalColor from '../../GlobalColor';
import Icons from '../../assets/svg';
import {SignUpScreen} from '../../constants/ScreenNames';

export default function Contract() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();

  const [isAllAgree, setIsAllAgree] = useState(false); // 전체동의
  const [isTOS, setIsTOS] = useState(false); // 서비스 이용 약관
  const [isPrivacyPolicy, setIsPrivacyPolicy] = useState(false); // 개인정보
  const [isLocation, setIsLocation] = useState(false); // 위치기반 서비스 이용약관
  const [isMarketing, setIsMarketing] = useState(false); // 마케팅 수신 동의
  const [isContinue, setIsContinue] = useState(false); // 다음 버튼 활성화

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

  // 전체동의 체크
  useEffect(
    () => setIsAllAgree(isTOS && isPrivacyPolicy && isLocation && isMarketing),
    [isTOS, isPrivacyPolicy, isLocation, isMarketing],
  );
  // 다음 버튼 체크
  useEffect(
    () => setIsContinue(isTOS && isPrivacyPolicy && isLocation),
    [isTOS, isPrivacyPolicy, isLocation],
  );

  // 전체동의 버튼 핸들러
  const handleAllAgree = curValue => {
    setIsAllAgree(!curValue);
    setIsTOS(!curValue);
    setIsPrivacyPolicy(!curValue);
    setIsLocation(!curValue);
    setIsMarketing(!curValue);
  };
  // 다음 버튼 핸들러
  const handleContinue = () => {
    navigation.navigate(SignUpScreen.PERMISSIONS);
  };

  // 약관항목 컴포넌트
  const AgreementItem = ({title, onPress, value, readMore}) => {
    const ItemContainer = styled.View`
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
    `;

    return (
      <ItemContainer>
        <AgreeItem onPress={onPress}>
          <Icons.CheckCircleIcon
            color={value ? GlobalColor.Main.main : GlobalColor.GrayScale[45]}
          />
          <AgreeText>{title}</AgreeText>
        </AgreeItem>
        <Pressable onPress={readMore}>
          <Icons.ArrowIcon
            size={16}
            color={GlobalColor.GrayScale[65]}
            rotate={-90}
          />
        </Pressable>
      </ItemContainer>
    );
  };

  return (
    <Container style={{paddingTop: insets.top}}>
      <StatusBar barStyle="dark-content" />

      <TitleContainer>
        <TitleText>코스밋에 오신 걸 환영해요!</TitleText>
        <SummaryText>앱 사용을 위해 약관동의가 필요해요.</SummaryText>
      </TitleContainer>

      <Bottom style={{paddingBottom: insets.bottom}}>
        <AgreementContainer>
          <AgreeItem onPress={() => handleAllAgree(isAllAgree)}>
            <Icons.CheckCircleIcon
              color={
                isAllAgree ? GlobalColor.Main.main : GlobalColor.GrayScale[45]
              }
            />
            <AllAgreeText>전체동의</AllAgreeText>
          </AgreeItem>

          <Line />

          <AgreementItemContainer>
            <AgreementItem
              title="(필수) 서비스 이용약관"
              onPress={() => setIsTOS(!isTOS)}
              value={isTOS}
              readMore={() => navigation.navigate(SignUpScreen.CONTRACT_TOS)}
            />
            <AgreementItem
              title="(필수) 개인정보 처리방침"
              onPress={() => setIsPrivacyPolicy(!isPrivacyPolicy)}
              value={isPrivacyPolicy}
              readMore={() =>
                navigation.navigate(SignUpScreen.CONTRACT_PRIVACY_POLICY)
              }
            />
            <AgreementItem
              title="(필수) 위치기반 서비스 이용약관"
              onPress={() => setIsLocation(!isLocation)}
              value={isLocation}
              readMore={() =>
                navigation.navigate(SignUpScreen.CONTRACT_LOCATION)
              }
            />
            <AgreementItem
              title="(선택) 마케팅 수신 동의"
              onPress={() => setIsMarketing(!isMarketing)}
              value={isMarketing}
              readMore={() =>
                navigation.navigate(SignUpScreen.CONTRACT_MARKETING)
              }
            />
          </AgreementItemContainer>
        </AgreementContainer>

        <ContinueButton
          onPress={handleContinue}
          style={{
            backgroundColor: isContinue
              ? GlobalColor.Main.main
              : GlobalColor.GrayScale[50],
          }}
          disabled={!isContinue}>
          <ButtonText>다음</ButtonText>
        </ContinueButton>
      </Bottom>
    </Container>
  );
}

const Container = styled.View`
  flex: 1;
  background-color: white;
`;

const TitleContainer = styled.View`
  flex: 1;
  justify-content: center;
  /* margin-top: 65px; */
`;
const TitleText = styled(Text7Bold)`
  font-size: 23px;
  text-align: center;
  color: ${GlobalColor.GrayScale[125]};
`;
const SummaryText = styled(Text5Medium)`
  font-size: 15px;
  text-align: center;
  color: ${GlobalColor.GrayScale[105]};
`;

const Bottom = styled.View`
  flex: 1;
  justify-content: flex-end;
`;

const AgreementContainer = styled.View`
  padding: 16px 32px;
  gap: 18px;
`;

const AgreeItem = styled.Pressable`
  flex-direction: row;
  align-items: center;
  gap: 10px;
`;
const AllAgreeText = styled(Text6SemiBold)`
  color: ${GlobalColor.GrayScale[100]};
  font-size: 18px;
`;
const AgreeText = styled(Text6SemiBold)`
  color: ${GlobalColor.GrayScale[100]};
  font-size: 15px;
`;

const Line = styled.View`
  height: 2px;
  background-color: ${GlobalColor.GrayScale[45]};
`;

const AgreementItemContainer = styled.View`
  gap: 16px;
`;

const ContinueButton = styled.Pressable`
  margin: 10px 20px;
  padding: 10px 18px;
  justify-content: center;
  align-items: center;

  border-radius: 100px;
`;
const ButtonText = styled(Text7Bold)`
  font-size: 17px;
  color: white;
`;
>>>>>>> 07b0382 (feat: 서버개발)
