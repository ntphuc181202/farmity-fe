import { axiosBaseQuery } from '@/libs/axios/axiosBase';
import { createApi } from '@reduxjs/toolkit/query/react';

const baseUrl = import.meta.env.VITE_PUBLIC_API || '';

// Define types for responses and requests
export interface AttendanceStatus {
  attendanceStatusId: string;
  attendanceStatusName: string;
  attendanceStatusCode: string;
}

export interface AbsentReason {
  reasonId: string;
  reasonName: string;
}

export interface StudentAttendanceReport {
  studentId: string;
  attendanceRecords: AttendanceRecord[];
}

export interface AttendanceScheduleRequest {
  classID: string;
  time: string;
}

export interface AttendanceScheduleResponse {
  attendanceTime: string;
  classroomID: string;
  scheduleDetailID: string;
  className: string;
  periodName: string;
  periodID: string;
  dayOfWeek: number;
  isAttendance: boolean;
  attendanceScheduleID?: string | null;
}

export interface AttendanceHistoryResponse {
  attendanceStatusID: string;
  dateAttendance: string;
  dayOfWeek: number;
  periodName: string;
  accountAttendanceId: string;
  accountAttendanceName: string;
  teacherCharge: string;
  statusName: string;
  reasonName: string;
  description: string;
}

export interface AttendanceData {
  note?: string | null;
  scheduleDetailID: string;
  accountAttendanceID: string;
  schoolID: string;
  attendanceData?: AttendanceRecord[] | null;
}

export interface AttendanceRecord {
  studentID: string;
  statusID: string;
  teacherReportID?: string | null;
  reasonID?: string | null;
  description?: string | null;
}

export interface GetClassAttendanceScheduleProps {
  ClassroomID: string | null;
  InputDate: string | null;
}

export interface StudentAttendanceReportResponse {
  attendanceStatusID: string;
  accountID: string;
  studentID: string;
  publicStudentId?: string;
  fullName: string;
  reasonId?: string;
  statusId: string;
  description?: string;
}

export interface UpdateAttendanceReportRequest {
  attendanceStatusID: string;
  reasonId?: string;
  statusId: string;
  description?: string;
  teacherId: string | null;
}

export const attendanceApi = createApi({
  reducerPath: 'attendance',
  baseQuery: axiosBaseQuery({
    baseUrl
  }),
  endpoints: build => ({
    getAttendanceStatuses: build.query<AttendanceStatus[], void>({
      query: () => ({
        url: '/attendance-management/attendance-status-options',
        method: 'GET'
      })
    }),
    getAbsentReasons: build.query<AbsentReason[], void>({
      query: () => ({
        url: '/attendance-management/attendance-reason-options',
        method: 'GET'
      })
    }),
    getAttendanceScheduleOfClass: build.query<
      AttendanceScheduleResponse,
      GetClassAttendanceScheduleProps
    >({
      query: (req: GetClassAttendanceScheduleProps) => ({
        url: '/attendance-management/get-attendance-schedule-list',
        method: 'GET',
        params: {
          ClassroomID: req.ClassroomID,
          InputDate: req.InputDate
        }
      })
    }),
    takeAttendanceForClass: build.mutation<void, AttendanceData>({
      query: attendanceData => ({
        url: '/attendance-management/take-attendance-schedule-for-class',
        method: 'POST',
        data: attendanceData
      })
    }),
    updateAttendanceForClass: build.mutation<void, UpdateAttendanceReportRequest[]>({
      query: attendanceData => ({
        url: '/attendance-management/update-attendance-report',
        method: 'PUT',
        data: attendanceData
      })
    }),
    getStudentAttendanceHistory: build.query<AttendanceHistoryResponse[], string | null>({
      query: accountID => ({
        url: `/attendance-management/get-student-attendance-history?accountID=${accountID}`,
        method: 'GET'
      })
    }),
    getStudentAttendanceReport: build.query<
      StudentAttendanceReportResponse[],
      string | null
    >({
      query: attendanceScheduleId => ({
        url: `/attendance-management/get-student-attendance-report-list?attendanceScheduleId=${attendanceScheduleId}`,
        method: 'GET'
      })
    })
    // getStudentAttendanceReport: build.query<StudentAttendanceReport, string | null>({
    //   query: studentID => ({
    //     url: `/attendance-management/get-history-attendance-schedule-by-student?studentId=${studentID}`,
    //     method: 'GET'
    //   })
    // })
  }),
  tagTypes: []
});

export const {
  useGetAbsentReasonsQuery,
  useGetAttendanceStatusesQuery,
  useGetAttendanceScheduleOfClassQuery,
  useTakeAttendanceForClassMutation,
  useUpdateAttendanceForClassMutation,
  useGetStudentAttendanceHistoryQuery,
  useGetStudentAttendanceReportQuery
} = attendanceApi;
