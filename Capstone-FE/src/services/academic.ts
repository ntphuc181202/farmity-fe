import { axiosBaseQuery } from '@/libs/axios/axiosBase';
import { createApi } from '@reduxjs/toolkit/query/react';

const baseUrl = import.meta.env.VITE_PUBLIC_API || '';

export type AcademicYears = {
  academicYearID: string;
  academicYearName: string;
};

export type Grade = {
  gradeId: string;
  gradeName: string;
};

export const academicApi = createApi({
  reducerPath: 'academicApi',
  baseQuery: axiosBaseQuery({
    baseUrl
  }),
  endpoints: build => ({
    getAllAcademicYear: build.query<AcademicYears[], null>({
      query: () => ({
        url: '/academicyear-management/get-all-academic-year',
        method: 'GET',
        authRequired: true
      })
    }),
    getAllGrade: build.query<Grade[], null>({
      query: () => ({
        url: '/class-management/get-all-grade',
        method: 'POST',
        authRequired: true
      })
    })
  })
});

export const { useGetAllAcademicYearQuery, useGetAllGradeQuery } = academicApi;
