import styled from 'styled-components/native';
import Title from '../../components/Title';
import {ProfileProvider} from '../../contexts/ProfileContext';
import UserInformation from '../../components/Profile/UserInformation';
import SettingSection from '../../components/Profile/SettingSection';
import {useProfileContext} from '../../contexts/ProfileContext';
export default function Profile() {
  return (
    <ProfileProvider>
      <ProfileContent />
    </ProfileProvider>
  );
}
function ProfileContent() {
  const {logout, withdraw, viewAbout, viewPrivacyPolicy, viewTerms} =
    useProfileContext();
  return (
    <Container>
      <Title title="마이페이지" />
      <UserInformation />
      <SettingSection
        title="계정 설정"
        items={[
          {label: '로그아웃', onPress: logout},
          {label: '탈퇴하기', onPress: withdraw},
        ]}
      />
      <SettingSection
        title="유저 센터"
        items={[
          {label: '이용약관', onPress: viewTerms},
          {label: '개인정보처리방침', onPress: viewPrivacyPolicy},
          {label: 'About us', onPress: viewAbout},
        ]}
      />
    </Container>
  );
}

const Container = styled.ScrollView`
  background-color: white;
  flex: 1;
`;
