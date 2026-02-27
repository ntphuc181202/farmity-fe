import { IModalProps } from '@/types/components/modal';
import { yupResolver } from '@hookform/resolvers/yup';
import { Modal, Input, Button, DatePicker, Select } from 'antd';
import { useForm, Controller } from 'react-hook-form';
import { transferStudentSchema } from '../../../accountForm';
import { SystemHooks } from '@/hooks/system';
import { useEffect, useState } from 'react';
import dayjs, { Dayjs } from 'dayjs';
import { TeacherOneReq } from '@/services/account';
import {
  useGetTeacher,
  useGetTeachers,
  useTransferStudentHook,
  useUpdateTeacher
} from '@/hooks/account';
import { useGetInfo } from '@/hooks/info/useGetInfo';
import { hasRole } from '@/permission/Permissions';
import {
  AssignHomeRoomProp,
  TransferStudentReq,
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
import { AcademicYears, Grade } from '@/services/academic';

const TransferStudentModal = (
  props: IModalProps & {
    studentID: string;
    academicYearId: string;
  }
) => {
  const { open, onClose, onReload, studentID } = props;
  const { academics, grades } = AcademicHooks();
  const { schoolList, roleTeacherList } = SystemHooks();
  const { getSchoolInfo } = useGetInfo();

  const [filters, setFilters] = useState({
    gradeId: null as string | null,
    academicYearId: null as string | null,
    classId: null as string | null
  });

  const { classes, error, refetch } = useGetClasses(
    getSchoolInfo()?.schoolId,
    filters.academicYearId,
    filters.gradeId,
    1,
    100
  );

  useEffect(() => {
    if (open && filters.academicYearId && filters.gradeId) {
      refetch();
    } else {
      reset();
    }
  }, [studentID]);

  const transfer = useTransferStudentHook();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
    reset
  } = useForm<Omit<TransferStudentReq, 'gradeID'>>({
    // Loại bỏ gradeID
    resolver: yupResolver(transferStudentSchema as any),
    defaultValues: {
      classID: '',
      academicYearID: '',
      studentID: studentID
    }
  });

  console.log(errors);

  const handleSubmitAssignHomeRoom = async (data: TransferStudentReq) => {
    const payload = {
      studentID: studentID || '',
      classID: data.classID || '',
      academicYearID: filters.academicYearId || ''
    };

    const isSuccess = await transfer(payload);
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
      <h2 className='text-center p-3'>Chuyển lớp</h2>
      <form
        onSubmit={handleSubmit(handleSubmitAssignHomeRoom)}
        className='teacher-form'
      >
        <div className='form-group my-2'>
          <label
            htmlFor='gradeID'
            className='form-label'
          >
            Khối <span className='text-danger'>*</span>
          </label>

          <Select
            className='w-100'
            options={
              grades?.map((grade: Grade) => ({
                value: grade.gradeId,
                label: grade.gradeName
              })) || []
            }
            placeholder='Chọn Khối'
            onChange={value => setFilters({ ...filters, gradeId: value })}
            style={{ marginRight: 10 }}
            allowClear
          />
          {/* {errors.gradeID && (
            <span className='error-message'>{errors.gradeID.message}</span>
          )} */}
        </div>

        <div className='form-group my-2'>
          <label
            htmlFor='academicYearID'
            className='form-label'
          >
            Năm học <span className='text-danger'>*</span>
          </label>

          <Select
            className='w-100'
            options={
              academics?.map((academic: AcademicYears) => ({
                value: academic.academicYearID,
                label: academic.academicYearName
              })) || []
            }
            placeholder='Chọn Năm học'
            onChange={value => setFilters({ ...filters, academicYearId: value })}
            style={{}}
            allowClear
          />
        </div>

        <div className='form-group my-2'>
          <label
            htmlFor='classID'
            className='form-label'
          >
            Lớp <span className='text-danger'>*</span>
          </label>
          <Controller
            name='classID'
            control={control}
            render={({ field }) => (
              <Select
                id='classID'
                showSearch
                filterOption={(input, option) =>
                  (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
                }
                placeholder='Chọn lớp muốn chuyển đến'
                className='w-100'
                {...field}
                options={
                  classes?.map(classItem => ({
                    value: classItem.classId,
                    label: classItem.className
                  })) || []
                }
              />
            )}
          />
          {errors.classID && (
            <span className='error-message'>{errors.classID.message}</span>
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
            {isSubmitting ? 'Đang cập nhật...' : 'Chuyển lớp'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default TransferStudentModal;
