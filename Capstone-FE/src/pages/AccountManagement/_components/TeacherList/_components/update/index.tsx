import { IModalProps } from '@/types/components/modal';
import { yupResolver } from '@hookform/resolvers/yup';
import { Modal, Input, Button, DatePicker, Select } from 'antd';
import { useForm, Controller } from 'react-hook-form';
import { updateTeacherSchema } from '../../../accountForm';
import { SystemHooks } from '@/hooks/system';
import { useEffect, useState } from 'react';
import dayjs, { Dayjs } from 'dayjs';
import { TeacherOneReq } from '@/services/account';
import { useGetTeacher, useUpdateTeacher } from '@/hooks/account';
import { useGetInfo } from '@/hooks/info/useGetInfo';
import { hasRole } from '@/permission/Permissions';
import ConfirmModal from '@/components/ConfirmModal';

type TeacherData = {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  dob: Dayjs | null;
  citizenID: string;
  schoolId: string;
  roles: string[];
};

const UpdateTeacherModal = (
  props: IModalProps & {
    accountId: string;
  }
) => {
  const { open, onClose, onReload, accountId } = props;

  const { schoolList, roleTeacherList } = SystemHooks();
  const [confirmOpen, setConfirmOpen] = useState<boolean>(false);

  const [roleListSelected, setRoleListSelected] = useState<string[]>([]);

  const { getSchoolInfo } = useGetInfo();

  const { teacher, refetch } = useGetTeacher(
    accountId && accountId !== '' ? accountId : ''
  );

  useEffect(() => {
    if (open) {
      refetch();
    } else {
      reset();
    }
  }, [accountId]);

  const updateTeacher = useUpdateTeacher();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
    reset
  } = useForm<TeacherData>({
    resolver: yupResolver(updateTeacherSchema as any),
    defaultValues: {
      schoolId: ''
    }
  });

  useEffect(() => {
    if (teacher) {
      // setValue('username', teacher.username || '');
      setValue('fullName', teacher.fullName || '');
      setValue('email', teacher.email || '');
      setValue('phone', teacher.phone || '');
      setValue('address', teacher.address || '');
      setValue('citizenID', teacher.citizenID || '');
      setValue('schoolId', teacher.schoolId || '');
      setValue(
        'dob',
        teacher.dob && dayjs(teacher.dob).isValid() ? dayjs(teacher.dob) : null
      );

      setRoleListSelected(teacher.roles ? teacher.roles.map(role => role.id) : []);

      // const schoolSelect = schoolList?.find(school => {
      //   return school.id === teacher.schoolId;
      // });
      // setValue('schoolId', teacher.schoolId ?? '');
      setDobValue(teacher.dob ? dayjs(teacher.dob) : null);
      setValue('roles', teacher.roles ? teacher.roles.map(role => role.id) : []);
    }
  }, [teacher, setValue]);

  const [dobValue, setDobValue] = useState<Dayjs | null>(null);

  const handleSubmitUpdateTeacher = async (data: TeacherData) => {
    setConfirmOpen(false);
    const payload: TeacherOneReq = {
      ...data,
      dob: data.dob ? dayjs(data.dob).format('YYYY-MM-DD') : '',
      accountID: accountId,
      citizenID: data.citizenID || '',
      schoolId: data.schoolId || '',
      phone: data.phone || '',
      email: data.email || '',
      address: data.address || '',
      roles: roleListSelected
    };

    const isSuccess = await updateTeacher(payload);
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
      <h2 className='text-center p-3'>Cập nhật giáo viên</h2>
      <form
        onSubmit={handleSubmit(() => setConfirmOpen(true))}
        className='teacher-form'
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
                {...field}
                id='dob'
                placeholder='Chọn ngày sinh'
                format='YYYY-MM-DD'
                onChange={date => {
                  field.onChange(
                    date && dayjs(date).isValid() ? date.format('YYYY-MM-DD') : null
                  );
                  console.log(
                    date + ' ' + dayjs(date).isValid() + ' ' + date.format('YYYY-MM-DD')
                  );
                  setDobValue(date);
                }}
                value={dobValue}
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
                {...field}
                id='roles'
                placeholder='Chọn vai trò'
                className='w-100'
                mode='multiple'
                options={
                  roleTeacherList?.map((role: any) => ({
                    value: role.id,
                    label: role.roleName
                  })) || []
                }
                onChange={value => {
                  field.onChange(value);
                  setRoleListSelected(value);
                }}
                value={roleListSelected}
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
            {isSubmitting ? 'Đang cập nhật...' : 'Cập nhật tài khoản'}
          </Button>
        </div>
      </form>
      <ConfirmModal
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleSubmit(handleSubmitUpdateTeacher)}
        title='Xác nhận cập nhật'
        message='Bạn có chắc chắn muốn cập nhật thông tin này không?'
        type='warning'
      />
    </Modal>
  );
};

export default UpdateTeacherModal;
