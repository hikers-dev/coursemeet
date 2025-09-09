<<<<<<< HEAD
import styled from 'styled-components/native';

import {useExercisingContext} from '../../../contexts/ExercisingContext';
import {Text6SemiBold, Text7Bold} from '../../FontText';
import GlobalColor from '../../../GlobalColor';

export default function ButtonsContainer() {
  const {title, content, setDuration, resetTrackingData, setPace} =
    useExercisingContext();

  const CancelButton = ({onPress, style, children}) => {
    const Button = styled.Pressable`
      flex: 1;
      padding: 10px;
      border-radius: 6px;
      background-color: ${GlobalColor.white};
      border-width: 1px;
      border-color: ${GlobalColor.GrayScale[60]};
    `;

    const Text = styled(Text6SemiBold)`
      color: ${GlobalColor.GrayScale[100]};
      font-size: 15px;
      text-align: center;
    `;

    return (
      <Button onPress={onPress} style={style}>
        <Text>{children}</Text>
      </Button>
    );
  };

  const ConfirmButton = ({onPress, style, children}) => {
    const Button = styled.Pressable`
      flex: 1;
      padding: 10px;
      border-radius: 6px;
      background-color: ${GlobalColor.GrayScale[50]};
      border-color: ${GlobalColor.Orange[3]};
    `;

    const Text = styled(Text7Bold)`
      color: ${GlobalColor.white};
      font-size: 15px;
      text-align: center;
    `;

    return (
      <Button onPress={onPress} style={style}>
        <Text>{children}</Text>
      </Button>
    );
  };

  return (
    <ButtonContainer>
      <CancelButton
        onPress={() => {
          console.log('취소');
          setDuration(0);
          resetTrackingData();
          setPace(0);
        }}>
        취소
      </CancelButton>
      <ConfirmButton
        onPress={() => {
          console.log('완료');
          setDuration(0);
          resetTrackingData();
          setPace(0);
        }}
        style={{
          backgroundColor:
            title && content
              ? GlobalColor.Orange[2]
              : GlobalColor.GrayScale[50],
          borderWidth: title && content ? 1 : 0,
        }}>
        기록 완료!
      </ConfirmButton>
    </ButtonContainer>
  );
}

const ButtonContainer = styled.View`
  flex-direction: row;
  justify-content: space-around;
  align-items: center;
  padding: 10px;
  gap: 10px;
  background-color: ${GlobalColor.white};
  elevation: 20;
`;
=======
import styled from 'styled-components/native';

import {useExercisingContext} from '../../../contexts/ExercisingContext';
import {Text6SemiBold, Text7Bold} from '../../FontText';
import GlobalColor from '../../../GlobalColor';

export default function ButtonsContainer() {
  const {title, content, setDuration, setMetrics, setPace} =
    useExercisingContext();

  const CancelButton = ({onPress, style, children}) => {
    const Button = styled.Pressable`
      flex: 1;
      padding: 10px;
      border-radius: 6px;
      background-color: ${GlobalColor.white};
      border-width: 1px;
      border-color: ${GlobalColor.GrayScale[60]};
    `;

    const Text = styled(Text6SemiBold)`
      color: ${GlobalColor.GrayScale[100]};
      font-size: 15px;
      text-align: center;
    `;

    return (
      <Button onPress={onPress} style={style}>
        <Text>{children}</Text>
      </Button>
    );
  };

  const ConfirmButton = ({onPress, style, children}) => {
    const Button = styled.Pressable`
      flex: 1;
      padding: 10px;
      border-radius: 6px;
      background-color: ${GlobalColor.GrayScale[50]};
      border-color: ${GlobalColor.Orange[3]};
    `;

    const Text = styled(Text7Bold)`
      color: ${GlobalColor.white};
      font-size: 15px;
      text-align: center;
    `;

    return (
      <Button onPress={onPress} style={style}>
        <Text>{children}</Text>
      </Button>
    );
  };

  return (
    <ButtonContainer>
      <CancelButton
        onPress={() => {
          console.log('취소');
          setDuration(0);
          setMetrics(null);
          setPace(0);
        }}>
        취소
      </CancelButton>
      <ConfirmButton
        onPress={() => {
          console.log('완료');
          setDuration(0);
          setMetrics(null);
          setPace(0);
        }}
        style={{
          backgroundColor:
            title && content
              ? GlobalColor.Orange[2]
              : GlobalColor.GrayScale[50],
          borderWidth: title && content ? 1 : 0,
        }}>
        기록 완료!
      </ConfirmButton>
    </ButtonContainer>
  );
}

const ButtonContainer = styled.View`
  flex-direction: row;
  justify-content: space-around;
  align-items: center;
  padding: 10px;
  gap: 10px;
  background-color: ${GlobalColor.white};
  elevation: 20;
`;
>>>>>>> 07b0382 (feat: 서버개발)
