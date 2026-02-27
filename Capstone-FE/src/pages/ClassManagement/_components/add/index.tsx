import { IModalProps } from '@/types/components/modal';
import { yupResolver } from '@hookform/resolvers/yup';
import { Modal, Input, Button, DatePicker, Select } from 'antd';
import { useForm, Controller } from 'react-hook-form';
import { TeacherData } from '@/services/account';
import { createClassSchema } from '../../_components/classForm';
import { SystemHooks } from '@/hooks/system';
import { useCreateTeacher } from '@/hooks/account';
import { useGetInfo } from '@/hooks/info/useGetInfo';
import { hasRole } from '@/permission/Permissions';
import { EyeInvisibleOutlined, EyeTwoTone } from '@ant-design/icons';
import { CreateClassProp } from '@/services/class';
import { AcademicHooks } from '@/hooks/academic';
import { useCreateClassHook } from '@/hooks/class';

const CreateClassModel = (props: IModalProps) => {
  const { open, onClose, onReload } = props;

  const { schoolList } = SystemHooks();
  const { academics, grades } = AcademicHooks();

  const createClass = useCreateClassHook();

  const { getSchoolInfo } = useGetInfo();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset
  } = useForm<CreateClassProp>({
    resolver: yupResolver(createClassSchema)
  });

  const handleSubmitCreateClass = async (data: CreateClassProp) => {
    console.log('Form submitted'); // Kiểm tra xem hàm có chạy không
    console.log(data); // Kiểm tra dữ liệu gửi đi
    const isSuccess = await createClass(data);
    if (isSuccess) {
      onReload();
      reset();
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
      <h2 className='text-center p-3'>Tạo lớp mới</h2>
      <form
        onSubmit={handleSubmit(handleSubmitCreateClass)}
        className='class-form'
      >
        <div className='form-group my-2'>
          <label
            htmlFor='username'
            className='form-label'
          >
            Tên lớp <span className='text-danger'>*</span>
          </label>
          <Controller
            name='className'
            control={control}
            render={({ field }) => (
              <Input
                id='username'
                type='text'
                placeholder='Nhập tên lớp'
                {...field}
                className='form-input'
              />
            )}
          />
          {errors.className && (
            <span className='error-message'>{errors.className.message}</span>
          )}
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
            htmlFor='academicYearId'
            className='form-label'
          >
            Năm học <span className='text-danger'>*</span>
          </label>
          <Controller
            name='academicYearId'
            control={control}
            render={({ field }) => (
              <Select
                id='schoolId'
                placeholder='Chọn năm học'
                className='w-100'
                {...field}
                options={
                  academics?.map(academic => ({
                    value: academic.academicYearID,
                    label: academic.academicYearName
                  })) || []
                }
              />
            )}
          />
          {errors.schoolId && (
            <span className='error-message'>{errors.schoolId.message}</span>
          )}
        </div>

        <div className='form-group my-2'>
          <label
            htmlFor='gradeId'
            className='form-label'
          >
            Khối học <span className='text-danger'>*</span>
          </label>
          <Controller
            name='gradeId'
            control={control}
            render={({ field }) => (
              <Select
                id='gradeId'
                placeholder='Chọn năm học'
                className='w-100'
                {...field}
                options={
                  grades?.map(grade => ({
                    value: grade.gradeId,
                    label: grade.gradeName
                  })) || []
                }
              />
            )}
          />
          {errors.schoolId && (
            <span className='error-message'>{errors.schoolId.message}</span>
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
            {isSubmitting ? 'Đang tạo lớp...' : 'Tạo lớp'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default CreateClassModel;
