import { useToast } from '@/components/Toast';
import {
  AttendanceData,
  GetClassAttendanceScheduleProps,
  UpdateAttendanceReportRequest,
  useGetAbsentReasonsQuery,
  useGetAttendanceScheduleOfClassQuery,
  useGetAttendanceStatusesQuery,
  useGetStudentAttendanceHistoryQuery,
  useGetStudentAttendanceReportQuery,
  useTakeAttendanceForClassMutation,
  useUpdateAttendanceForClassMutation
} from '@/services/attendance';
import { UUID } from 'crypto';

const useGetAttendanceStatusesHook = () => {
  const { data, error, isLoading, refetch } = useGetAttendanceStatusesQuery();
  return { attendanceStatuses: data, isLoading, error, refetch };
};

const useGetAbsentReasonsHook = () => {
  const { data, error, isLoading, refetch } = useGetAbsentReasonsQuery();
  return { absentReasons: data, isLoading, error, refetch };
};

const useGetStudentAttendanceHistoryHook = (studentID: string) => {
  const { data, error, isLoading, refetch } =
    useGetStudentAttendanceHistoryQuery(studentID);
  return { data: data, isLoading, error, refetch };
};

const useGetAttendanceScheduleOfClassHook = (params: GetClassAttendanceScheduleProps) => {
  const { data, error, isLoading, refetch } = useGetAttendanceScheduleOfClassQuery(
    params,
    { refetchOnMountOrArgChange: true }
  );
  return { attendanceSchedule: data, isLoading, error, refetch };
};

const useGetStudentAttendanceReportHook = (attendanceScheduleID: string) => {
  const { data, error, isLoading, refetch } = useGetStudentAttendanceReportQuery(
    attendanceScheduleID,
    { refetchOnMountOrArgChange: true }
  );
  return { data: data, isLoading, error, refetch };
};

const useTakeAttendanceForClassHook = () => {
  const [takeAttendance] = useTakeAttendanceForClassMutation();
  const { showSuccess, showError } = useToast();

  return async (attendanceData: AttendanceData): Promise<boolean> => {
    try {
      const res = await takeAttendance(attendanceData);
      if (!res?.error) {
        showSuccess('Điểm danh thành công');
        return true;
      } else {
        const messageDes = (
          res.error as { data: { message: string } }
        )?.data.message.split('.')[1];
        showError('Điểm danh thất bại', messageDes);
        return false;
      }
    } catch (e) {
      showError('Điểm danh thất bại');
      return false;
    }
  };
};

const useUpdateAttendanceForClassHook = () => {
  const [updateAttendance] = useUpdateAttendanceForClassMutation();
  const { showSuccess, showError } = useToast();

  return async (attendanceData: UpdateAttendanceReportRequest[]): Promise<boolean> => {
    try {
      const res = await updateAttendance(attendanceData);
      if (!res?.error) {
        showSuccess('Cập nhật điểm danh thành công');
        return true;
      } else {
        const messageDes = (
          res.error as { data: { message: string } }
        )?.data.message.split('.')[1];
        showError('Cập nhật điểm danh thất bại', messageDes);
        return false;
      }
    } catch (e) {
      showError('Cập nhật điểm danh thất bại');
      return false;
    }
  };
};

export {
  useGetAbsentReasonsHook,
  useGetAttendanceScheduleOfClassHook,
  useGetAttendanceStatusesHook,
  useGetStudentAttendanceHistoryHook,
  useTakeAttendanceForClassHook,
  useUpdateAttendanceForClassHook,
  useGetStudentAttendanceReportHook
};
