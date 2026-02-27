import { useGetInfo } from '@/hooks/info/useGetInfo';
import { Card } from 'antd';
import SuperAdminAccountManagement from './_components/Main';
import { hasRole } from '@/permission/Permissions';

const AccountManagementPage = () => {
  const { getRole } = useGetInfo();
  return (
    <>
      <Card>
        {(hasRole('SUPER_ADMIN') || hasRole('SCHOOL_ADMIN')) && (
          <SuperAdminAccountManagement />
        )}
      </Card>
    </>
  );
};

export default AccountManagementPage;
