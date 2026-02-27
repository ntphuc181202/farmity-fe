import { Col, Label, Row } from 'reactstrap';
import classNames from 'classnames/bind';
import styles from './ProfileInformationPage.module.scss';
import { useForm, Controller } from 'react-hook-form';
import { useEffect, useMemo } from 'react';

import FarmityInput from '@/components/FarmityInput';
import FarmityButton from '@/components/FarmityButton';
import { IoIosSend } from 'react-icons/io';
import { useGetInfo } from '@/hooks/info/useGetInfo';
import { yupResolver } from '@hookform/resolvers/yup';
import { useGetAdmin, useUpdateAdmin } from '@/hooks/account';
import { UpdateAdminData } from '@/services/account';
import { useAuth } from '@/hooks/auth/useAuth';
import { updateAccountSchema } from '@/pages/AccountManagement/_components/accountForm';
import { hasRole } from '@/permission/Permissions';

const cx = classNames.bind(styles);

const ProfileInformationPage = () => {
  const { allInfo } = useGetInfo();
  const updateAdmin = useUpdateAdmin();
  const { useResetAuth } = useAuth();
  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm<UpdateAdminData>({
    resolver: yupResolver(updateAccountSchema as any)
  });

  useEffect(() => {
    const user = allInfo();
    if (user) {
      setValue('fullName', user.fullName || '');
      setValue('email', user.email || '');
      setValue('phone', user.phone || '');
      setValue('address', user.address || '');
    }
  }, [allInfo, setValue]);

  const isSuperAdmin = hasRole('SUPER_ADMIN');

  const handleSubmitUpdateSuperAdmin = async (data: any) => {
    try {
      const user = allInfo();

      if (!user) {
        console.error('Không tìm thấy thông tin tài khoản!');
        return;
      }

      const payload = {
        ...data,
        accountID: user.accountId
      };
      const isSuccess = await updateAdmin(payload, isSuperAdmin);
      if (isSuccess) {
        useResetAuth();
        // setValue('fullName', user.fullName || '');
        // setValue('email', user.email || '');
        // setValue('phone', user.phone || '');
        // setValue('address', user.address || '');
      }
    } catch (error) {
      console.error('Lỗi khi cập nhật:', error);
    }
  };

  console.log('errors:', errors);

  return (
    <form onSubmit={handleSubmit(handleSubmitUpdateSuperAdmin)}>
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
              <span className='error-message'>{errors.fullName?.message}</span>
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
          </div>
          {errors.email && <span className='error-message'>{errors.email?.message}</span>}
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

export default ProfileInformationPage;
