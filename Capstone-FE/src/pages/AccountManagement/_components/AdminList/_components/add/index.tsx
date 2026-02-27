import { IModalProps } from '@/types/components/modal';
import { yupResolver } from '@hookform/resolvers/yup';
import { Modal, Input, Button, DatePicker, Select } from 'antd';
import { useForm, Controller } from 'react-hook-form';
import { SystemHooks } from '@/hooks/system';
import { useCreateAdmin } from '@/hooks/account';
import { createAdminSchema } from '../../../accountForm';
import { AdminData } from '@/services/account';
import { EyeInvisibleOutlined, EyeTwoTone } from '@ant-design/icons';

type AdminDataClone = {
  username: string;
  fullName: string;
  password: string;
  phone?: string | undefined;
  email: string;
  address?: string;
  schoolId: string;
  roles?: string[];
};

const CreateAdminModal = (props: IModalProps) => {
  const { open, onClose, onReload } = props;

  const { schoolList } = SystemHooks();

  const createAdmin = useCreateAdmin();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<AdminDataClone>({
    resolver: yupResolver(createAdminSchema)
  });

  const handleSubmitCreateAdmin = async (data: AdminDataClone) => {
    const payload: AdminData = {
      ...data,
      roles: ['1']
    };
    const isSuccess = await createAdmin(payload);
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
      <h2 className='text-center p-3'>Tạo quản trị viên mới</h2>
      <form
        onSubmit={handleSubmit(handleSubmitCreateAdmin)}
        className='teacher-form'
      >
        <div className='form-group my-2'>
          <label
            htmlFor='username'
            className='form-label'
          >
            Tên đăng nhập <span className='text-danger'>*</span>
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
        </div>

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
            htmlFor='password'
            className='form-label'
          >
            Mật khẩu <span className='text-danger'>*</span>
          </label>
          <Controller
            name='password'
            control={control}
            render={({ field }) => (
              <Input.Password
                id='password'
                type='password'
                placeholder='Nhập mật khẩu'
                {...field}
                className='form-input'
                iconRender={visible =>
                  visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
                }
              />
            )}
          />
          {errors.password && (
            <span className='error-message'>{errors.password.message}</span>
          )}
        </div>

        <div className='form-group my-2'>
          <label
            htmlFor='phone'
            className='form-label'
          >
            Số điện thoại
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
            {isSubmitting ? 'Đang tạo tài khoản...' : 'Tạo tài khoản'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default CreateAdminModal;
