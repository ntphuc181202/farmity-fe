import { axiosBaseQuery } from '@/libs/axios/axiosBase';
import { createApi } from '@reduxjs/toolkit/query/react';
import { PermissionRes, RoleRes } from './system';
import { create } from 'domain';
import { get } from 'http';

const baseUrl = import.meta.env.VITE_PUBLIC_API || '';

type PaginationModel = {
  PageNumber: number | null;
  PageSize: number | null;
};

// Admin

export type AdminReq = {
  schoolId: string;
} & PaginationModel;

export type AdminRes = {
  totalPage: number;
  totalRecord: number;
  pageNumber: number;
  pageSize: number;
  pageData: AdminListRes[];
};

export type AdminListRes = {
  accountId: string;
  schoolId: string;
  schoolName: string;
  username: string;
  fullName: string;
  image: string;
  email: string | null;
  phone: string | null;
  emailToken: string | null;
  statusId: string;
  statusName: string;
  roles: RoleRes[];
  permissions: PermissionRes[];
};

export type AdminData = {
  username: string;
  password: string;
  fullName: string;
  schoolId: string;
  roles: string[];
};

export type UpdateAdminData = {
  accountID: string;
  fullName: string;
  phone: string;
  email: string;
  address: string;
  schoolId?: string;
  roles: string[];
};

export type AdminOneRes = {
  accountId: string;
  schoolId: string;
  schoolName: string;
  username: string;
  fullName: string;
  image: string;
  email: string;
  phone: string;
  emailToken: string;
  statusId: string;
  statusName: string;
  roles: RoleRes[];
  permissions: PermissionRes[];
};

// Teacher

export type TeacherRes = {
  totalPage: number;
  totalRecord: number;
  pageNumber: number;
  pageSize: number;
  pageData: TeacherListRes[];
};

export type TeacherListRes = {
  accountId: string;
  fullName: string;
  username: string;
  image: string;
  roleNames: string[];
  teacherCode: string;
  accountStatus: string;
};

export type TeacherReq = {
  schoolId: string;
} & PaginationModel;

export type ImportTeachersType = {
  username: string;
  password: string;
  fullName: string;
  phone?: string;
  email: string;
  address?: string;
  dob?: string;
  citizenID?: string;
  schoolId: string;
  classId?: string;
  roles: string[];
}[];

export type TeacherData = {
  username: string;
  password: string;
  fullName: string;
  phone?: string;
  email?: string;
  address?: string;
  dob?: string;
  citizenID?: string;
  schoolId: string;
  roles: string[];
};

export type TeacherOneRes = {
  accountId: string;
  schoolId: string;
  schoolName: string;
  fullName: string;
  username: string;
  phone: string;
  email: string;
  address: string;
  image: string;
  dob: string;
  citizenID: string;
  teacherCode: string;
  statusId: string;
  statusName: string;
  classId: string | null;
  className: string | null;
  roles: RoleRes[];
  permissions: PermissionRes[];
};

export type TeacherOneReq = {
  accountID: string;
  fullName: string;
  phone: string;
  email: string;
  address: string;
  dob: string;
  citizenID: string;
  schoolId: string;
  roles: string[];
};

// Student

export type StudentReq = {
  schoolId: string;
  academicYearId: string | null;
  StudentClassId: string | null;
} & PaginationModel;

export type ImportStudentsType = {
  username: string;
  password: string;
  fullName: string;
  phone?: string;
  email?: string;
  address?: string;
  publicStudentID: string;
  dob?: string;
  citizenID: string;
  parentPhone?: string;
  hometown?: string;
  presidentPlace?: string;
  unionJoinDate?: string;
  schoolId: string;
  classId: string;
  roles: string[];
}[];

export type StudentRes = {
  totalPage: number;
  totalRecord: number;
  pageNumber: number;
  pageSize: number;
  pageData: StudentListRes[];
};

