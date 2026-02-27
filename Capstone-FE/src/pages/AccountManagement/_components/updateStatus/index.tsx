import { IModalProps } from '@/types/components/modal';
import { yupResolver } from '@hookform/resolvers/yup';
import { Modal, Input, Button, Select } from 'antd';
import { useForm, Controller } from 'react-hook-form';
import { updateStatusSchema } from '../accountForm';
import { useGetAdmin, useUpdatePassword, useUpdateStatus } from '@/hooks/account';
import { SystemHooks } from '@/hooks/system';
import { useEffect, useState } from 'react';
import { StatusRes } from '@/services/system';
import ConfirmModal from '@/components/ConfirmModal';

interface UpdateStatusData {
  accountStatusID: string;
}

const UpdateStatusModal = (props: IModalProps & { accountId: string }) => {
  const { open, onClose, onReload, accountId } = props;
  const [confirmOpen, setConfirmOpen] = useState<boolean>(false);
  const updateStatus = useUpdateStatus();

  const status = SystemHooks().statusList;

  const { admin, refetch } = useGetAdmin(accountId && accountId !== '' ? accountId : '');

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue
  } = useForm<UpdateStatusData>({
    resolver: yupResolver(updateStatusSchema)
  });

  useEffect(() => {
    if (open) {
      refetch();
    }
  }, [accountId]);

  useEffect(() => {
    if (admin) {
      setValue('accountStatusID', admin.statusId || '');
    }
  }, [admin, setValue]);

  const handleSubmitUpdateStatus = async (data: { accountStatusID: string }) => {
    setConfirmOpen(false);
    const isSuccess = await updateStatus({
      accountID: accountId,
      accountStatusID: data.accountStatusID
    });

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
      <h2 className='text-center p-3'>Cập nhật trạng thái</h2>
      <form
        onSubmit={handleSubmit(() => setConfirmOpen(true))}
        className='update-password-form'
      >
        <div className='form-group my-2'>
          <label
            htmlFor='accountStatusID'
            className='form-label w-100'
          >
            Trạng thái
          </label>
          <Controller
            name='accountStatusID'
            control={control}
            render={({ field }) => (
              <Select
                id='accountStatusID'
                placeholder='Nhập mật khẩu mới'
                {...field}
                className='form-input w-100'
                options={status
                  ?.filter((item: StatusRes) => item.statusCode !== 'DELETED')
                  .map((item: StatusRes) => {
                    return {
                      label: item.statusName,
                      value: item.id
                    };
                  })}
              />
            )}
          />
          {errors.accountStatusID && (
            <span className='error-message'>{errors.accountStatusID.message}</span>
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
            {isSubmitting ? 'Đang cập nhật...' : 'Cập nhật trạng thái'}
          </Button>
        </div>
      </form>
      <ConfirmModal
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleSubmit(handleSubmitUpdateStatus)}
        title='Xác nhận cập nhật trạng thái'
        message='Bạn có chắc chắn muốn cập nhật trạng thái tài khoản này không?'
        type='warning'
      />
    </Modal>
  );
};

export default UpdateStatusModal;
