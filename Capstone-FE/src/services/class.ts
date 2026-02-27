import { axiosBaseQuery } from '@/libs/axios/axiosBase';
import { createApi } from '@reduxjs/toolkit/query/react';
import { RoleRes } from './system';

const baseUrl = import.meta.env.VITE_PUBLIC_API || '';

type PaginationModel = {
  pageNumber: number;
  pageSize: number;
};

type PaginationModelClone = {
  pageNumber?: number | null;
  pageSize?: number | null;
};

export type ClassReq = {
  academicYearId: string;
  schoolId: string;
  gradeId?: string | null;
} & PaginationModelClone;

export type ClassRes = {
  totalPage: number;
  totalRecord: number;
  pageNumber: number;
  pageSize: number;
  pageData: ClassListRes[];
};

export type ClassListRes = {
  match(regex: RegExp): unknown;
  classId: string;
  className: string;
  gradeId: string;
  gradeName: string;
  schoolId: string;
  schoolName: string;
  academicYearId: string;
  academicYearName: string;
  homeRoomTeacherName: string | null;
  teacherClassID: string | null;
  numberOfStudents: string | null;
};

export type ClassOneRes = {
  classId: string;
  className: string;
  gradeId: string;
  gradeName: string;
  schoolId: string;
  schoolName: string;
  academicYearId: string;
  academicYearName: string;
  homeRoomTeacherName: string | null;
  numberOfStudents: string | null;
};
export type UpdateClassRequest = {
  classId: string;
  gradeId: string;
  schoolId: string;
  academicYearId: string;
};

export type SubjectListRes = {
  subjectId: string;
  subjectName: string;
  subjectCode: string[];
  subjectType: boolean;
};

export type SubjectData = {
  subjectName: string;
  subjectCode: string[];
  haveMark: boolean;
  schoolId: string;
  examComponentData?: ExamSubjectData[];
  classroomId?: string[];
};

export type ExamSubjectData = {
  examId: string;
  quantity?: string;
};

export type ExamRes = {
  examID: string;
  examName: string;
};
export type CreateClassProp = {
  className: string;
  gradeId: string;
  schoolId: string;
  academicYearId: string;
};

export type UpdateClassProp = {
  gradeId: string;
  schoolId: string;
  academicYearId: string;
  classId: string;
  className: string;
};

export type AssignHomeRoomProp = {
  academicYearId: string;
  classId: string;
  teacherId?: string | null;
};

export type DeleteClassProp = {
  classId: string | null;
};

export type UnAssignHomeRoomProp = {
  teacherClassId: string | null;
};

export type TransferStudentReq = {
  classID: string;
  studentID: string;
  academicYearID?: string;
};

export type StudentInClassResponse = {
  accountID: string;
  studentID: string;
  fullName: string;
  phone: string | null;
  email: string;
  address: string | null;
  publicStudentID: string;
  dob: string | null;
  citizenID: string | null;
  parentPhone: string | null;
  hometown: string | null;
  presidentPlace: string | null;
  unionJoinDate: string | null;
  roles: RoleRes[];
};

export type SubjectOneRes = {
  subjectId: string;
  subjectName: string;
  subjectCode: string[];
  subjectType: boolean;
  classroomIdData?: string[];
  examComponentData?: ExamSubjectData[];
};

export type SubjectReq = {
  subjectId: string;
  subjectName: string;
  subjectCode: string[];
  haveMark: boolean;
  schoolId: string;
  examComponentData?: ExamSubjectData[];
  classroomId?: string[];
};

export type ClassSpecifics = {
  classId: any;
  className: any;
  classes: {
    'Khối 10': ClassSpecific[];
    'Khối 11': ClassSpecific[];
    'Khối 12': ClassSpecific[];
  };
};

export type ClassSpecific = {
  classId: string;
  className: string;
};

