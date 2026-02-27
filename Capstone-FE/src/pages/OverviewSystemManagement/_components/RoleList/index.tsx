import { Table } from 'antd';
import { roleColumns } from './_components/columnTypes';
import { SystemHooks } from '@/hooks/system';

const getRoleColor = (roleCode: any) => {
  switch (roleCode) {
    case 'SUPER_ADMIN':
      return 'magenta';
    case 'ADMIN':
      return 'volcano';
    case 'HOME_ROOM_TEACHER':
      return 'gold';
    case 'SUBJECT_TEACHER':
      return 'lime';
    case 'STUDENT':
      return 'cyan';
    case 'ATTENDANCE_STUDENT':
      return 'geekblue';
    default:
      return 'pink';
  }
};

const RoleList = () => {
  const { roleList } = SystemHooks();

  return (
    <Table
      dataSource={roleList}
      columns={roleColumns}
      rowKey={record => record.id}
      locale={{
        emptyText: 'No data available'
      }}
      pagination={{
        pageSize: 10,
        hideOnSinglePage: true
      }}
    />
  );
};

export default RoleList;
