import { IModalProps } from '@/types/components/modal';
import { yupResolver } from '@hookform/resolvers/yup';
import { Modal, Input, Button, DatePicker, Select } from 'antd';
import { useForm, Controller } from 'react-hook-form';
import { assignHomeRoomSchema } from '../../_components/classForm';
import { SystemHooks } from '@/hooks/system';
import { useEffect, useState } from 'react';
import dayjs, { Dayjs } from 'dayjs';
import { TeacherOneReq } from '@/services/account';
import { useGetTeacher, useGetTeachers, useUpdateTeacher } from '@/hooks/account';
import { useGetInfo } from '@/hooks/info/useGetInfo';
import { hasRole } from '@/permission/Permissions';
import {
  AssignHomeRoomProp,
  UpdateClassProp,
  UpdateClassRequest
} from '@/services/class';
import {
  useAssignHomeRoomHook,
  useGetClasses,
  useGetClassHook,
  useUnAssignHomeRoomHook,
  useUpdateClassHook
} from '@/hooks/class';
import { AcademicHooks } from '@/hooks/academic';

const AssignHomeRoomModal = (
  props: IModalProps & {
    classId: string;
    academicYearId: string;
  }
) => {
  const { open, onClose, onReload, classId, academicYearId } = props;
  const { academics, grades } = AcademicHooks();

  const { schoolList, roleTeacherList } = SystemHooks();

  const { getSchoolInfo } = useGetInfo();

  const { teachers, refetch } = useGetTeachers(
    getSchoolInfo()?.schoolId && getSchoolInfo()?.schoolId
      ? getSchoolInfo()?.schoolId
      : null,
    null,
    null
  );

  useEffect(() => {
    if (open) {
      refetch();
    } else {
      reset();
    }
  }, [classId]);

  const assign = useAssignHomeRoomHook();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
    reset
  } = useForm<AssignHomeRoomProp>({
    resolver: yupResolver(assignHomeRoomSchema as any),
    defaultValues: {
      classId: classId,
      academicYearId: academicYearId,
      teacherId: ''
    }
  });

  const handleSubmitAssignHomeRoom = async (data: AssignHomeRoomProp) => {
    const payload: AssignHomeRoomProp = {
      ...data,
      academicYearId: academicYearId || '',
      classId: classId || '',
      teacherId: data.teacherId || ''
    };

    const isSuccess = await assign(payload);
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
      <h2 className='text-center p-3'>Bổ nhiệm</h2>
      <form
        onSubmit={handleSubmit(handleSubmitAssignHomeRoom)}
        className='teacher-form'
      >
        <div className='form-group my-2'>
          <label
            htmlFor='teacherId'
            className='form-label'
          >
            Giáo viên <span className='text-danger'>*</span>
          </label>
          <Controller
            name='teacherId'
            control={control}
            render={({ field }) => (
              <Select
                id='teacherId'
                showSearch
                filterOption={(input, option) =>
                  (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
                }
                placeholder='Chọn giáo viên'
                className='w-100'
                {...field}
                options={
                  teachers?.pageData.map(teacher => ({
                    value: teacher.accountId,
                    label: teacher.fullName + ' - ' + teacher.teacherCode
                  })) || []
                }
              />
            )}
          />
          {errors.classId && (
            <span className='error-message'>{errors.classId.message}</span>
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
            {isSubmitting ? 'Đang cập nhật...' : 'Bổ nhiệm'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default AssignHomeRoomModal;
