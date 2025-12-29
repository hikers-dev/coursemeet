import {useState} from 'react';
import {Modal, ViewStyle} from 'react-native';
import styled from 'styled-components/native';

import {
  Text5Medium,
  Text6SemiBold,
  Text7Bold,
} from '@src/components/GlobalComponents';
import GlobalColor from '@src/constants/globalColor';

interface ConfirmModalProps {
  visible: boolean;
  title?: string;
  description: string;
  confirm: {
    onConfirm: () => void;
    text?: string;
    style?: ViewStyle;
    // custom?: JSX.Element;
  };
  cancel?: {
    onCancel: () => void;
    text?: string;
    style?: ViewStyle;
    // custom?: JSX.Element;
  };
  style?: ViewStyle;
}

/**
 * 확인 모달
 */
function ConfirmModal({
  visible,
  title,
  description,
  confirm,
  cancel,
  style,
}: ConfirmModalProps) {
  const Backdrop = styled.Pressable`
    flex: 1;
    background-color: rgba(0, 0, 0, 0.4);
    justify-content: center;
    align-items: center;
  `;

  const ModalBox = styled.View`
    width: 80%;
    background-color: ${GlobalColor.WHITE};
    border-radius: 16px;
    padding: 20px 30px;
    elevation: 5;
  `;

  const Title = styled(Text6SemiBold)`
    font-size: 18px;
    margin-bottom: 10px;
    text-align: center;
  `;

  const Description = styled(Text5Medium)`
    font-size: 15px;
    color: ${GlobalColor.GRAY[110]};
    text-align: center;
    margin-bottom: 28px;
  `;

  const ButtonRow = styled.View`
    flex-direction: row;
    justify-content: space-between;
    gap: 20px;
  `;

  const CancelButton = styled.TouchableOpacity`
    flex: 1;
    padding: 10px;
    border-radius: 6px;
    background-color: ${GlobalColor.WHITE};
    border-width: 1px;
    border-color: ${GlobalColor.GRAY[60]};
  `;

  const ConfirmButton = styled.TouchableOpacity`
    flex: 1;
    padding: 10px;
    border-radius: 6px;
    background-color: ${GlobalColor.RED};
  `;

  const CancelButtonText = styled(Text6SemiBold)`
    color: ${GlobalColor.GRAY[100]};
    font-size: 15px;
    text-align: center;
  `;

  const ConfirmButtonText = styled(Text7Bold)`
    color: ${GlobalColor.WHITE};
    font-size: 15px;
    text-align: center;
  `;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent>
      <Backdrop onPress={cancel!.onCancel}>
        <ModalBox style={style}>
          {title && <Title>{title}</Title>}
          <Description>{description}</Description>
          <ButtonRow>
            {cancel && (
              <CancelButton onPress={cancel.onCancel} style={cancel.style}>
                <CancelButtonText>{cancel.text}</CancelButtonText>
              </CancelButton>
            )}
            <ConfirmButton onPress={confirm.onConfirm} style={confirm.style}>
              <ConfirmButtonText>{confirm.text}</ConfirmButtonText>
            </ConfirmButton>
          </ButtonRow>
        </ModalBox>
      </Backdrop>
    </Modal>
  );
}

export default function useConfirmModal() {
  const [visible, setVisible] = useState(false);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [modalStyle, setModalStyle] = useState<ViewStyle>({borderRadius: 16});

  const [onConfirm, setOnConfirm] = useState<() => void>(() => () => {});
  const [confirmText, setConfirmText] = useState('확인');
  const [confirmStyle, setConfirmStyle] = useState<ViewStyle>({
    backgroundColor: GlobalColor.RED,
  });

  const [onCancel, setOnCancel] = useState<() => void>(() => () => {
    setVisible(false);
  });
  const [cancelText, setCancelText] = useState('취소');
  const [cancelStyle, setCancelStyle] = useState<ViewStyle>({
    backgroundColor: GlobalColor.WHITE,
  });

  const [customCancelButton, setCustomCancelButton] = useState(null);
  const [customConfirmButton, setCustomConfirmButton] = useState(null);

  const openModal = ({
    title = '',
    description,
    confirm,
    cancel,
    style,
  }: Omit<ConfirmModalProps, 'visible'>) => {
    setVisible(true);

    setDescription(description);

    if (title) setTitle(title);
    if (style) setModalStyle({...modalStyle, ...style});

    setOnConfirm(() => () => {
      confirm.onConfirm();
      setVisible(false);
    });
    if (confirm.text) setConfirmText(confirm.text);
    if (confirm.style) setConfirmStyle(confirm.style);

    if (cancel) {
      if (cancel.onCancel)
        setOnCancel(() => () => {
          cancel.onCancel();
          setVisible(false);
        });
      if (cancel.text) setCancelText(cancel.text);
      if (cancel.style) setCancelStyle(cancel.style);
    }
  };

  const modalComponent = (
    <ConfirmModal
      visible={visible}
      title={title}
      description={description}
      style={modalStyle}
      confirm={{onConfirm: onConfirm, text: confirmText, style: confirmStyle}}
      cancel={{
        onCancel: onCancel,
        text: cancelText,
        style: cancelStyle,
      }}
    />
  );
  return {openModal, modalComponent};
}
