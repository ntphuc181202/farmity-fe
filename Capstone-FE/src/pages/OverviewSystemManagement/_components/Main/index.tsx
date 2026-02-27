import FarmityTabs, { Tab } from '@/components/FarmityTabs';
import RoleList from '../RoleList';
import PermissionList from '../PermissionList';

const items: Tab[] = [
  {
    label: 'Vai trò',
    key: 'vai-tro',
    children: <RoleList />
  },
  {
    label: 'Quyền',
    key: 'quyen',
    children: <PermissionList />
  }
];

const SuperAdminPermission = () => {
  return (
    <>
      <FarmityTabs items={items} />
    </>
  );
};

export default SuperAdminPermission;
