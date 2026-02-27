import { useGetInfo } from '@/hooks/info/useGetInfo';
import { Card } from 'antd';
import SchoolManagement from './_components';

const SchoolManagementPage = () => {
  const { getRole } = useGetInfo();
  return (
    <>
      <Card>
        {(getRole() === 'SUPER_ADMIN') && (
          <SchoolManagement />
        )}
      </Card>
    </>
  );
};

export default SchoolManagementPage;
