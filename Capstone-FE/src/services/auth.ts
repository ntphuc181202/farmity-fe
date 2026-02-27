import { axiosBaseQuery } from '@/libs/axios/axiosBase';
import { GetUserProps, SignInProps } from '@/types/auth/type';
import { createApi } from '@reduxjs/toolkit/query/react';

const baseUrl = import.meta.env.VITE_PUBLIC_API || '';

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: axiosBaseQuery({
    baseUrl
  }),
  endpoints: build => ({
    login: build.mutation({
      query: (userData: SignInProps) => ({
        url: '/auth/login',
        method: 'Post',
        // authRequired: true,
        keepUnusedDataFor: 0,
        refetchOnFocus: true,
        refetchOnReconnect: true,
        pollingInterval: 5000,
        data: userData
      })
    }),
    getUser: build.mutation({
      query: (user: GetUserProps) => ({
        url: '/auth',
        method: 'Post',
        data: user
      })
    }),
    sendRecoverPassword: build.mutation({
      query: (data: { usernameOrEmail: string }) => ({
        url: '/auth/send-recover-password-email',
        method: 'Post',
        data: data
      })
    }),
    validateCode: build.mutation({
      query: ({ usernameOrEmail, otp }: { usernameOrEmail: string; otp: string }) => ({
        url: '/auth/validate-email',
        method: 'Post',
        data: { usernameOrEmail, otp }
      })
    }),
    changePassword: build.mutation({
      query: ({ accountID, password }: { accountID: string; password: string }) => ({
        url: '/auth/change-account-password',
        method: 'Put',
        data: { accountID, password }
      })
    })
  })
});

export const {
  useLoginMutation,
  useGetUserMutation,
  useSendRecoverPasswordMutation,
  useValidateCodeMutation,
  useChangePasswordMutation
} = authApi;
