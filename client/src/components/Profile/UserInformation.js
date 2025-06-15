import styled from 'styled-components/native';
import {useProfileContext} from '../../contexts/ProfileContext';

export default function UserInformation() {
  const {profile} = useProfileContext();
  return (
    <Container>
      <SectionTitle>유저 정보</SectionTitle>
      <InfoRow>
        <Label>닉네임</Label>
        <Value>{profile.nickname}</Value>
      </InfoRow>
      <InfoRow>
        <Label>전화번호</Label>
        <Value>{profile.phoneNumber}</Value>
      </InfoRow>
      <InfoRow>
        <Label>나이</Label>
        <Value>{profile.age}</Value>
      </InfoRow>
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
