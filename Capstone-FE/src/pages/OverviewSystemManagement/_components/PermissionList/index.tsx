import { Paper } from '@mui/material';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { Button, Table } from 'antd';
import { useEffect, useState } from 'react';
import { AddRoleForm } from './add';

import moment from 'moment';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import { SystemHooks } from '@/hooks/system';
import { PermissionColumns } from './_components/columnTypes';
import { PlusOutlined } from '@ant-design/icons';

const localizer = momentLocalizer(moment);

const columns: GridColDef[] = [
  { field: 'permissionCode', headerName: 'Tên quyền', flex: 2 },
  { field: 'permissionName', headerName: 'Code quyền', flex: 3 }
];

const paginationModel = { page: 0, pageSize: 10 };

const PermissionList = () => {
  const { permissions, permissionRefetch } = SystemHooks();

  const [AddPermissionState, setAddPermissionState] = useState<boolean>(false);

  // const handleSelect = ({ start: any, end: any }) => {
  //   const title = window.prompt('New Event name');
  //   if (title)
  //     setEventsData([
  //       ...eventsData,
  //       {
  //         start,
  //         end,
  //         title
  //       }
  //     ]);
  // };

  return (
    <>
      <div className='d-flex justify-content-end mb-3'>
        <Button
          type='primary'
          icon={<PlusOutlined />}
          onClick={() => setAddPermissionState(true)}
        >
          Thêm Quyền
        </Button>
        <AddRoleForm
          open={AddPermissionState}
          onClose={() => setAddPermissionState(false)}
          onReload={() => permissionRefetch()}
        />
      </div>
      <Table
        dataSource={permissions}
        columns={PermissionColumns}
        // pagination={{ pageSize: 10 }}
        scroll={{ x: 'max-content', y: 400 }}
      />
    </>
  );
};

export default PermissionList;
