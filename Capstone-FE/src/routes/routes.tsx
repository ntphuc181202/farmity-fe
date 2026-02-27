import { configError, configRoutes } from '@/constants/routes';
//Layout
import SystemLayout from '@/layouts/SystemLayout';

import Home from '@/pages/HomePage/';
import { PrivateRoute, PublicRoute } from '@/types/components/route';
import NotFound from '@/pages/Error/NotFound';
import Authorize from '@/pages/Error/Authorize';
import Network from '@/pages/Error/Network';

//Super Admin
import BaseSuperAdmin from '@/pages/DashboardPage';
import HomePageLayout from '@/layouts/HomePageLayout';
import PermissionManagement from '@/pages/OverviewSystemManagement';
import AccountManagementPage from '@/pages/AccountManagement';
import ScheduleManagementPage from '@/pages/ScheduleManagement';
import ProfileManagement from '@/pages/ProfileManagement';
import SubjectManagementPage from '@/pages/SubjectManagement';
import ScheduleTeacherManagementPage from '@/pages/ScheduleTeacherManagement';
import ClassManagementPage from '@/pages/ClassManagement';
import SchoolManagementPage from '@/pages/SchoolManagement';
import AttendanceManagementPage from '@/pages/AttendanceManagement';
import AttendanceSchedule from '@/pages/AttendanceManagement/_components/AtttendanceSchedule';
import TakeAttendancePage from '@/pages/AttendanceManagement/_components/TakeAttendance';
import UpdateAttendancePage from '@/pages/AttendanceManagement/_components/UpdateAttendance';
import AttendanceHistoryPage from '@/pages/AttendanceManagement/_components/AttendanceHistory';
import ClassDetailPage from '@/pages/ClassManagement/ClassDetail';

const publicRoutes: PublicRoute[] = [
  { path: configRoutes.home, component: Home, layout: HomePageLayout },
  // { path: configRoutes.forgetPassword, component: ForgetPassword, layout: AuthLayout },
  {
    path: configError.NotFound,
    component: NotFound
  },
  {
    path: configError.UnAuthorize,
    component: Authorize
  },
  {
    path: configError.Network,
    component: Network
  }
];

const privateRoutes: PrivateRoute[] = [
  {
    path: configRoutes.profile,
    component: ProfileManagement,
    layout: SystemLayout,
    allowedRoles: [
      'SUPER_ADMIN',
      'SCHOOL_ADMIN',
      'HOMEROOM_TEACHER',
      'ACTIVITY_MANAGER',
      'SUBJECT_TEACHER',
      'ATTENDANCE_STUDENT',
      'NORMAL_STUDENT'
    ],
    isAuthenticated: true
  },
  // Super Admin
  {
    path: configRoutes.DashBoardPage,
    component: BaseSuperAdmin,
    layout: SystemLayout,
    allowedRoles: ['SUPER_ADMIN', 'SCHOOL_ADMIN'],
    isAuthenticated: true
  },
  {
    path: configRoutes.RoleManagementPage,
    component: PermissionManagement,
    layout: SystemLayout,
    allowedRoles: ['SUPER_ADMIN'],
    isAuthenticated: true
  },
  {
    path: configRoutes.AccountManagementPage,
    component: AccountManagementPage,
    layout: SystemLayout,
    allowedRoles: ['SUPER_ADMIN', 'SCHOOL_ADMIN'],
    isAuthenticated: true
  },

  // School Admin
  {
    path: configRoutes.SubjectManagementPage,
    component: SubjectManagementPage,
    layout: SystemLayout,
    allowedRoles: ['SCHOOL_ADMIN'],
    isAuthenticated: true
  },
  {
    path: configRoutes.ScheduleManagementPage,
    component: ScheduleManagementPage,
    layout: SystemLayout,
    allowedRoles: ['SCHOOL_ADMIN', 'ATTENDANCE_STUDENT', 'NORMAL_STUDENT'],
    isAuthenticated: true
  },
  {
    path: configRoutes.ScheduleTeacherManagementPage,
    component: ScheduleTeacherManagementPage,
    layout: SystemLayout,
    allowedRoles: ['HOMEROOM_TEACHER', 'ACTIVITY_MANAGER', 'SUBJECT_TEACHER'],
    isAuthenticated: true
  },
  {
    path: configRoutes.ClassManagementPage,
    component: ClassManagementPage,
    layout: SystemLayout,
    allowedRoles: [
      'SCHOOL_ADMIN',
      'ACTIVITY_MANAGER',
      'HOMEROOM_TEACHER',
      'SUBJECT_TEACHER',
      'NORMAL_STUDENT',
      'ATTENDANCE_STUDENT'
    ],
    isAuthenticated: true
  },
  {
    path: configRoutes.SchoolManagementPage,
    component: SchoolManagementPage,
    layout: SystemLayout,
    allowedRoles: ['SUPER_ADMIN'],
    isAuthenticated: true
  },
  ///////////////////////////////////////
  {
    path: configRoutes.AttendanceSchedule,
    component: AttendanceSchedule,
    layout: SystemLayout,
    allowedRoles: ['ATTENDANCE_STUDENT', 'HOMEROOM_TEACHER'],
    isAuthenticated: true
  },
  {
    path: configRoutes.TakeAttendance,
    component: TakeAttendancePage,
    layout: SystemLayout,
    allowedRoles: ['ATTENDANCE_STUDENT', 'HOMEROOM_TEACHER'],
    isAuthenticated: true
  },
  {
    path: configRoutes.UpdateAttendance,
    component: UpdateAttendancePage,
    layout: SystemLayout,
    allowedRoles: ['ATTENDANCE_STUDENT', 'HOMEROOM_TEACHER'],
    isAuthenticated: true
  },
  {
    path: configRoutes.HistoryAttendancePage,
    component: AttendanceHistoryPage,
    layout: SystemLayout,
    allowedRoles: ['HOMEROOM_TEACHER', 'ATTENDANCE_STUDENT', 'NORMAL_STUDENT'],
    isAuthenticated: true
  },

  {
    path: configRoutes.ClassDetailPage,
    component: ClassDetailPage,
    layout: SystemLayout,
    allowedRoles: ['SCHOOL_ADMIN', 'ACTIVITY_MANAGER', 'HOMEROOM_TEACHER'],
    isAuthenticated: true
  },
  {
    path: configRoutes.ViewClassDetailPage,
    component: ClassDetailPage,
    layout: SystemLayout,
    allowedRoles: ['NORMAL_STUDENT', 'ATTENDANCE_STUDENT'],
    isAuthenticated: true
  }
];

export { publicRoutes, privateRoutes };
