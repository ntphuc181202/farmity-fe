import { configRoutes } from '@/constants/routes';
import { IoPeopleSharp } from 'react-icons/io5';
import { MdAdminPanelSettings, MdDashboard } from 'react-icons/md';

import { SiderItem } from '../type';
import { GiTeacher } from 'react-icons/gi';
import { FaHome } from 'react-icons/fa';
import { AiFillSchedule } from 'react-icons/ai';

const HomeroomTeacherNavBar = (): SiderItem[] => [
  {
    name: 'Thời khóa biểu',
    link: configRoutes.ScheduleTeacherManagementPage,
    icon: <AiFillSchedule />
  },
  {
    name: 'Quản lý lớp chủ nhiệm',
    link: configRoutes.HomeroomManagementPage,
    icon: <FaHome />
  },
  {
    name: 'Điểm danh',
    link: configRoutes.AttendanceSchedule,
    icon: <IoPeopleSharp />
  },
  {
    name: 'Danh sách lớp học',
    link: configRoutes.ClassManagementPage,
    icon: <GiTeacher />
  }
];

export default HomeroomTeacherNavBar;