export const classApi = createApi({
  reducerPath: 'classApi',
  baseQuery: axiosBaseQuery({
    baseUrl
  }),
  endpoints: build => ({
    getClasses: build.query<ClassRes | null, ClassReq | null>({
      query: (data: ClassReq) => ({
        url: `/class-management/get-class-list`,
        method: 'POST',
        authRequired: true,
        data: {
          academicYearId: data.academicYearId,
          schoolId: data.schoolId,
          gradeId: data.gradeId
        },
        params: {
          PageNumber: data.pageNumber,
          PageSize: data.pageSize
        }
      })
    }),
    getClassSpecific: build.query<
      ClassSpecifics | null,
      { academicYearID: string } | null
    >({
      query: (data: { academicYearID: string }) => ({
        url: `/class-management/get-class-list-special`,
        method: 'GET',
        authRequired: true,
        params: {
          academicYearID: data.academicYearID
        }
      })
    }),
    getClassById: build.query<ClassOneRes | null, { classId: string } | null>({
      query: (data: { classId: string }) => ({
        url: `/class-management/get-class-by-id/` + data.classId,
        method: 'GET'
      })
    }),
    getStudentInClass: build.query<
      StudentInClassResponse | null,
      { classId: string } | null
    >({
      query: (data: { classId: string }) => ({
        url: `/class-management/get-student-class?classId=${data.classId}`,
        method: 'GET'
      })
    }),
    createClass: build.mutation({
      query: (data: CreateClassProp) => ({
        url: '/class-management/create-class',
        method: 'POST',
        data: data
      })
    }),
    updateClass: build.mutation({
      query: (data: UpdateClassRequest) => ({
        url: '/class-management/update-class',
        method: 'PUT',
        data: data
      })
    }),
    DeleteClass: build.mutation({
      query: (data: DeleteClassProp) => ({
        url: `/class-management/delete-class`,
        method: 'DELETE',
        params: {
          id: data.classId
        },
        authRequired: true
      })
    }),
    getExams: build.query<ExamRes[] | null, null>({
      query: () => ({
        url: `/subject-management/get-exam-list`,
        method: 'GET',
        authRequired: true
      })
    }),
    getSubjects: build.query<SubjectListRes[] | null, { request: string } | null>({
      query: (data: { request: string }) => ({
        url: `/subject-management/get-subject-list`,
        method: 'GET',
        authRequired: true,
        params: {
          schoolId: data.request
        }
      })
    }),
    createSubject: build.mutation<SubjectListRes | null, SubjectData | null>({
      query: (data: SubjectData) => ({
        url: `/subject-management/create-subject`,
        method: 'POST',
        authRequired: true,
        data: data
      })
    }),
    getSubject: build.query<SubjectOneRes | null, { subjectId: string } | null>({
      query: (data: { subjectId: string }) => ({
        url: `/subject-management/get-subject-detail`,
        method: 'GET',
        authRequired: true,
        params: {
          subjectID: data.subjectId
        }
      })
    }),
    updateSubject: build.mutation<SubjectListRes | null, SubjectReq | null>({
      query: (data: SubjectReq) => ({
        url: `/subject-management/update-subject`,
        method: 'PUT',
        authRequired: true,
        data: data
      })
    }),
    deleteSubject: build.mutation<null, { subjectId: string } | null>({
      query: (data: { subjectId: string }) => ({
        url: `/subject-management/delete-subject`,
        method: 'DELETE',
        authRequired: true,
        params: {
          subjectID: data.subjectId
        }
      })
    }),
    unAssignHomeRoom: build.mutation({
      query: (data: UnAssignHomeRoomProp) => ({
        url: `/class-management/unassign-homeroom-teacher`,
        method: 'PUT',
        params: {
          TeacherClassID: data.teacherClassId
        },
        authRequired: true
      })
    }),
    assignHomeRoom: build.mutation({
      query: (data: AssignHomeRoomProp) => ({
        url: '/class-management/assign-homeroom-teacher',
        method: 'POST',
        data: data
      })
    }),
    transferStudent: build.mutation({
      query: (data: TransferStudentReq) => ({
        url: '/class-management/transfer-student-into-class',
        method: 'PUT',
        data: data
      })
    })
  })
});

export const {
  useGetExamsQuery,
  useGetClassesQuery,
  useGetClassSpecificQuery,
  useLazyGetClassesQuery,
  useGetClassByIdQuery,
  useLazyGetClassByIdQuery,
  useCreateClassMutation,
  useUpdateClassMutation,
  useDeleteClassMutation,
  useUnAssignHomeRoomMutation,
  useAssignHomeRoomMutation,
  useTransferStudentMutation,
  useGetStudentInClassQuery,

  useGetSubjectsQuery,
  useCreateSubjectMutation,
  useGetSubjectQuery,
  useUpdateSubjectMutation,
  useDeleteSubjectMutation
} = classApi;
