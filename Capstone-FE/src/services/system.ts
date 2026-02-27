import { axiosBaseQuery } from '@/libs/axios/axiosBase';
import { createApi } from '@reduxjs/toolkit/query/react';

const baseUrl = import.meta.env.VITE_PUBLIC_API || '';

export type RoleRes = {
  id: string;
  roleName: string;
  roleCode: string;
  accessLevel: number;
};

export type PermissionRes = {
  id: string;
  permissionName: string;
  permissionCode: string;
};

export type PermissionData = {
  permissionName: string;
  permissionCode: string;
};

export type SchoolRes = {
  id: string;
  schoolName: string;
  schoolCode: string;
};

export type StatusRes = {
  id: string;
  statusName: string;
  statusCode: string;
};

export const systemApi = createApi({
  reducerPath: 'systemApi',
  baseQuery: axiosBaseQuery({
    baseUrl
  }),
  endpoints: build => ({
    getRoles: build.query({
      query: () => ({
        url: '/account-management/get-all-role',
        method: 'GET',
        authRequired: true
      })
    }),
    getPermissions: build.query({
      query: () => ({
        url: '/auth/get-all-permission',
        method: 'GET',
        authRequired: true,
        keepUnusedDataFor: 0,
        refetchOnFocus: true,
        refetchOnReconnect: true,
        pollingInterval: 5000
      })
    }),
    getAllStatus: build.query({
      query: () => ({
        url: '/account-management/get-all-account-status',
        method: 'GET',
        authRequired: true
      })
    }),
    createPermission: build.mutation({
      query: (permissionData: PermissionData) => ({
        url: '/auth/create-permission',
        method: 'POST',
        data: permissionData,
        authRequired: true
      })
    }),
    getAllSchool: build.query<SchoolRes[] | [], void>({
      query: () => ({
        url: '/account-management/get-all-school',
        method: 'GET',
        authRequired: true
      })
    }),
    getAllRoleCreateTeacher: build.query<RoleRes[] | [], void>({
      query: () => ({
        url: '/account-management/get-role-for-create-teacher',
        method: 'GET',
        authRequired: true
      })
    }),
    getAllRoleCreateStudent: build.query<RoleRes[] | [], void>({
      query: () => ({
        url: '/account-management/get-role-for-create-student',
        method: 'GET',
        authRequired: true
      })
    })
  })
});

export const {
  useGetRolesQuery,
  useGetPermissionsQuery,
  useGetAllStatusQuery,
  useCreatePermissionMutation,
  useGetAllSchoolQuery,
  useGetAllRoleCreateTeacherQuery,
  useGetAllRoleCreateStudentQuery
} = systemApi;
