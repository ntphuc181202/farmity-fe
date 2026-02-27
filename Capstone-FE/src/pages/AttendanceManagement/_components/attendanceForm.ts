import { AttendanceData } from '@/services/attendance';
import * as yup from 'yup';

export const takeAttendanceDataSchema: yup.ObjectSchema<
  Omit<AttendanceData, 'attendanceData'>
> = yup.object().shape({
  note: yup.string().notRequired(),
  scheduleDetailID: yup.string().required('scheduleDetailID không được để trống'),
  accountAttendanceID: yup.string().required('accountAttendanceID không được để trống'),
  schoolID: yup.string().required('schoolID không được để trống')
});
