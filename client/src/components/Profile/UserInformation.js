import styled from 'styled-components/native';
import {useStore} from 'zustand';

import {userInfoStore} from '@src/store/userInfoStore';

export default function UserInformation() {
  const nickname = useStore(userInfoStore, state => state.nickname);
  const email = useStore(userInfoStore, state => state.email);

  const createInfoItem = (label, value) => (
    <InfoRow>
      <Label>{label}</Label>
      <Value>{value}</Value>
    </InfoRow>
  );

  return (
    <Container>
      <SectionTitle>유저 정보</SectionTitle>
      {createInfoItem('닉네임', nickname)}
      {createInfoItem('이메일', email)}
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
