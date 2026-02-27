import { configRoutes } from '@/constants/routes';
import { MdAdminPanelSettings, MdDashboard } from 'react-icons/md';

import { SiderItem } from '../type';
import { AiFillSchedule } from 'react-icons/ai';
import { GiTeacher } from 'react-icons/gi';

const SubjectTeacherNavBar = (): SiderItem[] => [
  {
    name: 'Thời khóa biểu',
    link: configRoutes.ScheduleTeacherManagementPage,
    icon: <AiFillSchedule />
  },
  {
    name: 'Danh sách lớp học',
    link: configRoutes.ClassManagementPage,
    icon: <GiTeacher />
  }
];

export default SubjectTeacherNavBar;
