import { IModalProps } from '@/types/components/modal';
import { yupResolver } from '@hookform/resolvers/yup';
import { Modal, Input, Button, DatePicker, Select } from 'antd';
import { useForm, Controller } from 'react-hook-form';
import { TeacherData } from '@/services/account';
import { createTeacherSchema } from '../../../accountForm';
import { SystemHooks } from '@/hooks/system';
import { useCreateTeacher } from '@/hooks/account';
import { useGetInfo } from '@/hooks/info/useGetInfo';
import { hasRole } from '@/permission/Permissions';
import { EyeInvisibleOutlined, EyeTwoTone } from '@ant-design/icons';

type TeacherDataClone = {
  username: string;
  password: string;
  fullName: string;
  phone?: string | undefined;
  email?: string | undefined;
  address?: string;
  dob?: string;
  citizenID?: string | undefined;
  schoolId: string;
  roles: string[];
};

const CreateTeacherModal = (props: IModalProps) => {
  const { open, onClose, onReload } = props;

  const { schoolList, roleTeacherList } = SystemHooks();

  const createTeacher = useCreateTeacher();

  const { getSchoolInfo } = useGetInfo();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<TeacherDataClone>({
    resolver: yupResolver(createTeacherSchema)
  });

  const handleSubmitCreateTeacher = async (data: TeacherData) => {
    const isSuccess = await createTeacher(data);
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
      <h2 className='text-center p-3'>Tạo giáo viên mới</h2>
      <form
        onSubmit={handleSubmit(handleSubmitCreateTeacher)}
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
                type='email'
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
          {errors.phone && <span className='error-message'>{errors.phone.message}</span>}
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
          {errors.address && (
            <span className='error-message'>{errors.address.message}</span>
          )}
        </div>

        <div className='form-group my-2'>
          <label
            htmlFor='citizenID'
            className='form-label'
          >
            CMND/CCCD
          </label>
          <Controller
            name='citizenID'
            control={control}
            render={({ field }) => (
              <Input
                id='citizenID'
                type='text'
                placeholder='Nhập CMND/CCCD'
                {...field}
                className='form-input'
              />
            )}
          />
          {errors.citizenID && (
            <span className='error-message'>{errors.citizenID.message}</span>
          )}
        </div>

        <div className='form-group my-2'>
          <label
            htmlFor='dob'
            className='form-label'
          >
            Ngày sinh
          </label>
          <Controller
            name='dob'
            control={control}
            render={({ field }) => (
              <DatePicker
                id='dob'
                placeholder='Chọn ngày sinh'
                {...field}
                className='form-control'
              />
            )}
          />
          {errors.dob && <span className='error-message'>{errors.dob.message}</span>}
        </div>

        {hasRole('SUPER_ADMIN') ? (
          <div className='form-group my-2'>
            <label
              htmlFor='schoolId'
              className='form-label'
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
                    schoolList?.map(school => ({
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
        ) : (
          <Controller
            name='schoolId'
            control={control}
            defaultValue={getSchoolInfo().schoolId}
            render={({ field }) => (
              <input
                type='hidden'
                {...field}
              />
            )}
          />
        )}

        <div className='form-group my-2'>
          <label
            htmlFor='roles'
            className='form-label w-100'
          >
            Vai trò <span className='text-danger'>*</span>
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
            {isSubmitting ? 'Đang tạo tài khoản...' : 'Tạo tài khoản'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default CreateTeacherModal;
