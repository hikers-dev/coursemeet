import {useNavigation} from '@react-navigation/native';
import styled from 'styled-components/native';
import {useState, useEffect} from 'react';

import {Title} from '@src/components/GlobalComponents';
import GlobalColor from '../../constants/globalColor';
import {getUserById} from '@src/api/databaseApiController';

import Histories from '../../components/Profile/Histories';
import UserInformationOther from '@src/components/Profile/UserInformationOther';
import {StatusBar} from 'react-native';

// 다른 유저의 프로필 페이지
export default function Profile({route}) {
  const id = route.params.userId;
  const [profile, setProfile] = useState({
    name: '닉네임',
    email: '이메일',
  });
  const [success, setSuccess] = useState();
  useEffect(() => {
    fetchUserInfo();
  }, []);

  const fetchUserInfo = async () => {
    try {
      const res = await getUserById(id);
      const userInfo = res.data.data;
      console.log('userInfo: ', userInfo);
      setProfile({
        name: userInfo.name,
        email: userInfo.email,
      });
      setSuccess(true);
    } catch (error) {
      if (error.response.data.message == '사용자를 찾을 수 없습니다.')
        console.error('사용자를 찾을 수 없습니다.');
      else {
        console.error('fail fetch user', error);
      }
      setSuccess(false);
    }
  };
  return (
    <>
      {success ? (
        <Container>
          <Header>
            <Title title={`${profile.name}님의 페이지`} goBack={true} />
          </Header>

          <ContentContainer contentContainerStyle={{gap: 10}}>
            <UserInformationOther name={profile.name} email={profile.email} />
            <Histories />
          </ContentContainer>
        </Container>
      ) : (
        <Container>
          <Header>
            <Title title={`존재하지 않는 사용자`} goBack={true} />
          </Header>
        </Container>
      )}
    </>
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
  background-color: ${GlobalColor.GRAY[10]};
`;
