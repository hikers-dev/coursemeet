<<<<<<< HEAD
import {useState} from 'react';
import styled from 'styled-components/native';

import {getItemByString} from '../../api/AsyncStorage';
import {STORAGE_KEYS} from '../../constants/Constants';

export default function UserInformation() {
  // const {profile} = useProfileContext();
  const [profile, setProfile] = useState({
    nickname: '',
    email: '',
  });

  const handleOnLayout = async () => {
    const nickname = await getItemByString(STORAGE_KEYS.NICKNAME);
    const email = await getItemByString(STORAGE_KEYS.EMAIL);
    setProfile({nickname, email});
  };

  const createInfoItem = (label, value) => (
    <InfoRow>
      <Label>{label}</Label>
      <Value>{value}</Value>
    </InfoRow>
  );

  return (
    <Container onLayout={handleOnLayout}>
      <SectionTitle>유저 정보</SectionTitle>
      {createInfoItem('닉네임', profile?.nickname)}
      {createInfoItem('이메일', profile?.email)}
    </Container>
  );
}
const Container = styled.View`
  background-color: white;
  padding: 20px;
  /* padding-bottom: 50px; */
`;

const SectionTitle = styled.Text`
  margin-bottom: 20px;
  color: #67738e;
  font-size: 14px;
`;

const InfoRow = styled.View`
  flex-direction: row;
  margin: 10px;
`;
const Label = styled.Text`
  flex: 1;
  font-size: 14px;
`;
const Value = styled.Text`
  flex: 3;
  font-size: 16px;
  color: #8491a7;
`;
=======
import {useState} from 'react';
import styled from 'styled-components/native';

import {getItemByString} from '../../api/AsyncStorage';
import {STORAGE_KEYS} from '../../constants/Constants';

export default function UserInformation() {
  // const {profile} = useProfileContext();
  const [profile, setProfile] = useState({
    nickname: '',
    email: '',
  });

  const handleOnLayout = async () => {
    const nickname = await getItemByString(STORAGE_KEYS.NICKNAME);
    const email = await getItemByString(STORAGE_KEYS.EMAIL);
    setProfile({nickname, email});
  };

  const createInfoItem = (label, value) => (
    <InfoRow>
      <Label>{label}</Label>
      <Value>{value}</Value>
    </InfoRow>
  );

  return (
    <Container onLayout={handleOnLayout}>
      <SectionTitle>유저 정보</SectionTitle>
      {createInfoItem('닉네임', profile?.nickname)}
      {createInfoItem('이메일', profile?.email)}
    </Container>
  );
}
const Container = styled.View`
  padding: 20px;
  padding-bottom: 50px;
`;

const SectionTitle = styled.Text`
  margin-bottom: 20px;
  color: #67738e;
  font-size: 14px;
`;

const InfoRow = styled.View`
  flex-direction: row;
  margin: 10px;
`;
const Label = styled.Text`
  flex: 1;
  font-size: 14px;
`;
const Value = styled.Text`
  flex: 3;
  font-size: 16px;
  color: #8491a7;
`;
>>>>>>> 07b0382 (feat: 서버개발)
