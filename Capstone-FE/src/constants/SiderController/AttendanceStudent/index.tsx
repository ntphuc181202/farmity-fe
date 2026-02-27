import { configRoutes } from '@/constants/routes';
import { IoPeopleSharp } from 'react-icons/io5';

import { SiderItem } from '../type';
import { FaListCheck } from 'react-icons/fa6';
import { AiFillSchedule } from 'react-icons/ai';
import { GiTeacher } from 'react-icons/gi';

const AttendanceStudentNavBar = (): SiderItem[] => [
  {
    name: 'Thời khóa biểu',
    link: configRoutes.ScheduleManagementPage,
    icon: <AiFillSchedule />
  },
  {
    name: 'Lịch điểm danh',
    link: configRoutes.AttendanceSchedule,
    icon: <FaListCheck />
  },
  {
    name: 'Lịch sử điểm danh',
    link: configRoutes.HistoryAttendancePage,
    icon: <IoPeopleSharp />
  },
  {
    name: 'Xem chi tiết lớp',
    link: configRoutes.ClassManagementPage,
    icon: <GiTeacher />
  }
];

export default AttendanceStudentNavBar;
