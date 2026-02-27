import { useDeleteSubject } from '@/hooks/class';
import { ExclamationCircleOutlined } from '@ant-design/icons';
import { Modal } from 'antd';

import { FC } from 'react';

interface ConfirmDeleteModalProps {
  open: boolean;
  onClose: () => void;
  onReload: () => void;
  subjectId: string;
}

const ConfirmDeleteModal: FC<ConfirmDeleteModalProps> = ({
  open,
  onClose,
  onReload,
  subjectId
}) => {
  const deleteSub = useDeleteSubject();

  const handleDelete = async () => {
    const isSuccess = await deleteSub(subjectId);
    if (isSuccess) {
      onReload();
      onClose();
    }
  };

  return (
    <Modal
      title='Xác nhận xoá'
      open={open}
      onOk={handleDelete}
      onCancel={onClose}
      okText='Xoá'
      cancelText='Huỷ'
      okButtonProps={{ danger: true }}
    >
      <p>
        <ExclamationCircleOutlined style={{ color: 'red', marginRight: 8 }} />
        Bạn có chắc chắn muốn xoá môn học này không?
      </p>
    </Modal>
  );
};

export default ConfirmDeleteModal;
