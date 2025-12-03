import {useState, useEffect} from 'react';
import styled from 'styled-components/native';

import {getItemByString} from '../../api/AsyncStorage';
import {STORAGE_KEYS} from '../../constants/Constants';
import {getUserById} from '@src/api/DatabaseApiController';

export default function UserInformationOther({name, email}) {
  const createInfoItem = (label, value) => (
    <InfoRow>
      <Label>{label}</Label>
      <Value>{value}</Value>
    </InfoRow>
  );

  return (
    <Container>
      <SectionTitle>유저 정보</SectionTitle>
      {createInfoItem('닉네임', name)}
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
