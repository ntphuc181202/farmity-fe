import { PermissionRes } from '@/services/system';
import { TableColumnsType } from 'antd';

export const PermissionColumns: TableColumnsType<PermissionRes> = [
  {
    title: 'STT',
    dataIndex: '',
    key: 'STT',
    render: (_: any, __: any, index: number) => <span>{index + 1}</span>
  },
  {
    title: 'Tên quyền',
    dataIndex: 'permissionName'
  },
  {
    title: 'Mã quyền',
    dataIndex: 'permissionCode'
  }
];
