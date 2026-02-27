import SubjectManagement from '@/pages/SubjectManagement';
import { Role } from '@/types/auth/type';
import Base from 'antd/es/typography/Base';

const BaseRoleRoutes = {
  SuperAdmin: '/super-admin',
  Admin: '/admin',
  Teacher: '/teacher',
  Student: '/student'
};

export const configRoutes = {
  home: '/trang-chu',
  profile: '/profile',
  upload: '/upload',
  search: '/search',
  forgetPassword: '/forget-password',

  DashBoardPage: '/dashboard',
  AccountManagementPage: `/quan-ly-tai-khoan`,

  // Super Admin
  RoleManagementPage: `/quan-ly-he-thong`,
  SchoolManagementPage: `/quan-ly-truong-hoc`,

  // School Admin
  SubjectManagementPage: `/quan-ly-mon-hoc`,
  ScheduleManagementPage: `/quan-ly-thoi-khoa-bieu`,
  //Activity Manager

  //Normal Student
  HistoryAttendancePage: `/lich-su-diem-danh`,
  ViewClassPage: `/xem-chi-tiet-lop`,
  ViewClassDetailPage: `/xem-chi-tiet-lop/:classId`,

  //Attendance Student
  AttendanceSchedule: `/quan-ly-diem-danh`,
  TakeAttendance: `/quan-ly-diem-danh/diem-danh/:scheduleDetailID`,
  UpdateAttendance: `/quan-ly-diem-danh/cap-nhat/:attendanceScheduleID`,

  //Subject Teacher
  ScheduleTeacherManagementPage: `/quan-ly-thoi-khoa-bieu-giao-vien`,
  //Homeroom Teacher
  HomeroomManagementPage: `/quan-ly-lop-chu-nhiem`,

  // Web management
  ClassManagementPage: '/quan-li-lop-hoc',
  ClassDetailPage: '/quan-li-lop-hoc/:classId'
  // Attendance Management
};

export const configError = {
  NotFound: '/notfound',
  UnAuthorize: '/unauthorize',
  Network: '/network'
};

export const configAuthorise = {
  matcher: Object.values(BaseRoleRoutes).map(route => `${route}/:path*`)
};
