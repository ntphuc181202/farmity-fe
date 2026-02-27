import { IModalProps } from '@/types/components/modal';
import { yupResolver } from '@hookform/resolvers/yup';
import { Modal, Input, Button } from 'antd';
import { useForm, Controller } from 'react-hook-form';
import { useEffect } from 'react';
import { useGetSchool, useUpdateSchool } from '@/hooks/school';
import { UpdateSchoolRequest } from '@/services/school';
import { updateSchoolSchema } from '../schoolForm';

const UpdateSchoolModal = (
  props: IModalProps & {
    schoolId: string;
  }
) => {
  const { open, onClose, onReload, schoolId } = props;

  const { school, refetch } = useGetSchool(schoolId && schoolId !== '' ? schoolId : '');

  useEffect(() => {
    if (open) {
      refetch();
    }
  }, [schoolId]);

  const updateSchool = useUpdateSchool();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue
  } = useForm<UpdateSchoolRequest>({
    resolver: yupResolver(updateSchoolSchema) as any
  });

  useEffect(() => {
    if (school) {
      setValue('schoolName', school.schoolName || '');
      setValue('province', school.province || '');
      setValue('hotline', school.hotline || '');
      setValue('email', school.email || '');
      setValue('schoolCode', school.schoolCode || '');
    }
  }, [school, setValue]);

  const handleSubmitUpdateSchool = async (data: any) => {
    const payload = {
      ...data,
      SchoolId: schoolId
    };

    const isSuccess = await updateSchool(payload);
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
      <h2 className='text-center p-3'>Cập nhật trường học</h2>
      <form
        onSubmit={handleSubmit(handleSubmitUpdateSchool)}
        className='school-form'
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
            htmlFor='schoolName'
            className='form-label'
          >
            Tên trường học <span className='text-danger'>*</span>
          </label>
          <Controller
            name='schoolName'
            control={control}
            render={({ field }) => (
              <Input
                id='schoolName'
                type='text'
                placeholder='Nhập tên trường học'
                {...field}
                className='form-input'
              />
            )}
          />
          {errors.schoolName && (
            <span className='error-message'>{errors.schoolName.message}</span>
          )}
        </div>

        <div className='form-group my-2'>
          <label
            htmlFor='province'
            className='form-label'
          >
            Tỉnh trường học <span className='text-danger'>*</span>
          </label>
          <Controller
            name='province'
            control={control}
            render={({ field }) => (
              <Input
                id='province'
                type='text'
                placeholder='Nhập tỉnh trường học'
                {...field}
                className='form-input'
              />
            )}
          />
          {errors.province && (
            <span className='error-message'>{errors.province.message}</span>
          )}
        </div>

        <div className='form-group my-2'>
          <label
            htmlFor='hotline'
            className='form-label'
          >
            Số điện thoại <span className='text-danger'>*</span>
          </label>
          <Controller
            name='hotline'
            control={control}
            render={({ field }) => (
              <Input
                id='hotline'
                type='number'
                placeholder='Nhập số điện thoại'
                {...field}
                className='form-input'
              />
            )}
          />
          {errors.hotline && (
            <span className='error-message'>{errors.hotline.message}</span>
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
            htmlFor='schoolCode'
            className='form-label'
          >
            Mã trường học <span className='text-danger'>*</span>
          </label>
          <Controller
            name='schoolCode'
            control={control}
            render={({ field }) => (
              <Input
                id='schoolCode'
                type='text'
                placeholder='Nhập mã trường học'
                {...field}
                className='form-input'
              />
            )}
          />
          {errors.schoolCode && (
            <span className='error-message'>{errors.schoolCode.message}</span>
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
            {isSubmitting ? 'Đang cập nhật..' : 'Cập nhật trường học'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default UpdateSchoolModal;
