import { configRoutes } from '@/constants/routes';
import { SiderItem } from '../type';
import { AiFillSchedule } from 'react-icons/ai';
import { FaListCheck } from 'react-icons/fa6';
import { GiTeacher } from 'react-icons/gi';

const NormalStudentNavBar = (): SiderItem[] => [
  {
    name: 'Thời khóa biểu',
    link: configRoutes.ScheduleManagementPage,
    icon: <AiFillSchedule />
  },
  {
    name: 'Lịch sử điểm danh',
    link: configRoutes.HistoryAttendancePage,
    icon: <FaListCheck />
  },
  {
    name: 'Xem chi tiết lớp',
    link: configRoutes.ClassManagementPage,
    icon: <GiTeacher />
  }
];

export default NormalStudentNavBar;
