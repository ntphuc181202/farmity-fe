import classNames from 'classnames/bind';
import { FaUser } from 'react-icons/fa6';
import { IoMdClose } from 'react-icons/io';
import { RiLockPasswordFill } from 'react-icons/ri';
import { Label, Modal, ModalBody } from 'reactstrap';
import OtpInput from 'react-otp-input';

import styles from './SignIn.module.scss';
import FarmityInput from '@/components/FarmityInput';
import LoginLogo from '@/assets/images/Layout/Navbar/logo-login.png';
import { Link } from 'react-router-dom';
import FarmityButton from '@/components/FarmityButton';
import { useAuth } from '@/hooks/auth/useAuth';
import { SubmitHandler, useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import {
  changePasswordSchema,
  sendEmailRecoverySchema,
  signInSchema,
  validateVerifyCodeSchema
} from '@/utils/validationForm';
import { useEffect, useState } from 'react';

const cx = classNames.bind(styles);

type SignInModalProps = {
  isCloseLogin: boolean;
  setIsCloseLogin: any;
};

type AccountForm = {
  username: string;
  password: string;
};

type SendEmailRecovery = {
  usernameOrEmail: string;
};

type VerifyCode = {
  otp: string;
};

type ChangePassword = {
  password: string;
  confirmPassword: string;
};

const SignInModal = ({ isCloseLogin, setIsCloseLogin }: SignInModalProps) => {
  const {
    useLogin,
    useLogout,
    useSendRecoverPassword,
    useValidateCode,
    useChangePassword,
    isLoading,
    error
  } = useAuth();

  const { useSendRecoverPassword: resendEmail, isLoading: loadingResendEmail } =
    useAuth();

  const [usernameOrEmail, setUsernameOrEmail] = useState<string>('');
  const [hiddleEmail, setHiddleEmail] = useState<string>('');
  const [timeOut, setTimeOut] = useState<number>(0);

  const [otp, setOtp] = useState<string>('');

  const [accountID, setAccountID] = useState<string>('');

  useEffect(() => {
    if (!isCloseLogin) {
      setIsForgotPassword(0);
    }
  }, [isCloseLogin]);

  const [isForgotPassword, setIsForgotPassword] = useState<number>(0);

  const loginForm = useForm<AccountForm>({
    resolver: yupResolver(signInSchema)
  });

  const handleLogin: SubmitHandler<AccountForm> = async values => {
    try {
      await useLogin(values);
    } catch (err) {
      console.error('Login failed:', err);
    }
  };

  const handleSendEmailRecoveryForm = useForm<SendEmailRecovery>({
    resolver: yupResolver(sendEmailRecoverySchema)
  });

  const handleSendEmailRecovery: SubmitHandler<SendEmailRecovery> = async values => {
    const res = await useSendRecoverPassword({
      usernameOrEmail: values.usernameOrEmail
    });

    if (res) {
      setHiddleEmail(res.hidenEmail);
      setIsForgotPassword(2);
      setUsernameOrEmail(values.usernameOrEmail);
    }
    handleSendEmailRecoveryForm.reset();
  };

  const handleResendEmail = async () => {
    const res = await resendEmail({
      usernameOrEmail
    });

    if (res) {
      setTimeOut(60);
    }
  };

  useEffect(() => {
    if (timeOut > 0) {
      const timerId = setInterval(() => {
        setTimeOut(prevTime => prevTime - 1);
      }, 1000);

      return () => clearInterval(timerId);
    }

    return;
  }, [timeOut]);

  const handleVerifyCodeForm = useForm<VerifyCode>({
    resolver: yupResolver(validateVerifyCodeSchema)
  });

  const handleVerifyCodeSubmit: SubmitHandler<VerifyCode> = async values => {
    const res = await useValidateCode({
      usernameOrEmail,
      otp: values.otp
    });

    if (res) {
      setAccountID(res.accountId);
      setIsForgotPassword(3);
    }
    setOtp('');
    handleVerifyCodeForm.reset();
  };

  const handleChangePasswordForm = useForm<ChangePassword>({
    resolver: yupResolver(changePasswordSchema)
  });

  const handleChangePasswordSubmit: SubmitHandler<ChangePassword> = async values => {
    const res = await useChangePassword({
      accountID: accountID,
      password: values.password
    });

    if (res) {
      setIsForgotPassword(4);
    }
  };

  return (
    <>
      <Modal
        isOpen={isCloseLogin}
        className={cx('login-wrapper')}
      >
        <ModalBody>
          <div className={cx('login-content')}>
            <div className={cx('login-header-wrapper')}>
              <img
                src={LoginLogo}
                alt='logo-login'
                className={cx('login-logo', 'img-fluid')}
              />
              <h2 className={cx('login-title', 'font-Nunito')}>
                {isForgotPassword === 0 && 'Đăng nhập vào FARMITY'}
                {isForgotPassword === 1 && 'Quên mật khẩu'}
                {isForgotPassword === 2 && `Xác nhận mã OTP qua email ${hiddleEmail}`}
                {isForgotPassword === 3 && 'Đổi mật khẩu'}
                {isForgotPassword === 4 && 'Đổi mật khẩu thành công'}
              </h2>
              <div
                className={cx('login-icon-close')}
                onClick={() => {
                  setIsCloseLogin(false);
                }}
              >
                <IoMdClose
                  size={38}
                  color='#ccc'
                />
              </div>
            </div>

            {isForgotPassword === 0 && (
              <form onSubmit={loginForm.handleSubmit(handleLogin)}>
                <div className={cx('form-wrapper')}>
                  <div className={cx('field-wrapper')}>
                    <div>
                      <Label
                        htmlFor='username'
                        className={cx('login-label')}
                      >
                        <FaUser className={cx('field-icon')} /> Tên đăng nhập *
                      </Label>
                    </div>
                    <FarmityInput
                      id='username'
                      control={loginForm.control}
                      className={cx('field-input')}
                      name={'username'}
                      placeholder='Nhập tên đăng nhập'
                    />
                    {loginForm.formState.errors.username && (
                      <p className={cx('error-message', 'text-start', 'text-danger')}>
                        {loginForm.formState.errors.username.message}
                      </p>
                    )}
                  </div>

                  <div className={cx('field-wrapper')}>
                    <div>
                      <Label
                        htmlFor='password'
                        className={cx('login-label')}
                      >
                        <RiLockPasswordFill className={cx('field-icon')} /> Mật khẩu *
                      </Label>
                    </div>
                    <FarmityInput
                      id='password'
                      control={loginForm.control}
                      className={cx('field-input')}
                      name={'password'}
                      placeholder='Nhập mật khẩu'
                      type='password'
                    />
                    {loginForm.formState.errors.password && (
                      <p className={cx('error-message', 'text-start', 'text-danger')}>
                        {loginForm.formState.errors.password.message}
                      </p>
                    )}
                  </div>

                  <div className={cx('login-forget-password')}>
                    <Link
                      to={''}
                      onClick={() => setIsForgotPassword(1)}
                    >
                      Quên mật khẩu?
                    </Link>
                  </div>

                  <div className={cx('button-login-wrapper')}>
                    <FarmityButton
                      type='submit'
                      title={isLoading ? 'Đang đăng nhập...' : 'Đăng nhập'}
                      disabled={isLoading}
                      className={cx('button-login')}
                      size='lg'
                    />
                  </div>
                </div>
              </form>
            )}

            {isForgotPassword === 1 && (
              <form
                onSubmit={handleSendEmailRecoveryForm.handleSubmit(
                  handleSendEmailRecovery
                )}
              >
                <div className={cx('form-wrapper')}>
                  <div className={cx('field-wrapper')}>
                    <div>
                      <Label
                        htmlFor='username'
                        className={cx('login-label')}
                      >
                        <FaUser className={cx('field-icon')} /> Tên đăng nhập hoặc email*
                      </Label>
                    </div>
                    <FarmityInput
                      id='usernameOrEmail'
                      control={handleSendEmailRecoveryForm.control}
                      className={cx('field-input')}
                      name={'usernameOrEmail'}
                      placeholder='Nhập tên đăng nhập hoặc email'
                    />
                    {handleSendEmailRecoveryForm.formState.errors.usernameOrEmail && (
                      <p className={cx('error-message', 'text-start', 'text-danger')}>
                        {
                          handleSendEmailRecoveryForm.formState.errors.usernameOrEmail
                            .message
                        }
                      </p>
                    )}
                  </div>

                  <div className={cx('login-forget-password')}>
                    <Link
                      to={''}
                      onClick={() => setIsForgotPassword(0)}
                    >
                      Trở lại đăng nhập
                    </Link>
                  </div>

                  <div className={cx('button-login-wrapper')}>
                    <FarmityButton
                      type='submit'
                      title={isLoading ? 'Đang gửi...' : 'Gửi mã OTP'}
                      disabled={isLoading}
                      className={cx('button-login')}
                      size='lg'
                    />
                  </div>
                </div>
              </form>
            )}

            {isForgotPassword === 2 && (
              <form onSubmit={handleVerifyCodeForm.handleSubmit(handleVerifyCodeSubmit)}>
                <div className={cx('form-wrapper')}>
                  <div className={cx('field-wrapper')}>
                    <Label
                      htmlFor='otp'
                      className={cx('login-label')}
                    >
                      <FaUser className={cx('field-icon')} /> Mã OTP*
                    </Label>
                    <OtpInput
                      value={otp}
                      onChange={value => {
                        setOtp(value);
                        handleVerifyCodeForm.setValue('otp', value);
                      }}
                      numInputs={6}
                      inputType='text'
                      renderSeparator={' '}
                      renderInput={props => <input {...props} />}
                      containerStyle={cx('input-otp')}
                    />
                    {handleVerifyCodeForm.formState.errors.otp && (
                      <p className={cx('error-message', 'text-danger')}>
                        {handleVerifyCodeForm.formState.errors.otp.message}
                      </p>
                    )}
                  </div>

                  <div className={cx('login-forget-password')}>
                    <Link
                      to={''}
                      onClick={() => setIsForgotPassword(0)}
                    >
                      Trở lại đăng nhập
                    </Link>
                  </div>

                  <div
                    className={cx('button-login-wrapper d-flex justify-content-evenly')}
                  >
                    <FarmityButton
                      title={
                        loadingResendEmail ? 'Đang gửi lại...' : `Gửi lại (${timeOut})`
                      }
                      className={cx('button-login')}
                      disabled={timeOut > 0}
                      size='lg'
                      onClick={() => handleResendEmail()}
                      type='button'
                    />

                    <FarmityButton
                      type='submit'
                      title={isLoading ? 'Đang xác thực...' : 'Xác thực'}
                      disabled={isLoading}
                      className={cx('button-login')}
                      size='lg'
                    />
                  </div>
                </div>
              </form>
            )}
          </div>

          {isForgotPassword === 3 && (
            <form
              onSubmit={handleChangePasswordForm.handleSubmit(handleChangePasswordSubmit)}
            >
              <div className={cx('form-wrapper')}>
                <div className={cx('field-wrapper')}>
                  <div>
                    <Label
                      htmlFor='password'
                      className={cx('login-label')}
                    >
                      <RiLockPasswordFill className={cx('field-icon')} /> Mật khẩu *
                    </Label>
                  </div>
                  <FarmityInput
                    id='password'
                    control={handleChangePasswordForm.control}
                    className={cx('field-input')}
                    name={'password'}
                    placeholder='Nhập mật khẩu'
                    type='password'
                    onChange={e => {
                      handleChangePasswordForm.setValue('password', e.target.value);
                      handleChangePasswordForm.trigger('password');
                    }}
                  />
                  {handleChangePasswordForm.formState.errors.password && (
                    <p className={cx('error-message', 'text-start', 'text-danger')}>
                      {handleChangePasswordForm.formState.errors.password.message}
                    </p>
                  )}
                </div>

                <div className={cx('field-wrapper')}>
                  <div>
                    <Label
                      htmlFor='password'
                      className={cx('login-label')}
                    >
                      <RiLockPasswordFill className={cx('field-icon')} />
                      Xác nhận mật khẩu *
                    </Label>
                  </div>
                  <FarmityInput
                    id='confirmPassword'
                    control={handleChangePasswordForm.control}
                    className={cx('field-input')}
                    name={'confirmPassword'}
                    placeholder='Nhập xác nhận mật khẩu'
                    type='password'
                    onChange={e => {
                      handleChangePasswordForm.setValue(
                        'confirmPassword',
                        e.target.value
                      );
                      handleChangePasswordForm.trigger('confirmPassword');
                    }}
                  />
                  {handleChangePasswordForm.formState.errors.confirmPassword && (
                    <p className={cx('error-message', 'text-start', 'text-danger')}>
                      {handleChangePasswordForm.formState.errors.confirmPassword.message}
                    </p>
                  )}
                </div>

                <div className={cx('login-forget-password')}>
                  <Link
                    to={''}
                    onClick={() => setIsForgotPassword(0)}
                  >
                    Trở lại đăng nhập
                  </Link>
                </div>

                <div className={cx('button-login-wrapper')}>
                  <FarmityButton
                    type='submit'
                    title={isLoading ? 'Đang đổi mật khẩu...' : 'Đổi mật khẩu'}
                    disabled={isLoading}
                    className={cx('button-login')}
                    size='lg'
                  />
                </div>
              </div>
            </form>
          )}

          {isForgotPassword === 4 && (
            <>
              <FarmityButton
                type='submit'
                title='Trở lại đăng nhập'
                className={cx('button-login mt-3')}
                size='lg'
                onClick={() => setIsForgotPassword(0)}
              />
            </>
          )}
        </ModalBody>
      </Modal>
    </>
  );
};

export default SignInModal;
