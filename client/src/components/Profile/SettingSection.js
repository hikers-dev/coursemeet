<<<<<<< HEAD
import React from 'react';
import styled from 'styled-components/native';
import {Pressable} from 'react-native';
import Icons from '../../assets/svg';

export default function SettingSection({title, items}) {
  return (
    <SectionContainer>
      <SectionTitle>{title}</SectionTitle>
      {items.map((item, index) => (
        <TouchableRow key={index} onPress={item.onPress}>
          <RowText>{item.label}</RowText>
          <Icons.ArrowIcon size={20} color={'black'} rotate={270} />
        </TouchableRow>
      ))}
    </SectionContainer>
  );
}

const SectionContainer = styled.View`
  background-color: white;
  padding: 20px 16px;
  /* border-top-width: 10px; */
  /* border-top-color: #f8fafc; */
`;

const SectionTitle = styled.Text`
  font-size: 14px;
  color: #67738e;
  margin-bottom: 12px;
`;

const TouchableRow = styled(Pressable)`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 14px;
`;

const RowText = styled.Text`
  font-size: 16px;
`;
=======
import React from 'react';
import styled from 'styled-components/native';
import {Pressable} from 'react-native';
import Icons from '../../assets/svg';

export default function SettingSection({title, items}) {
  return (
    <SectionContainer>
      <SectionTitle>{title}</SectionTitle>
      {items.map((item, index) => (
        <TouchableRow key={index} onPress={item.onPress}>
          <RowText>{item.label}</RowText>
          <Icons.ArrowIcon size={20} color={'black'} rotate={270} />
        </TouchableRow>
      ))}
    </SectionContainer>
  );
}

const SectionContainer = styled.View`
  background-color: white;
  padding: 20px 16px;
  border-top-width: 10px;
  border-top-color: #f8fafc;
`;

const SectionTitle = styled.Text`
  font-size: 14px;
  color: #67738e;
  margin-bottom: 12px;
`;

const TouchableRow = styled(Pressable)`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 14px;
`;

const RowText = styled.Text`
  font-size: 16px;
`;
>>>>>>> 07b0382 (feat: 서버개발)
