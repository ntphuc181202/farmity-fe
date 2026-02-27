import { Col, Label, Row } from 'reactstrap';
import classNames from 'classnames/bind';
import styles from './ProfileInformationPage.module.scss';
import { useForm, Controller } from 'react-hook-form';
import { useEffect } from 'react';

import FarmityInput from '@/components/FarmityInput';
import FarmityButton from '@/components/FarmityButton';
import { IoIosSend } from 'react-icons/io';
import { useGetInfo } from '@/hooks/info/useGetInfo';
import { yupResolver } from '@hookform/resolvers/yup';
import { useGetTeacher, useUpdateTeacher } from '@/hooks/account';
import { TeacherOneReq } from '@/services/account';
import { useAuth } from '@/hooks/auth/useAuth';
import { updateTeacherAccountSchema } from '@/pages/AccountManagement/_components/accountForm';
import RoleList from '@/pages/OverviewSystemManagement/_components/RoleList';

const cx = classNames.bind(styles);

const TeacherProfileManagement = () => {
  const { allInfo } = useGetInfo();
  const { teacher } = useGetTeacher(allInfo()?.accountId ?? '');
  const updateTeacher = useUpdateTeacher();
  const { useResetAuth } = useAuth();
  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm<TeacherOneReq>({
    resolver: yupResolver(updateTeacherAccountSchema as any)
  });

  useEffect(() => {
    if (teacher) {
      setValue('fullName', teacher.fullName ?? '');
      setValue('citizenID', teacher.citizenID ?? '');
      setValue('address', teacher.address ?? '');
      setValue('dob', teacher.dob ?? '');
      setValue('email', teacher.email ?? '');
      setValue('phone', teacher.phone ?? '');
    }
  }, [teacher, setValue]);

  const handleSubmitUpdateTeacher = async (data: any) => {
    try {
      const user = allInfo();
      if (!user) {
        console.error('Không tìm thấy thông tin tài khoản!');
        return;
      }

      const payload = {
        ...data,
        accountID: user.accountId,
      };
      const isSuccess = await updateTeacher(payload);
      if (isSuccess) {
        useResetAuth();
        // setValue('fullName', teacher?.fullName ?? '');
        // setValue('citizenID', teacher?.citizenID ?? '');
        // setValue('address', teacher?.address ?? '');
        // setValue('dob', teacher?.dob ?? '');
        // setValue('email', teacher?.email ?? '');
        // setValue('phone', teacher?.phone ?? '');
      }
    } catch (error) {
      console.error('Lỗi khi cập nhật:', error);
    }
  };
  console.log(errors);
  return (
    <form onSubmit={handleSubmit(handleSubmitUpdateTeacher)}>
      <Row>
        <Col
          md={6}
          className={cx('px-5 pt-5')}
        >
          {/* ------------------------------Name-------------------------------  */}
          <div style={{ marginBottom: '3rem' }}>
            <Label
              style={{
                fontWeight: '600',
                fontSize: '1.8rem',
                textAlign: 'left',
                color: 'rgb(18 88 157)',
                width: '100%'
              }}
              className={cx('mb-2')}
            >
              Họ và Tên:
            </Label>

            <Controller
              name='fullName'
              control={control}
              render={({ field }) => (
                <FarmityInput
                  {...field}
                  name='fullName'
                  placeholder='Họ và Tên'
                  style={{ padding: '1.6rem 1.2rem' }}
                />
              )}
            />
            {errors.fullName && (
            <span className='error-message'>{errors.fullName.message}</span>
          )}
          </div>
          

          {/* ------------------------------CCCD-------------------------------  */}
          <div style={{ marginBottom: '3rem' }}>
            <Label
              style={{
                fontWeight: '600',
                fontSize: '1.8rem',
                textAlign: 'left',
                color: 'rgb(18 88 157)',
                width: '100%'
              }}
              className={cx('mb-2')}
            >
              Căn cước công dân:
            </Label>
            <Controller
              name='citizenID'
              control={control}
              render={({ field }) => (
                <FarmityInput
                  {...field}
                  name='citizenID'
                  placeholder='CCCD'
                  style={{ padding: '1.6rem 1.2rem' }}
                  maxLength={12}
                />
              )}
            />
            {errors.citizenID && (
            <span className='error-message'>{errors.citizenID?.message}</span>
          )}
          </div>

          {/* ------------------------------Address-------------------------------  */}
          <div style={{ marginBottom: '3rem' }}>
            <Label
              style={{
                fontWeight: '600',
                fontSize: '1.8rem',
                textAlign: 'left',
                color: 'rgb(18 88 157)',
                width: '100%'
              }}
              className={cx('mb-2')}
            >
              Địa chỉ:
            </Label>
            <Controller
              name='address'
              control={control}
              render={({ field }) => (
                <FarmityInput
                  {...field}
                  name='address'
                  placeholder='Địa chỉ'
                  style={{ padding: '1.6rem 1.2rem' }}
                />
              )}
            />
          </div>
          {errors.address && (
            <span className='error-message'>{errors.address?.message}</span>
          )}
        </Col>

        <Col
          md={6}
          className={cx('px-5 pt-5')}
        >
          {/* ------------------------------Dob-------------------------------  */}
          <div style={{ marginBottom: '3rem' }}>
            <Label
              style={{
                fontWeight: '600',
                fontSize: '1.8rem',
                textAlign: 'left',
                color: 'rgb(18 88 157)',
                width: '100%'
              }}
              className={cx('mb-2')}
            >
              Ngày sinh:
            </Label>
            <Controller
              name='dob'
              control={control}
              render={({ field }) => (
                <FarmityInput
                  {...field}
                  type='date'
                  name='dob'
                  placeholder='Ngày sinh'
                  style={{ padding: '1.6rem 1.2rem' }}
                  max={new Date().toISOString().split('T')[0]}
                />
              )}
            />
            {errors.dob && (
            <span className='error-message'>{errors.dob?.message}</span>
          )}
          </div>

          {/* ------------------------------Phone number-------------------------------  */}
          <div style={{ marginBottom: '3rem' }}>
            <Label
              style={{
                fontWeight: '600',
                fontSize: '1.8rem',
                textAlign: 'left',
                color: 'rgb(18 88 157)',
                width: '100%'
              }}
              className={cx('mb-2')}
            >
              Số điện thoại:
            </Label>
            <Controller
              name='phone'
              control={control}
              render={({ field }) => (
                <FarmityInput
                  {...field}
                  name='phone'
                  placeholder='Số điện thoại'
                  style={{ padding: '1.6rem 1.2rem' }}
                  maxLength={10}
                />
              )}
            />
            {errors.phone && (
            <span className='error-message'>{errors.phone?.message}</span>
          )}
          </div>

          {/* ------------------------------Mail-------------------------------  */}
          <div style={{ marginBottom: '3rem' }}>
            <Label
              style={{
                fontWeight: '600',
                fontSize: '1.8rem',
                textAlign: 'left',
                color: 'rgb(18 88 157)',
                width: '100%'
              }}
              className={cx('mb-2')}
            >
              Email:
            </Label>
            <Controller
              name='email'
              control={control}
              render={({ field }) => (
                <FarmityInput
                  {...field}
                  name='email'
                  placeholder='Email'
                  style={{ padding: '1.6rem 1.2rem' }}
                />
              )}
            />
            {errors.email && (
            <span className='error-message'>{errors.email?.message}</span>
          )}
          </div>
        </Col>

        <div
          className={cx(
            'd-flex justify-content-center mt-2 mb-5 pe-5 justify-content-lg-end'
          )}
        >
          <FarmityButton
            leftIcon={
              <IoIosSend
                className={cx('me-2')}
                size={20}
              />
            }
            type='submit'
            style={{ width: '15rem', height: '3.8rem' }}
            title='Cập nhật'
          />
        </div>
      </Row>
    </form>
  );
};

export default TeacherProfileManagement;
