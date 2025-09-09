<<<<<<< HEAD
import {useState} from 'react';
import {ConfirmModal} from '../components/ReusableComponents';

export default function useConfirmModal() {
  const [visible, setVisible] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [onConfirm, setOnConfirm] = useState(() => {});
  const [cancelText, setCancelText] = useState('취소');
  const [confirmText, setConfirmText] = useState('확인');
  const [cancelColor, setCancelColor] = useState(GlobalColor.white);
  const [confirmColor, setConfirmColor] = useState(GlobalColor.red);
  const [cancelButton, setCancelButton] = useState(null);
  const [confirmButton, setConfirmButton] = useState(null);
  const [radius, setRadius] = useState(16);

  const openModal = ({
    title,
    description,
    onConfirm,
    cancelText = '취소',
    confirmText = '확인',
    cancelColor = GlobalColor.white,
    confirmColor = GlobalColor.red,
    cancelButton = null,
    confirmButton = null,
    radius = 16,
  }) => {
    setTitle(title);
    setDescription(description);
    //화살표 함수 두번 씌워야 함 왜지?
    setOnConfirm(() => () => {
      onConfirm();
      setVisible(false);
    });
    setVisible(true);
    setCancelText(cancelText);
    setConfirmText(confirmText);
    setCancelColor(cancelColor);
    setConfirmColor(confirmColor);
    setCancelButton(cancelButton);
    setConfirmButton(confirmButton);
    setRadius(radius);
  };

  const modalComponent = (
    <ConfirmModal
      visible={visible}
      title={title}
      description={description}
      onConfirm={onConfirm}
      onCancel={() => setVisible(false)}
      cancelText={cancelText}
      confirmText={confirmText}
      cancelColor={cancelColor}
      confirmColor={confirmColor}
      cancelButton={cancelButton}
      confirmButton={confirmButton}
      radius={radius}
    />
  );
  return {openModal, modalComponent};
}
=======
import {useState} from 'react';
import {ConfirmModal} from '../components/ReusableComponents';
// import ConfirmModal from '../components/Profile/ConfirmModal';

export default function useConfirmModal() {
  const [visible, setVisible] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [onConfirm, setOnConfirm] = useState(() => {});
  const [cancelText, setCancelText] = useState('취소');
  const [confirmText, setConfirmText] = useState('확인');
  const [cancelColor, setCancelColor] = useState(GlobalColor.white);
  const [confirmColor, setConfirmColor] = useState(GlobalColor.red);
  const [cancelButton, setCancelButton] = useState(null);
  const [confirmButton, setConfirmButton] = useState(null);
  const [radius, setRadius] = useState(16);

  const openModal = ({
    title,
    description,
    onConfirm,
    cancelText = '취소',
    confirmText = '확인',
    cancelColor = GlobalColor.white,
    confirmColor = GlobalColor.red,
    cancelButton = null,
    confirmButton = null,
    radius = 16,
  }) => {
    setTitle(title);
    setDescription(description);
    //화살표 함수 두번 씌워야 함 왜지?
    setOnConfirm(() => () => {
      onConfirm();
      setVisible(false);
    });
    setVisible(true);
    setCancelText(cancelText);
    setConfirmText(confirmText);
    setCancelColor(cancelColor);
    setConfirmColor(confirmColor);
    setCancelButton(cancelButton);
    setConfirmButton(confirmButton);
    setRadius(radius);
  };

  const modalComponent = (
    <ConfirmModal
      visible={visible}
      title={title}
      description={description}
      onConfirm={onConfirm}
      onCancel={() => setVisible(false)}
      cancelText={cancelText}
      confirmText={confirmText}
      cancelColor={cancelColor}
      confirmColor={confirmColor}
      cancelButton={cancelButton}
      confirmButton={confirmButton}
      radius={radius}
    />
  );
  return {openModal, modalComponent};
}
>>>>>>> 07b0382 (feat: 서버개발)