export type StudentListRes = {
  accountId: string;
  studentClassId: string;
  fullName: string;
  username: string;
  image: string;
  roleNames: string[];
  classHomeroomName: string;
  publicStudentId: string;
  accountStatus: string;
};

export type StudentData = {
  username: string;
  password: string;
  fullName: string;
  phone?: string;
  email?: string;
  address?: string;
  publicStudentID?: string;
  dob?: string;
  citizenID?: string;
  parentPhone?: string;
  hometown?: string;
  presidentPlace?: string;
  unionJoinDate?: string;
  schoolId: string;
  roles: string[];
};

export type StudentOneRes = {
  accountId: string;
  schoolId: string;
  schoolName: string;
  username: string;
  fullName: string;
  phone: string;
  email: string;
  address: string;
  image: string;
  publicStudentID: string;
  dob: string;
  citizenID: string;
  parentPhone: string;
  hometown: string;
  presidentPlace: string;
  unionJoinDate: string;
  statusId: string;
  statusName: string;
  studentClassId: string;
  classId?: string | null;
  className?: string | null;
  roles: RoleRes[];
  permissions: PermissionRes[];
};

export type StudentOneReq = {
  accountID: string;
  fullName: string;
  phone?: string;
  email: string;
  address?: string;
  publicStudentID: string;
  dob?: string;
  citizenID?: string;
  parentPhone?: string;
  hometown?: string;
  presidentPlace?: string;
  unionJoinDate?: string;
  schoolId: string;
  roles: string[];
};

export type StudentDashboardRes = {
  gradeName: string;
  quantity: number;
};

