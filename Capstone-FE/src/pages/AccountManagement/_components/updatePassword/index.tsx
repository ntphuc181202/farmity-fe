import { IModalProps } from '@/types/components/modal';
import { yupResolver } from '@hookform/resolvers/yup';
import { Modal, Input, Button } from 'antd';
import { useForm, Controller } from 'react-hook-form';
import { updatePasswordSchema } from '../accountForm';
import { useUpdatePassword } from '@/hooks/account';
import { EyeInvisibleOutlined, EyeTwoTone } from '@ant-design/icons';
import { useState } from 'react';
import ConfirmModal from '@/components/ConfirmModal';

interface UpdatePasswordData {
  newPassword: string;
  confirmPassword: string;
}

const UpdatePasswordModal = (props: IModalProps & { accountId: string }) => {
  const { open, onClose, onReload, accountId } = props;
  const [confirmOpen, setConfirmOpen] = useState<boolean>(false);

  const updatePassword = useUpdatePassword();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<UpdatePasswordData>({
    resolver: yupResolver(updatePasswordSchema)
  });

  const handleSubmitUpdatePassword = async (data: {
    newPassword: string;
    confirmPassword: string;
  }) => {
    setConfirmOpen(false);
    const payload = {
      accountID: accountId,
      password: data.confirmPassword
    };
    const isSuccess = await updatePassword(payload);

    if (isSuccess) {
      onReload();
      onClose();
    }
  };

  return (
    <Modal
      open={open}
      onCancel={onClose}
      footer={null}
      width={600}
    >
      <h2 className='text-center p-3'>Cập nhật mật khẩu</h2>
      <form
        onSubmit={handleSubmit(() => setConfirmOpen(true))}
        className='update-password-form'
      >
        <div className='form-group my-2'>
          <label
            htmlFor='newPassword'
            className='form-label'
          >
            Mật khẩu mới
          </label>
          <Controller
            name='newPassword'
            control={control}
            render={({ field }) => (
              <Input.Password
                id='newPassword'
                type='password'
                placeholder='Nhập mật khẩu mới'
                {...field}
                className='form-input'
                iconRender={visible =>
                  visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
                }
              />
            )}
          />
          {errors.newPassword && (
            <span className='error-message'>{errors.newPassword.message}</span>
          )}
        </div>

        <div className='form-group my-2'>
          <label
            htmlFor='confirmPassword'
            className='form-label'
          >
            Xác nhận mật khẩu
          </label>
          <Controller
            name='confirmPassword'
            control={control}
            render={({ field }) => (
              <Input.Password
                id='confirmPassword'
                type='password'
                placeholder='Xác nhận mật khẩu mới'
                {...field}
                className='form-input'
                iconRender={visible =>
                  visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
                }
              />
            )}
          />
          {errors.confirmPassword && (
            <span className='error-message'>{errors.confirmPassword.message}</span>
          )}
        </div>

        <div className='form-group py-3 d-flex justify-content-end gap-3'>
          <Button
            type='default'
            onClick={onClose}
            className='cancel-button'
          >
            Huỷ
          </Button>

          <Button
            type='primary'
            htmlType='submit'
            className='submit-button'
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Đang cập nhật...' : 'Cập nhật mật khẩu'}
          </Button>
        </div>
      </form>
      <ConfirmModal
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleSubmit(handleSubmitUpdatePassword)}
        title='Xác nhận cập nhật mật khẩu'
        message='Bạn có chắc chắn muốn cập nhật mật khẩu tài khoản này không?'
        type='warning'
      />
    </Modal>
  );
};

export default UpdatePasswordModal;
