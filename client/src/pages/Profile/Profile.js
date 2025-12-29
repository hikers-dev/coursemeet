import {Pressable} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import styled from 'styled-components/native';

import {profileScreen} from '../../constants/screenNames';
import UserInformation from '../../components/Profile/UserInformation';
import {Title} from '@src/components/GlobalComponents';
import GlobalColor from '../../constants/globalColor';
import Icons from '../../../assets/svg';

import Histories from '../../components/Profile/Histories';
import {useState} from 'react';

//TODO: 기록부분에 유저의 게시글 추가(타유저도 동일)
export default function Profile() {
  const navigation = useNavigation();
  const goToOtherProfile = userId => {
    try {
      navigation.navigate(profileScreen.PROFILE_OTHER, {
        userId: parseInt(userId),
      });
    } catch (error) {
      console.error('Navigation error:', error);
    }
  };
  const settingButton = () => {
    return (
      <Pressable onPress={() => navigation.navigate(profileScreen.SETTING)}>
        <Icons.SettingIcon />
      </Pressable>
    );
  };
  const [userId, setUserId] = useState('');
  return (
    <Container>
      <Header>
        <Title
          title="마이페이지"
          goBack={false}
          buttons={[settingButton('black')]}
        />
      </Header>

      {/* <SearchBar>
        <Input
          placeholder="타 유저 검색( Id )"
          value={userId}
          onChangeText={text => {
            setUserId(text);
          }}
          onSubmitEditing={e => {
            const text = e.nativeEvent.text;
            console.log('Submit editing:', text);
            goToOtherProfile(text);
          }}></Input>
      </SearchBar> */}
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
const SearchBar = styled.Pressable`
  border: 1px solid black;
  padding: 10px;
  margin: 20px;
  border-radius: 10px;
  background-color: ${GlobalColor.GRAY[10]};
`;
const Input = styled.TextInput`
  color: ${GlobalColor.GRAY[90]};
`;
const ContentContainer = styled.ScrollView`
  flex: 1;
  background-color: ${GlobalColor.GRAY[10]};
`;
