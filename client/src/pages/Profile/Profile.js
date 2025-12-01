import {Pressable} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import styled from 'styled-components/native';

import {ProfileScreen} from '../../constants/ScreenNames';
import UserInformation from '../../components/Profile/UserInformation';
import {Title} from '../../components/ReusableComponents';
import GlobalColor from '../../GlobalColor';
import Icons from '../../../assets/svg';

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
