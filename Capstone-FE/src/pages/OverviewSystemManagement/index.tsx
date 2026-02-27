import { useGetInfo } from '@/hooks/info/useGetInfo';
import { Card, Tabs } from 'antd';
import SuperAdminPermission from './_components/Main';

const PermissionManagement = () => {
  const { getRole } = useGetInfo();
  return (
    <>
      <Card>{getRole() === 'SUPER_ADMIN' && <SuperAdminPermission />}</Card>
    </>
  );
};

export default PermissionManagement;
