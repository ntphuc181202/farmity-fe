import { IModalProps } from '@/types/components/modal';
import { yupResolver } from '@hookform/resolvers/yup';
import { Modal, Input, Button } from 'antd';
import { useForm, Controller } from 'react-hook-form';
import { useCreateSchool } from '@/hooks/school';
import { createSchoolSchema } from '../schoolForm';
import { CreateSchoolRequest } from '@/services/school';

type SchoolDataClone = {
  schoolName: string;
  province: string;
  hotline: string;
  email: string;
  schoolCode: string;
};

const CreateSchoolModal = (props: IModalProps) => {
  const { open, onClose, onReload } = props;
  const createSchool = useCreateSchool();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<SchoolDataClone>({
    resolver: yupResolver(createSchoolSchema)
  });

  const handleSubmitCreateSchool = async (data: SchoolDataClone) => {
    const payload: CreateSchoolRequest = {
      ...data
    };
    const isSuccess = await createSchool(payload);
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
      <h2 className='text-center p-3'>Tạo trường học mới</h2>
      <form
        onSubmit={handleSubmit(handleSubmitCreateSchool)}
        className='school-form'
      >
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
            {isSubmitting ? 'Đang tạo trường học...' : 'Tạo trường học'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default CreateSchoolModal;
