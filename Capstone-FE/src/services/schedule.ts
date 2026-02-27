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

export type ScheduleResponse = {
  scheduleId: string;
  time: string;
  classId: string;
  className: string;
  createAt: string;
  schoolId: string;
  schoolName: string;
};

export type ScheduleDetailResponse = {
  scheduleId: string;
  time: string;
  classId: string;
  className: string;
  createAt: string;
  schoolId: string;
  schoolName: string;
  slots: SlotDetailResponse[];
};

export type SlotDetailResponse = {
  slotDetailID: string;
  subjectName: string;
  teacherCode: string;
  teacherName: string;
  dayOfWeek: number;
  periodName: string;
  periodCode: string;
  slotIndex: string;
  slotStart: string;
  slotEnd: string;
};

export type TeacherSlotDetailResponse = {
  slotDetailID: string;
  subjectName: string;
  className: string;
  dayOfWeek: number;
  periodCode: string;
  slotIndex: number;
};

export type GetStudentScheduleRequest = {
  ScheduleId: string | null;
  CurrentDate: string;
};

export type GetTeacherScheduleRequest = {
  teacherAccountID: string;
  currentDate?: string | null;
};
export interface CreateScheduleRequest {
  time: string;
  schoolId: string;
  schedules: {
    classId: string;
    sessions: {
      sessionId: string;
      slotDetails: {
        subjectId: string;
        teacherCode?: string;
        slotID: string;
      }[];
    }[];
  }[];
}

export interface CreateScheduleDetailRequest {
  classId: string;
  sessions: CreateSlotDetailRequest[];
}

export interface CreateSlotDetailRequest {
  subjectId: string;
  teacherCode?: string;
  slotID: string;
}

export interface SessionResponse {
  id: string;
  dayOfWeek: number;
  periodName: string;
}

export interface SlotResponse {
  slotId: string;
  slotIndex: number;
}

export type UpdateSlotRequest = {
  slotDetailID: string;
  subjectId: string;
  teacherCode: string;
};

export type CreateSlotRequest = {
  subjectId: string;
  teacherCode: string;
  slotID: string;
  sessionId: string;
  scheduleId: string;
};

export const scheduleApi = createApi({
  reducerPath: 'scheduleApi',
  baseQuery: axiosBaseQuery({
    baseUrl
  }),
  endpoints: build => ({
    getStudentScheduleDetail: build.query<
      ScheduleDetailResponse,
      GetStudentScheduleRequest | null
    >({
      query: GetStudentScheduleRequest => ({
        url: '/schedule-management/get-student-schedule-detail',
        method: 'POST',
        authRequired: true,
        data: {
          ...GetStudentScheduleRequest
        }
      })
    }),
    getStudentScheduleList: build.query<ScheduleResponse[], { classId: string } | null>({
      query: (data: { classId: string }) => ({
        url: '/schedule-management/get-student-schedule-list?classId=' + data.classId,
        method: 'GET',
        authRequired: true
      })
    }),
    getTeacherScheduleDetail: build.query<
      TeacherSlotDetailResponse[],
      GetTeacherScheduleRequest | null
    >({
      query: GetTeacherScheduleRequest => ({
        url: '/schedule-management/get-teacher-schedule-detail',
        method: 'POST',
        authRequired: true,
        data: {
          ...GetTeacherScheduleRequest
        }
      })
    }),
    createSchedule: build.mutation({
      query: (scheduleData: CreateScheduleRequest) => ({
        url: '/schedule-management/create-schedule',
        method: 'POST',
        data: scheduleData,
        authRequired: true
      })
    }),
    getAllSessions: build.query<SessionResponse[], null>({
      query: () => ({
        url: '/schedule-management/get-all-sessions',
        method: 'GET',
        authRequired: true
      })
    }),
    getAllSlots: build.query<SlotResponse[], null>({
      query: () => ({
        url: '/schedule-management/get-all-slots',
        method: 'GET',
        authRequired: true
      })
    }),
    createScheduleSlot: build.mutation({
      query: (data: CreateSlotRequest) => ({
        url: '/schedule-management/create-slot-detail',
        method: 'POST',
        data: data
      })
    }),
    updateScheduleSlot: build.mutation({
      query: (data: UpdateSlotRequest) => ({
        url: '/schedule-management/update-slot-detail',
        method: 'PUT',
        data: data
      })
    }),
    deleteScheduleSlot: build.mutation<null, { scheduleSlotId: string } | null>({
      query: (scheduleData: { scheduleSlotId: string }) => ({
        url: '/schedule-management/delete-slot-detail',
        method: 'DELETE',
        params: {
          slotId: scheduleData.scheduleSlotId
        }
      })
    }),
    deleteSchedule: build.mutation<null, { scheduleId: string } | null>({
      query: (scheduleData: { scheduleId: string }) => ({
        url: '/schedule-management/delete-schedule',
        method: 'DELETE',
        params: {
          scheduleId: scheduleData.scheduleId
        }
      })
    })
  })
});

export const {
  useGetStudentScheduleListQuery,
  useGetStudentScheduleDetailQuery,
  useGetTeacherScheduleDetailQuery,
  useCreateScheduleMutation,
  useGetAllSessionsQuery,
  useGetAllSlotsQuery,
  useCreateScheduleSlotMutation,
  useUpdateScheduleSlotMutation,
  useDeleteScheduleSlotMutation,
  useDeleteScheduleMutation
} = scheduleApi;
