import { IModalProps } from '@/types/components/modal';
import { yupResolver } from '@hookform/resolvers/yup';
import { Modal, Input, Button, DatePicker, Select } from 'antd';
import { useForm, Controller } from 'react-hook-form';
import { updateStudentSchema, updateTeacherSchema } from '../../../accountForm';
import { SystemHooks } from '@/hooks/system';
import { useEffect, useState } from 'react';
import dayjs, { Dayjs } from 'dayjs';
import { StudentOneReq, TeacherOneReq } from '@/services/account';
import { useGetStudent, useUpdateStudent, useUpdateTeacher } from '@/hooks/account';
import { hasRole } from '@/permission/Permissions';
import { useGetInfo } from '@/hooks/info/useGetInfo';
import ConfirmModal from '@/components/ConfirmModal';

type StudentData = {
  fullName: string;
  phone?: string;
  email: string;
  address?: string;
  publicStudentID: string;
  dob?: string | Dayjs;
  citizenID?: string;
  parentPhone?: string;
  hometown?: string;
  presidentPlace?: string;
  unionJoinDate?: string | Dayjs;
  schoolId: string;
  roles: string[];
};

const UpdateStudentModal = (
  props: IModalProps & {
    accountId: string;
  }
) => {
  const { open, onClose, onReload, accountId } = props;
  const [confirmOpen, setConfirmOpen] = useState<boolean>(false);
  const { schoolList, roleStudentList } = SystemHooks();

  const { student, refetch } = useGetStudent(
    accountId && accountId !== '' ? accountId : ''
  );

  const { getSchoolInfo } = useGetInfo();

  useEffect(() => {
    if (open) {
      refetch();
    }
  }, [accountId]);

  const updateStudent = useUpdateStudent();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue
  } = useForm<StudentData>({
    resolver: yupResolver(updateStudentSchema as any),
    defaultValues: {
      schoolId: ''
    }
  });

  useEffect(() => {
    if (student) {
      // setValue('username', teacher.username || '');
      setValue('fullName', student.fullName || '');
      if (student.phone) setValue('phone', student.phone);
      setValue('email', student.email || '');
      setValue('address', student.address || '');
      setValue('publicStudentID', student.publicStudentID || '');
      setValue('parentPhone', student.parentPhone || '');
      setValue('hometown', student.hometown || '');
      setValue('presidentPlace', student.presidentPlace || '');
      setValue(
        'unionJoinDate',
        student.unionJoinDate ? dayjs(student.unionJoinDate) : undefined
      );
      if (student.citizenID) setValue('citizenID', student.citizenID);
      setValue('dob', student.dob ? dayjs(student.dob) : undefined);
      setValue('schoolId', student.schoolId || '');

      // const schoolSelect = schoolList?.find(school => {
      //   return school.id === teacher.schoolId;
      // });
      // setValue('schoolId', teacher.schoolId ?? '');
      setValue('roles', student.roles ? student.roles.map(role => role.id) : []);
    }
  }, [student, setValue]);

  const handleSubmitUpdateStudent = async (data: StudentData) => {
    setConfirmOpen(false);
    const payload: StudentOneReq = {
      ...data,
      dob: dayjs(data.dob).format('YYYY-MM-DD'),
      unionJoinDate: dayjs(data.unionJoinDate).format('YYYY-MM-DD'),
      accountID: accountId,
      citizenID: data.citizenID || '',
      schoolId: data.schoolId || '',
      phone: data.phone || ''
    };

    const isSuccess = await updateStudent(payload);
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
      <h2 className='text-center p-3'>Cập nhật học sinh</h2>
      <form
        onSubmit={handleSubmit(() => setConfirmOpen(true))}
        className='student-form'
      >
        <div className='form-group'>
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

        <div className='form-group'>
          <label
            htmlFor='email'
            className='form-label'
          >
            Email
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

        <div className='form-group'>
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
          {errors.phone && <span className='error-message'>{errors.phone.message}</span>}
        </div>

        <div className='form-group'>
          <label
            htmlFor='publicStudentID'
            className='form-label'
          >
            Mã học sinh <span className='text-danger'>*</span>
          </label>
          <Controller
            name='publicStudentID'
            control={control}
            render={({ field }) => (
              <Input
                id='phone'
                type='text'
                placeholder='Nhập mã học sinh'
                {...field}
                className='form-input'
              />
            )}
          />
          {errors.publicStudentID && (
            <span className='error-message'>{errors.publicStudentID.message}</span>
          )}
        </div>

        <div className='form-group'>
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

        <div className='form-group'>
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

        <div className='form-group'>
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
                format='YYYY-MM-DD'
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

        <div className='form-group'>
          <label
            htmlFor='roles'
            className='form-label'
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
                maxCount={1}
                {...field}
                options={
                  roleStudentList?.map(role => ({
                    value: role.id,
                    label: role.roleName
                  })) || []
                }
              />
            )}
          />
          {errors.roles && <span className='error-message'>{errors.roles.message}</span>}
        </div>

        <div className='form-group'>
          <label
            htmlFor='parentPhone'
            className='form-label'
          >
            Số điện thoại phụ huynh
          </label>
          <Controller
            name='parentPhone'
            control={control}
            render={({ field }) => (
              <Input
                id='parentPhone'
                type='text'
                placeholder='Nhập số điện thoại phụ huynh'
                {...field}
                className='form-input'
              />
            )}
          />
          {errors.parentPhone && (
            <span className='error-message'>{errors.parentPhone.message}</span>
          )}
        </div>

        <div className='form-group'>
          <label
            htmlFor='hometown'
            className='form-label'
          >
            Quê quán
          </label>
          <Controller
            name='hometown'
            control={control}
            render={({ field }) => (
              <Input
                id='hometown'
                type='text'
                placeholder='Nhập quê quán'
                {...field}
                className='form-input'
              />
            )}
          />
          {errors.hometown && (
            <span className='error-message'>{errors.hometown.message}</span>
          )}
        </div>

        <div className='form-group'>
          <label
            htmlFor='presidentPlace'
            className='form-label'
          >
            Nơi sinh
          </label>
          <Controller
            name='presidentPlace'
            control={control}
            render={({ field }) => (
              <Input
                id='presidentPlace'
                type='text'
                placeholder='Nhập nơi sinh'
                {...field}
                className='form-input'
              />
            )}
          />
          {errors.presidentPlace && (
            <span className='error-message'>{errors.presidentPlace.message}</span>
          )}
        </div>

        <div className='form-group'>
          <label
            htmlFor='unionJoinDate'
            className='form-label'
          >
            Ngày gia nhập đoàn
          </label>
          <Controller
            name='unionJoinDate'
            control={control}
            render={({ field }) => (
              <DatePicker
                id='unionJoinDate'
                placeholder='Chọn ngày gia nhập đoàn'
                format='YYYY-MM-DD'
                {...field}
                className='form-control'
              />
            )}
          />
          {errors.unionJoinDate && (
            <span className='error-message'>{errors.unionJoinDate.message}</span>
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
            {isSubmitting ? 'Đang cập nhật tài khoản...' : 'Cập nhật tài khoản'}
          </Button>
        </div>
      </form>
      <ConfirmModal
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleSubmit(handleSubmitUpdateStudent)}
        title='Xác nhận cập nhật'
        message='Bạn có chắc chắn muốn cập nhật thông tin này không?'
        type='warning'
      />
    </Modal>
  );
};

export default UpdateStudentModal;
