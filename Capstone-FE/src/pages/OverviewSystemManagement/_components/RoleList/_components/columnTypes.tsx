import { RoleRes } from '@/services/system';
import { TableColumnsType } from 'antd';

export const roleColumns: TableColumnsType<RoleRes> = [
  {
    title: 'STT',
    dataIndex: '',
    key: 'STT',
    render: (_: any, __: any, index: number) => <span>{index + 1}</span>
  },
  {
    title: 'Tên vai trò',
    dataIndex: 'roleName'
  },
  {
    title: 'Mã vai trò',
    dataIndex: 'roleCode'
  }
];