export const accountApi = createApi({
  reducerPath: 'accountApi',
  baseQuery: axiosBaseQuery({
    baseUrl
  }),
  endpoints: build => ({
    updatePasswordAccount: build.mutation({
      query: (data: { accountID: string; password: string }) => ({
        url: '/account-management/update-account-password',
        method: 'PUT',
        data: data
      })
    }),
    updatePasswordProfile: build.mutation({
      query: (data: {
        accountID: string | null;
        oldPassword: string;
        newPassword: string;
      }) => ({
        url: '/account-management/change-profile-password',
        method: 'PUT',
        data: data
      })
    }),
    updateStatusAccount: build.mutation({
      query: (data: { accountID: string; accountStatusID: string }) => ({
        url: '/account-management/update-account-status',
        method: 'PUT',
        data: data
      })
    }),
    getAdmins: build.query<AdminRes | null, AdminReq | null>({
      query: (data: AdminReq) => ({
        url: `/account-management/get-school-admin-account?PageNumber=${data.PageNumber}&PageSize=${data.PageSize}&schooolId=${data.schoolId}`,
        method: 'POST'
        // data: {
        //   schoolId: data.schoolId
        // }
      }),
      keepUnusedDataFor: 0
    }),
    createAdmin: build.mutation({
      query: (data: AdminData) => ({
        url: '/account-management/create-account',
        method: 'POST',
        data: data
      })
    }),
    getAdmin: build.query<AdminOneRes | null, { accountId: string } | null>({
      query: (data: { accountId: string }) => ({
        url: '/account-management/get-account-by-id/' + data.accountId,
        method: 'GET'
      }),
      keepUnusedDataFor: 0
    }),
    updateAdmin: build.mutation({
      query: (data: UpdateAdminData) => ({
        url: '/account-management/update-account',
        method: 'PUT',
        data: data
      })
    }),
    deleteAdmin: build.mutation({
      query: (data: { accountId: string }) => ({
        url: '/account-management/delete-account/',
        method: 'DELETE',
        params: { accountId: data.accountId }
      })
    }),

    getTeachers: build.query<TeacherRes | null, TeacherReq | null>({
      query: (data: TeacherReq) => ({
        url: '/teacher-management/get-list-teacher-account',
        method: 'POST',
        data: {
          schoolId: data.schoolId
        },
        params: {
          PageNumber: data.PageNumber || undefined,
          PageSize: data.PageSize || undefined
        }
      }),
      keepUnusedDataFor: 0
    }),
    createTeacher: build.mutation({
      query: (teacherData: TeacherData) => ({
        url: '/teacher-management/create-teacher-account',
        method: 'POST',
        data: teacherData
      })
    }),
    importTeachers: build.mutation({
      query: (teacherData: ImportTeachersType) => ({
        url: '/teacher-management/import-teacher-account',
        method: 'POST',
        data: teacherData
      })
    }),
    getTeacher: build.query<TeacherOneRes | null, { accountId: string } | null>({
      query: (teacherData: { accountId: string }) => ({
        url: '/teacher-management/get-teacher-account-by-id/' + teacherData.accountId,
        method: 'GET'
      }),
      keepUnusedDataFor: 0
    }),
    updateTeacher: build.mutation({
      query: (teacherData: TeacherOneReq) => ({
        url: '/teacher-management/update-teacher-account',
        method: 'PUT',
        data: teacherData
      })
    }),
    deleteTeacher: build.mutation({
      query: (data: { accountId: string }) => ({
        url: '/teacher-management/delete-teacher-account/',
        method: 'DELETE',
        params: { id: data.accountId }
      })
    }),

    getStudents: build.query<StudentRes | null, StudentReq | null>({
      query: (data: StudentReq) => ({
        url: `/student-management/get-list-student-account`,
        method: 'POST',
        data: data,
        params: { PageNumber: data.PageNumber, PageSize: data.PageSize }
      })
    }),
    importStudents: build.mutation({
      query: (data: ImportStudentsType) => ({
        url: '/student-management/import-student-account',
        method: 'POST',
        data: data
      })
    }),
    createStudent: build.mutation({
      query: (data: StudentData) => ({
        url: '/student-management/create-student-account',
        method: 'POST',
        data: data
      })
    }),
    getStudent: build.query<StudentOneRes | null, { accountId: string } | null>({
      query: (data: { accountId: string }) => ({
        url: '/student-management/get-student-account-by-id/' + data.accountId,
        method: 'GET'
      }),
      keepUnusedDataFor: 0
    }),
    updateStudent: build.mutation({
      query: (data: StudentOneReq) => ({
        url: '/student-management/update-student-account',
        method: 'PUT',
        data: data
      })
    }),
    deleteStudent: build.mutation({
      query: (data: { accountId: string }) => ({
        url: '/student-management/delete-student-account/',
        method: 'DELETE',
        params: { id: data.accountId }
      })
    }),

    getStudentDashboard: build.query<
      StudentDashboardRes[],
      { AcademicYearId: string; SchoolId: string } | null
    >({
      query: (data: { AcademicYearId: string; SchoolId: string }) => ({
        url: `/student-management/get-student-dashboard?AcademicYearId=${data.AcademicYearId}&SchoolId=${data.SchoolId}`,
        method: 'GET'
      })
    })
  })
});

export const {
  useUpdatePasswordAccountMutation,
  useUpdatePasswordProfileMutation,
  useUpdateStatusAccountMutation,

  //Admin
  useGetAdminsQuery,
  useCreateAdminMutation,
  useImportStudentsMutation,
  useGetAdminQuery,
  useUpdateAdminMutation,
  useDeleteAdminMutation,

  //Teacher
  useGetTeachersQuery,
  useCreateTeacherMutation,
  useImportTeachersMutation,
  useGetTeacherQuery,
  useUpdateTeacherMutation,
  useDeleteTeacherMutation,

  //Student
  useGetStudentsQuery,
  useCreateStudentMutation,
  useGetStudentQuery,
  useUpdateStudentMutation,
  useDeleteStudentMutation,

  //Dashboard
  useGetStudentDashboardQuery
} = accountApi;
