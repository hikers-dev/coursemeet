import {useState} from 'react';
import ConfirmModal from '../components/Profile/ConfirmModal';

export default function useConfirmModal() {
  const [visible, setVisible] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [onConfirm, setOnConfirm] = useState(() => {});

  const openModal = ({title, description, onConfirm}) => {
    setTitle(title);
    setDescription(description);
    //화살표 함수 두번 씌워야 함 왜지?
    setOnConfirm(() => () => {
      onConfirm();
      setVisible(false);
    });
    setVisible(true);
  };

  const modalComponent = (
    <ConfirmModal
      visible={visible}
      title={title}
      description={description}
      onConfirm={onConfirm}
      onCancel={() => setVisible(false)}
    />
  );
  return {openModal, modalComponent};
}
