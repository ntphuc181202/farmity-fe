import { IModalProps } from '@/types/components/modal';
import { yupResolver } from '@hookform/resolvers/yup';
import { Modal, Input, Button, DatePicker, Select } from 'antd';
import { useForm, Controller } from 'react-hook-form';
import { updateClassSchema } from '../../_components/classForm';
import { SystemHooks } from '@/hooks/system';
import { useEffect, useState } from 'react';
import dayjs, { Dayjs } from 'dayjs';
import { TeacherOneReq } from '@/services/account';
import { useGetTeacher, useUpdateTeacher } from '@/hooks/account';
import { useGetInfo } from '@/hooks/info/useGetInfo';
import { hasRole } from '@/permission/Permissions';
import { UpdateClassProp, UpdateClassRequest } from '@/services/class';
import { useGetClassHook, useUpdateClassHook } from '@/hooks/class';
import { AcademicHooks } from '@/hooks/academic';

const UpdateClassModel = (
  props: IModalProps & {
    classId: string;
  }
) => {
  const { open, onClose, onReload, classId } = props;
  const { academics, grades } = AcademicHooks();

  const { schoolList, roleTeacherList } = SystemHooks();

  const { getSchoolInfo } = useGetInfo();

  const { classData, refetch } = useGetClassHook({
    classId: classId
  });

  useEffect(() => {
    if (open) {
      refetch();
    } else {
      reset();
    }
  }, [classId]);

  const updateClass = useUpdateClassHook();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
    reset
  } = useForm<UpdateClassProp>({
    resolver: yupResolver(updateClassSchema as any),
    defaultValues: {
      schoolId: '',
      classId: classId
    }
  });

  useEffect(() => {
    if (classData) {
      setValue('academicYearId', classData.academicYearId || '');
      setValue('gradeId', classData.gradeId || '');
      setValue('schoolId', classData.schoolId || '');
      setValue('className', classData.className || '');
      setValue('classId', classData.classId || '');
    }
  }, [classData, setValue]);

  const handleSubmitUpdateTeacher = async (data: UpdateClassProp) => {
    const payload: UpdateClassRequest = {
      ...data,
      academicYearId: data.academicYearId || '',
      gradeId: data.gradeId || '',
      schoolId: data.schoolId || '',
      classId: data.classId || ''
    };

    console.log(data);

    const isSuccess = await updateClass(payload);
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
      <h2 className='text-center p-3'>Cập nhật lớp</h2>
      <form
        onSubmit={handleSubmit(handleSubmitUpdateTeacher)}
        className='teacher-form'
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
            {isSubmitting ? 'Đang cập nhật...' : 'Cập nhật lớp'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default UpdateClassModel;
