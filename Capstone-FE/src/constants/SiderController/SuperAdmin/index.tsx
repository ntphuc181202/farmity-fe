import { configRoutes } from '@/constants/routes';
import { IoPeopleSharp } from 'react-icons/io5';
import { MdAdminPanelSettings, MdDashboard } from 'react-icons/md';

import { SiderItem } from '../type';
import { FaSchool } from 'react-icons/fa';

const SuperAdminNavBar = (): SiderItem[] => [
  {
    name: 'Bảng điều khiển',
    link: configRoutes.DashBoardPage,
    icon: <MdDashboard />
  },
  {
    name: 'Quản lý hệ thống',
    link: configRoutes.RoleManagementPage,
    icon: <MdAdminPanelSettings />
  },
  {
    name: 'Quản lý trường học',
    link: configRoutes.SchoolManagementPage,
    icon: <FaSchool />
  },
  {
    name: 'Quản lý tài khoản',
    link: configRoutes.AccountManagementPage,
    icon: <IoPeopleSharp />
  }
];

export default SuperAdminNavBar;
