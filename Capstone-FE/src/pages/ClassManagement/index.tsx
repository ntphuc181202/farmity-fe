import { useGetInfo } from '@/hooks/info/useGetInfo';
import { Card } from 'antd';
import { hasRole } from '@/permission/Permissions';
import ClassManagement from './Main';
import { useGetAllSessionsQuery } from '@/services/schedule';

const ClassManagementPage = () => {
  const a = useGetAllSessionsQuery(null);

  console.log(a);
  return (
    <>
      <Card>
        {hasRole(
          'SCHOOL_ADMIN',
          'HOMEROOM_TEACHER',
          'NORMAL_STUDENT',
          'ATTENDANCE_STUDENT'
        ) && <ClassManagement />}
      </Card>
    </>
  );
};

export default ClassManagementPage;
