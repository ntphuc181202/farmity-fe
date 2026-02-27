import { Card } from 'antd';
import MainScheduleManagement from './_components/Main';
import { useGetInfo } from '@/hooks/info/useGetInfo';

const ScheduleTeacherManagement = () => {
    const { getRole } = useGetInfo();
  return (
    <>
      <Card>
      {(getRole() === 'SCHOOL_ADMIN' || getRole() === 'ACTIVITY_MANAGER' || getRole() === 'HOMEROOM_TEACHER' || getRole() === 'SUBJECT_TEACHER') && (
          <MainScheduleManagement />
        )}
      </Card>
    </>
  );
};

export default ScheduleTeacherManagement;
