import styled from 'styled-components/native';

import {useProfileContext} from '../../contexts/ProfileContext';
import {ProfileProvider} from '../../contexts/ProfileContext';
import {Title} from '../../components/ReusableComponents';
import useConfirmModal from '../../hooks/useConfirmModal';
import GlobalColor from '../../GlobalColor';

import SettingSection from '../../components/Profile/SettingSection';

export default function Wrapper() {
  return (
    <ProfileProvider>
      <Setting />
    </ProfileProvider>
  );
}
const Setting = () => {
  const {openModal, modalComponent} = useConfirmModal();
  const {logout, withdraw, viewAbout, viewPrivacyPolicy, viewTerms} =
    useProfileContext();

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
                    onConfirm: logout,
                  }),
              },
              {
                label: '탈퇴하기',
                onPress: () => {
                  openModal({
                    title: '탈퇴하기',
                    description: '정말로 탈퇴 하시겠습니까?',
                    onConfirm: withdraw,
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
};

const Container = styled.View`
  flex: 1;
  background-color: white;
`;
const ContentContainer = styled.ScrollView`
  flex: 1;
  background-color: ${GlobalColor.GrayScale[10]};
`;
