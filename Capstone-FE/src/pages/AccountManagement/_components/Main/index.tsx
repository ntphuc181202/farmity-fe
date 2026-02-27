import FarmityTabs, { Tab } from '@/components/FarmityTabs';
import AdminList from '../AdminList';
import TeacherList from '../TeacherList';
import StudentList from '../StudentList';
import { hasRole } from '@/permission/Permissions';

const SuperAdminAccountManagement = () => {
  const items: Tab[] = [
    ...(hasRole('SUPER_ADMIN')
      ? [
          {
            label: 'Quản trị viên',
            key: 'quan-tri-vien',
            children: <AdminList />
          }
        ]
      : []),
    ...(hasRole('SUPER_ADMIN', 'SCHOOL_ADMIN')
      ? [
          {
            label: 'Giáo viên',
            key: 'giao-vien',
            children: <TeacherList />
          },
          {
            label: 'Học sinh',
            key: 'hoc-sinh',
            children: <StudentList />
          }
        ]
      : [])
  ];

  return (
    <>
      <FarmityTabs items={items} />
    </>
  );
};

export default SuperAdminAccountManagement;
