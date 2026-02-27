import { MdDashboard } from 'react-icons/md';

import { configRoutes } from '@/constants/routes';
import { SiderItem } from '../type';
import { IoPeopleSharp } from 'react-icons/io5';
import { AiFillSchedule } from 'react-icons/ai';
import { FaBookOpen } from 'react-icons/fa6';
import { GiTeacher } from 'react-icons/gi';

const AdminNavBar = (): SiderItem[] => [
  {
    name: 'Bảng điều khiển',
    link: configRoutes.DashBoardPage,
    icon: <MdDashboard />
  },
  {
    name: 'Quản lý tài khoản',
    link: configRoutes.AccountManagementPage,
    icon: <IoPeopleSharp />
  },
  {
    name: 'Quản lý môn học',
    link: configRoutes.SubjectManagementPage,
    icon: <FaBookOpen />
  },
  {
    name: 'Quản lý thời khóa biểu',
    link: configRoutes.ScheduleManagementPage,
    icon: <AiFillSchedule />
  },
  {
    name: 'Quản lý lớp học',
    link: configRoutes.ClassManagementPage,
    icon: <GiTeacher />
  }
];

export default AdminNavBar;
