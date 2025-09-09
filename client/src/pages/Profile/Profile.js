<<<<<<< HEAD
import {Pressable} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import styled from 'styled-components/native';

import {ProfileScreen} from '../../constants/ScreenNames';
import UserInformation from '../../components/Profile/UserInformation';
import {Title} from '../../components/ReusableComponents';
import GlobalColor from '../../GlobalColor';
import Icons from '../../assets/svg';

import Histories from '../../components/Profile/Histories';

export default function Profile() {
  const navigation = useNavigation();

  const settingButton = () => {
    return (
      <Pressable onPress={() => navigation.navigate(ProfileScreen.SETTING)}>
        <Icons.SettingIcon />
      </Pressable>
    );
  };

  return (
    <Container>
      <Header>
        <Title
          title="마이페이지"
          goBack={false}
          buttons={[settingButton('black')]}
        />
      </Header>

      <ContentContainer contentContainerStyle={{gap: 10}}>
        <UserInformation />
        <Histories />
      </ContentContainer>
    </Container>
  );
}

const Container = styled.View`
  flex: 1;
  background-color: white;
`;
const Header = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
`;
const ContentContainer = styled.ScrollView`
  flex: 1;
  background-color: ${GlobalColor.GrayScale[10]};
`;
=======
import styled from 'styled-components/native';

import {useProfileContext} from '../../contexts/ProfileContext';
import {ProfileProvider} from '../../contexts/ProfileContext';
import useConfirmModal from '../../hooks/useConfirmModal';

import SettingSection from '../../components/Profile/SettingSection';
import UserInformation from '../../components/Profile/UserInformation';
import {Title} from '../../components/ReusableComponents';

export default function Profile() {
  return (
    <ProfileProvider>
      <ProfileContent />
    </ProfileProvider>
  );
}
function ProfileContent() {
  const {openModal, modalComponent} = useConfirmModal();
  const {logout, withdraw, viewAbout, viewPrivacyPolicy, viewTerms} =
    useProfileContext();

  return (
    <>
      <Container>
        <Title title="마이페이지" goBack={false} />
        <ContentContainer>
          <UserInformation />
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
}

const Container = styled.View`
  background-color: white;
  flex: 1;
`;
const ContentContainer = styled.ScrollView`
  flex: 1;
`;
>>>>>>> 07b0382 (feat: 서버개발)
