// components/ConfirmModal.js
import React from 'react';
import {Modal} from 'react-native';
import styled from 'styled-components/native';

export default function ConfirmModal({
  visible,
  title,
  description,
  onCancel,
  onConfirm,
}) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent>
      <Backdrop onPress={onCancel}>
        <ModalBox activeOpacity={1}>
          <Title>{title}</Title>
          <Description>{description}</Description>
          <ButtonRow>
            <CancelButton onPress={onCancel}>
              <ButtonText cancel>취소</ButtonText>
            </CancelButton>
            <ConfirmButton onPress={onConfirm}>
              <ButtonText>확인</ButtonText>
            </ConfirmButton>
          </ButtonRow>
        </ModalBox>
      </Backdrop>
    </Modal>
  );
}
const Backdrop = styled.Pressable`
  flex: 1;
  background-color: rgba(0, 0, 0, 0.4);
  justify-content: center;
  align-items: center;
`;

const ModalBox = styled.TouchableOpacity`
  width: 80%;
  background-color: #fff;
  border-radius: 12px;
  padding: 24px 20px;
  elevation: 5; /* Android */
  shadow-color: #000; /* iOS */
  shadow-offset: 0px 2px;
  shadow-opacity: 0.2;
  shadow-radius: 4px;
`;

const Title = styled.Text`
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 10px;
  text-align: center;
`;

const Description = styled.Text`
  font-size: 15px;
  color: #555;
  text-align: center;
  margin-bottom: 20px;
`;

const ButtonRow = styled.View`
  flex-direction: row;
  justify-content: space-between;
`;

const CancelButton = styled.TouchableOpacity`
  flex: 1;
  padding: 10px 0;
  margin-right: 8px;
  border-radius: 8px;
  background-color: #e0e0e0;
`;

const ConfirmButton = styled.TouchableOpacity`
  flex: 1;
  padding: 10px 0;
  border-radius: 8px;
  background-color: #ff5b5b;
`;

const ButtonText = styled.Text`
  color: ${props => (props.cancel ? '#333' : '#fff')};
  font-size: 16px;
  text-align: center;
`;
