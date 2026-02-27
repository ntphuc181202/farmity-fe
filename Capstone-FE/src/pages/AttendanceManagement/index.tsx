import { useGetInfo } from '@/hooks/info/useGetInfo';
import { Card } from 'antd';
import AttendanceManagement from './_components/Main';

const AttendanceManagementPage = () => {
  const { getRole } = useGetInfo();
  return (
    <>
      <Card>
        {(getRole() === 'HOMEROOM_TEACHER' || getRole() === 'ATTENDANCE_STUDENT') && (
          <AttendanceManagement />
        )}
      </Card>
    </>
  );
};

export default AttendanceManagementPage;
