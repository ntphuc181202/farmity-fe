import { Col, Label, Row } from 'reactstrap';
import classNames from 'classnames/bind';
import { RiLockPasswordLine } from 'react-icons/ri';

import styles from './SecurityPage.module.scss';
import FarmityInput from '@/components/FarmityInput';
import FarmityButton from '@/components/FarmityButton';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { changePasswordProfileSchema, updatePasswordSchema } from '@/pages/AccountManagement/_components/accountForm';
import { useGetInfo } from '@/hooks/info/useGetInfo';
import { useUpdatePasswordProfile } from '@/hooks/account';

const cx = classNames.bind(styles);

interface ChangePasswordProfile {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
}

const SecurityPage = () => {
  const { allInfo } = useGetInfo();
  const updatePassword = useUpdatePasswordProfile();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<ChangePasswordProfile>({
    resolver: yupResolver(changePasswordProfileSchema as any)
  });

  console.log(errors);
  const handleSubmitUpdatePassword = async (data: {
    oldPassword: string;
    newPassword: string;
    confirmPassword: string;
  }) => {
    const payload = {
      accountID: allInfo().accountId,
      oldPassword: data.oldPassword,
      newPassword: data.confirmPassword
    };

    await updatePassword(payload);
  };
  return (
    <form onSubmit={handleSubmit(handleSubmitUpdatePassword)}>
      <Row className={cx('d-flex justify-content-center pt-5')}>
        <Col md={6}>
          {/* ------------------------------Old Password-------------------------------  */}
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
              Mật khẩu hiện tại:
            </Label>
            <Controller
              name='oldPassword'
              control={control}
              render={({ field }) => (
                <FarmityInput
                  {...field}
                  name='oldPassword'
                  placeholder='Nhập mật khẩu hiện tại'
                  type='password'
                  style={{ padding: '1.6rem 1.2rem' }}
                />
              )}
            />
            {errors.oldPassword && (
              <span className='error-message'>{errors.oldPassword.message}</span>
            )}
          </div>

          {/* ------------------------------New password-------------------------------  */}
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
              Mật khẩu mới:
            </Label>
            <Controller
              name='newPassword'
              control={control}
              render={({ field }) => (
                <FarmityInput
                  {...field}
                  name='newPassword'
                  placeholder='Nhập mật khẩu mới'
                  type='password'
                  style={{ padding: '1.6rem 1.2rem' }}
                />
              )}
            />
            {errors.newPassword && (
              <span className='error-message'>{errors.newPassword.message}</span>
            )}
          </div>

          {/* ------------------------------Confirm password-------------------------------  */}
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
              Xác nhận mật khẩu:
            </Label>
            <Controller
              name='confirmPassword'
              control={control}
              render={({ field }) => (
                <FarmityInput
                  {...field}
                  name='confirmPassword'
                  placeholder='Xác nhận mật khẩu'
                  type='password'
                  style={{ padding: '1.6rem 1.2rem' }}
                />
              )}
            />
            {errors.confirmPassword && (
              <span className='error-message'>{errors.confirmPassword.message}</span>
            )}
          </div>

          <div className={cx('d-flex justify-content-end mt-2 mb-5')}>
            <FarmityButton
              htmlType='submit'
              leftIcon={
                <RiLockPasswordLine
                  className={cx('me-2')}
                  size={18}
                />
              }
              style={{ width: '15rem', height: '3.8rem' }}
              title='Đổi mật khẩu'
            />
          </div>
        </Col>
      </Row>
    </form>
  );
};

export default SecurityPage;
