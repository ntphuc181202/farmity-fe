import { axiosBaseQuery } from '@/libs/axios/axiosBase';
import { createApi } from '@reduxjs/toolkit/query/react';

const baseUrl = import.meta.env.VITE_PUBLIC_API || '';

type PaginationModelClone = {
  pageNumber?: number | null;
  pageSize?: number | null;
};

export type SchoolResponse = {
  totalPage: number;
  totalRecord: number;
  pageNumber: number;
  pageSize: number;
  pageData: SchoolListResponse[];
};

export type SchoolListResponse = {
  schoolId: string;
  schoolName: string;
  schoolCode: string;
  hotline: string;
  email: string;
};

export type SchoolOneResponse = {
  schoolName: string;
  province: string | null;
  hotline: string | null;
  email: string | null;
  schoolCode: string;
};

export type CreateSchoolRequest = {
  schoolName: string;
  province: string | null;
  hotline: string | null;
  email: string | null;
  schoolCode: string | null;
};

export type UpdateSchoolRequest = {
  schoolId: string;
  schoolName: string;
  province: string;
  hotline: string;
  email: string;
  address: string;
  schoolCode: string;
};

export const schoolApi = createApi({
  reducerPath: 'schoolApi',
  baseQuery: axiosBaseQuery({
    baseUrl
  }),
  endpoints: build => ({
    getAllSchools: build.query<SchoolResponse | null, PaginationModelClone>({
      query: (data: PaginationModelClone) => ({
        url: '/school-management/get-all-school',
        method: 'GET',
        authRequired: true,
        params: {
          PageNumber: data.pageNumber,
          PageSize: data.pageSize
        }
      })
    }),
    getSchool: build.query<SchoolOneResponse | null, { schoolId: string } | null>({
      query: (schoolData: { schoolId: string }) => ({
        url: '/school-management/get-school-by-id/' + schoolData.schoolId,
        method: 'GET'
      }),
      keepUnusedDataFor: 0
    }),
    createSchool: build.mutation({
      query: (data: CreateSchoolRequest) => ({
        url: '/school-management/create-school',
        method: 'POST',
        data: data
      })
    }),
    updateSchool: build.mutation({
      query: (data: UpdateSchoolRequest) => ({
        url: '/school-management/update-school',
        method: 'PUT',
        data: data
      })
    }),
    deleteSchool: build.mutation<null, { schoolId: string } | null>({
      query: (schoolData: { schoolId: string }) => ({
        url: '/school-management/delete-school',
        method: 'DELETE',
        params: {
          id: schoolData.schoolId
        }
      })
    })
  })
});

export const {
  useGetAllSchoolsQuery,
  useGetSchoolQuery,
  useCreateSchoolMutation,
  useUpdateSchoolMutation,
  useDeleteSchoolMutation
} = schoolApi;
