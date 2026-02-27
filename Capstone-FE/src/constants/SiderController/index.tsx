import { useGetInfo } from '@/hooks/info/useGetInfo';

import { SiderItem } from './type';
import AdminNavBar from './SchoolAdmin';
import { Role } from '@/types/auth/type';
import SuperAdminNavBar from './SuperAdmin';
// import ActivityManagerNavBar from './ActivityManager';
import HomeroomTeacherNavBar from './HomeroomTeacher';
import SubjectTeacherNavBar from './SubjectTeacher';
import AttendanceStudentNavBar from './AttendanceStudent';
import NormalStudentNavBar from './NormalStudent';
import { configError, configRoutes } from '../routes';

export const baseRedirect: Record<Role, string> = {
  SUPER_ADMIN: configRoutes.DashBoardPage,
  SCHOOL_ADMIN: configRoutes.DashBoardPage,
  ACTIVITY_MANAGER: configRoutes.DashBoardPage,
  HOMEROOM_TEACHER: configRoutes.ScheduleTeacherManagementPage,
  SUBJECT_TEACHER: configRoutes.ScheduleTeacherManagementPage,
  ATTENDANCE_STUDENT: configRoutes.ScheduleManagementPage,
  NORMAL_STUDENT: configRoutes.ScheduleManagementPage
};

export const getBaseRedirection = (role: Role): string => {
  return baseRedirect[role] ?? configError.NotFound;
};


const getListSlider = (): SiderItem[] => {
  const { maxAccessLevel } = useGetInfo();

  const role = maxAccessLevel();

  if (role === 'SUPER_ADMIN') {
    return SuperAdminNavBar();
  }

  if (role === 'SCHOOL_ADMIN') {
    return AdminNavBar();
  }

  // if (role === 'ACTIVITY_MANAGER') {
  //   return ActivityManagerNavBar();
  // }

  if (role === 'HOMEROOM_TEACHER') {
    return HomeroomTeacherNavBar();
  }
  
  if (role === 'SUBJECT_TEACHER') {
    return SubjectTeacherNavBar();
  }

  if (role === 'ATTENDANCE_STUDENT') {
    return AttendanceStudentNavBar();
  }
  
  if (role === 'NORMAL_STUDENT') {
    return NormalStudentNavBar();
  }
  return [];
};

export default getListSlider;
