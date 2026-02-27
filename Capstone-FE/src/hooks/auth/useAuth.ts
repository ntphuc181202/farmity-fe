import {
  authApi,
  useChangePasswordMutation,
  useGetUserMutation,
  useSendRecoverPasswordMutation,
  useValidateCodeMutation
} from '@/services/auth';
import { SignInProps } from '@/types/auth/type';
import { useState } from 'react';
import { logout, setCredentials } from '@/libs/features/auth/authSlice';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { getCookie, removeCookie, setCookie } from '@/private/cookies';
import { configRoutes } from '@/constants/routes';
import { useToast } from '@/components/Toast';
import { getBaseRedirection } from '@/constants/SiderController';
import { useGetInfo } from '../info/useGetInfo';

type Permissions = string[];

const cookieOptions = {
  secure: true,
  sameSite: 'Strict' as 'strict' | 'Strict',
  httpOnly: false
};

interface Role {
  id: string;
  roleName: string;
  roleCode: string;
  accessLevel: number;
}

export const useAuth = () => {
  const dispatch = useDispatch();
  const [loginMutation] = authApi.endpoints.login.useMutation();
  const [getUserMutation] = useGetUserMutation();

  const [getSendRecoverPassword] = useSendRecoverPasswordMutation();
  const [getValidateCode] = useValidateCodeMutation();
  const [getChangePassword] = useChangePasswordMutation();

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { showSuccess, showError, showInfo, showWarning } = useToast();

  const navigate = useNavigate();
  const { maxAccessLevel } = useGetInfo();

  const useLogin = async (userData: SignInProps) => {
    setIsLoading(true);
    setError(null);
    try {
      const loginRes = await loginMutation(userData).unwrap();
      setCookie('accessToken', loginRes.accessToken, {
        ...cookieOptions,
        expires: 1
      });

      setCookie('refreshToken', loginRes.refreshToken, {
        ...cookieOptions,
        expires: 7
      });

      const userResponse = await getUserMutation({
        token: loginRes.accessToken
      }).unwrap();

      const _permissions: Permissions = userResponse.permissions.map(
        (permission: { permissionCode: string }) => permission.permissionCode
      );

      const roles = Array.from(
        new Set(
          [...(userResponse.roles || [])]
            .sort((x1: Role, x2: Role) => Number(x2.accessLevel) - Number(x1.accessLevel))
            .map((role: { roleCode: string }) => role.roleCode) || []
        )
      );

      setCookie('permissions', JSON.stringify(_permissions));

      const updatedResponse = {
        ...userResponse,
        roles: roles
      };

      dispatch(setCredentials({ ...updatedResponse }));
      navigate(getBaseRedirection(maxAccessLevel()));
    } catch (err: any) {
      console.log('Login failed:', err);
      setError(err?.data?.message || 'Login failed');
      showError('Đăng nhập không thành công!', err?.data?.message);
    } finally {
      setIsLoading(false);
    }
  };

  const useLogout = async () => {
    setIsLoading(true);
    try {
      removeCookie('accessToken');
      removeCookie('permissions');
      removeCookie('refreshToken');

      dispatch(logout());

      navigate(configRoutes.home);
    } catch (err) {
      console.error('Logout failed:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const useResetAuth = async () => {
    const userResponse = await getUserMutation({
      token: getCookie('accessToken') ?? ''
    }).unwrap();

    const roles = Array.from(
      new Set(
        userResponse.roles
          ?.sort((x1: Role, x2: Role) => x2.accessLevel - x1.accessLevel)
          .map((role: { roleCode: string }) => role.roleCode) || []
      )
    );

    const updatedResponse = {
      ...userResponse,
      roles: roles
    };

    dispatch(setCredentials({ ...updatedResponse }));
  };

  const useSendRecoverPassword = async (data: { usernameOrEmail: string }) => {
    setIsLoading(true);
    try {
      const res = await getSendRecoverPassword(data).unwrap();
      if (res) {
        showSuccess('', 'Mã OTP đã được gửi đến email của bạn');
      }
      return res;
    } catch (err) {
      showError('', 'Gửi mã OTP thất bại');
      // console.error('Send recover password failed:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const useValidateCode = async (data: { usernameOrEmail: string; otp: string }) => {
    setIsLoading(true);
    try {
      const res = await getValidateCode(data).unwrap();
      if (res) {
        showSuccess('', 'Xác thực mã OTP thành công');
      }
      return res;
    } catch (err) {
      showError('', 'Xác thực mã OTP thất bại');
      // console.error('Validate code failed:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const useChangePassword = async (data: { accountID: string; password: string }) => {
    setIsLoading(true);
    try {
      const res = await getChangePassword(data).unwrap();
      if (res) {
        showSuccess('', 'Đổi mật khẩu thành công');
      }
      return res;
    } catch (err) {
      showError('', 'Đổi mật khẩu thất bại');
      // console.error('Change password failed:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    useLogin,
    useLogout,
    useResetAuth,
    useSendRecoverPassword,
    useValidateCode,
    useChangePassword,
    isLoading,
    error
  };
};
