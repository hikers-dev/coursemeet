import {useNavigation} from '@react-navigation/native';
import styled from 'styled-components/native';

import useConfirmModal from '../../hooks/useConfirmModal';
import {Title} from '@src/components/GlobalComponents';
import {logout, withdraw} from '@src/auth/authService';
import GlobalColor from '../../constants/globalColor';
import {profileScreen} from '../../constants/screenNames';

import SettingSection from '../../components/Profile/SettingSection';

export default function Setting() {
  const {openModal, modalComponent} = useConfirmModal();
  const navigation = useNavigation();

  const viewTerms = () => {
    console.log('이용약관 확인');
    navigation.navigate(profileScreen.TERMS_OF_SERVICE);
  };
  const viewPrivacyPolicy = () => {
    console.log('개인정보방침 확인');
    navigation.navigate(profileScreen.PRIVACY_POLICY);
  };
  const viewAbout = () => {
    console.log('About us 확인');
  };

  return (
    <>
      <Container>
        <Title title="설정" />

        <ContentContainer contentContainerStyle={{gap: 10}}>
          <SettingSection
            title="계정 설정"
            items={[
              {
                label: '로그아웃',
                onPress: () =>
                  openModal({
                    title: '로그아웃',
                    description: '정말로 로그아웃 하시겠습니까?',
                    confirm: {onConfirm: logout},
                  }),
              },
              {
                label: '탈퇴하기',
                onPress: () => {
                  openModal({
                    title: '탈퇴하기',
                    description: '정말로 탈퇴 하시겠습니까?',
                    confirm: {onConfirm: withdraw},
                  });
                },
              },
            ]}
          />
          <SettingSection
            title="유저 센터"
            items={[
              {label: '이용약관', onPress: viewTerms},
              {label: '개인정보처리방침', onPress: viewPrivacyPolicy},
              // {label: 'About us', onPress: viewAbout},
            ]}
          />
        </ContentContainer>
      </Container>
      {modalComponent}
    </>
  );
}

const Container = styled.View`
  flex: 1;
  background-color: white;
`;
const ContentContainer = styled.ScrollView`
  flex: 1;
  background-color: ${GlobalColor.GRAY[10]};
`;
