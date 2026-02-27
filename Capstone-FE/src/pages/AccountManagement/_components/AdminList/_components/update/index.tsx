import { IModalProps } from '@/types/components/modal';
import { yupResolver } from '@hookform/resolvers/yup';
import { Modal, Input, Button, DatePicker, Select } from 'antd';
import { useForm, Controller } from 'react-hook-form';
import { SystemHooks } from '@/hooks/system';
import { useEffect, useState } from 'react';
import dayjs, { Dayjs } from 'dayjs';
import { UpdateAdminData } from '@/services/account';
import { useGetAdmin, useUpdateAdmin } from '@/hooks/account';
import { updateAdminSchema } from '../../../accountForm';
import { ExclamationCircleOutlined } from '@ant-design/icons';
import ConfirmModal from '@/components/ConfirmModal';

const UpdateAdminModal = (
  props: IModalProps & {
    accountId: string;
  }
) => {
  const { open, onClose, onReload, accountId } = props;

  const { schoolList } = SystemHooks();
  const [confirmOpen, setConfirmOpen] = useState<boolean>(false);

  const { admin, refetch } = useGetAdmin(accountId && accountId !== '' ? accountId : '');

  useEffect(() => {
    if (open) {
      refetch();
    }
  }, [accountId]);

  const updateAdmin = useUpdateAdmin();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue
  } = useForm<UpdateAdminData>({
    resolver: yupResolver(updateAdminSchema) as any
  });

  useEffect(() => {
    if (admin) {
      setValue('fullName', admin.fullName || '');
      setValue('schoolId', admin.schoolId || '');
      setValue('phone', admin.phone || '');
      setValue('email', admin.email || '');
      // setValue('address', admin. || '');

      // const schoolSelect = schoolList?.find(school => {
      //   return school.id === teacher.schoolId;
      // });
      // setValue('schoolId', teacher.schoolId ?? '');
    }
  }, [admin, setValue]);

  const handleSubmitUpdateAdmin = async (data: any) => {
    setConfirmOpen(false);
    const payload = {
      ...data,
      accountID: accountId
    };

    const isSuccess = await updateAdmin(payload);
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
      width={800}
    >
      <h2 className='text-center p-3'>Cập nhật quản trị viên</h2>
      <form
        onSubmit={handleSubmit(() => setConfirmOpen(true))}
        className='admin-form'
      >
        {/* <div className='form-group'>
          <label
            htmlFor='username'
            className='form-label'
          >
            Tên đăng nhập
          </label>
          <Controller
            name='username'
            control={control}
            render={({ field }) => (
              <Input
                id='username'
                type='text'
                placeholder='Nhập tên đăng nhập'
                {...field}
                className='form-input'
              />
            )}
          />
          {errors.username && (
            <span className='error-message'>{errors.username.message}</span>
          )}
        </div> */}

        <div className='form-group my-2'>
          <label
            htmlFor='fullName'
            className='form-label'
          >
            Họ và tên <span className='text-danger'>*</span>
          </label>
          <Controller
            name='fullName'
            control={control}
            render={({ field }) => (
              <Input
                id='fullName'
                type='text'
                placeholder='Nhập họ và tên'
                {...field}
                className='form-input'
              />
            )}
          />
          {errors.fullName && (
            <span className='error-message'>{errors.fullName.message}</span>
          )}
        </div>

        <div className='form-group my-2'>
          <label
            htmlFor='phone'
            className='form-label'
          >
            Số điện thoại <span className='text-danger'>*</span>
          </label>
          <Controller
            name='phone'
            control={control}
            render={({ field }) => (
              <Input
                id='phone'
                type='text'
                placeholder='Nhập số điện thoại'
                {...field}
                className='form-input'
              />
            )}
          />
        </div>

        <div className='form-group my-2'>
          <label
            htmlFor='email'
            className='form-label'
          >
            Email <span className='text-danger'>*</span>
          </label>
          <Controller
            name='email'
            control={control}
            render={({ field }) => (
              <Input
                id='email'
                type='text'
                placeholder='Nhập email'
                {...field}
                className='form-input'
              />
            )}
          />
          {errors.email && <span className='error-message'>{errors.email.message}</span>}
        </div>

        <div className='form-group my-2'>
          <label
            htmlFor='address'
            className='form-label'
          >
            Địa chỉ
          </label>
          <Controller
            name='address'
            control={control}
            render={({ field }) => (
              <Input
                id='address'
                type='text'
                placeholder='Nhập địa chỉ'
                {...field}
                className='form-input'
              />
            )}
          />
        </div>

        <div className='form-group my-2'>
          <label
            htmlFor='schoolId'
            className='form-label w-100'
          >
            Mã trường <span className='text-danger'>*</span>
          </label>
          <Controller
            name='schoolId'
            control={control}
            render={({ field }) => (
              <Select
                id='schoolId'
                placeholder='Chọn trường'
                className='w-100'
                {...field}
                options={
                  schoolList?.map((school: any) => ({
                    value: school.id,
                    label: school.schoolName
                  })) || []
                }
              />
            )}
          />
          {errors.schoolId && (
            <span className='error-message'>{errors.schoolId.message}</span>
          )}
        </div>

        {/* <div className='form-group'>
          <label
            htmlFor='roles'
            className='form-label w-100'
          >
            Vai trò
          </label>
          <Controller
            name='roles'
            control={control}
            render={({ field }) => (
              <Select
                id='roles'
                placeholder='Chọn vai trò'
                className='w-100'
                mode='multiple'
                {...field}
                options={
                  roleTeacherList?.map((role: any) => ({
                    value: role.id,
                    label: role.roleName
                  })) || []
                }
              />
            )}
          />
          {errors.roles && <span className='error-message'>{errors.roles.message}</span>}
        </div> */}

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
            {isSubmitting ? 'Đang cập nhật..' : 'Cập nhật tài khoản'}
          </Button>
        </div>
      </form>
      <ConfirmModal
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleSubmit(handleSubmitUpdateAdmin)}
        title='Xác nhận cập nhật'
        message='Bạn có chắc chắn muốn cập nhật thông tin này không?'
        type='warning'
      />
    </Modal>
  );
};

export default UpdateAdminModal;
