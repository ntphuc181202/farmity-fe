import { TableColumnsType, Tag } from 'antd';
import { AttendanceHistoryResponse } from '@/services/attendance';
import Dayjs from 'dayjs';

export const AttendanceHistoryColumns: TableColumnsType<AttendanceHistoryResponse> = [
  {
    title: 'STT',
    dataIndex: '',
    key: 'STT',
    render: (_: any, __: any, index: number) => <span>{index + 1}</span>
  },
  {
    title: 'Ngày điểm danh',
    dataIndex: 'dateAttendance',
    width: 200,
    align: 'center',
    render: (record: AttendanceHistoryResponse) => {
      return <>{Dayjs(record.dateAttendance).format('DD-MM-YYYY')}</>;
    }
  },
  {
    title: 'Buổi',
    dataIndex: 'periodName',
    width: 120
  },
  {
    title: 'Thứ',
    dataIndex: 'dayOfWeek',
    width: 100
  },

  {
    title: 'Học sinh phụ trách',
    dataIndex: 'accountAttendanceName',
    width: 250
  },
  {
    title: 'Giáo viên phụ trách',
    dataIndex: 'teacherCharge',
    width: 250
  },
  {
    title: 'Trạng thái điểm danh',
    dataIndex: 'statusName',
    width: 200,
    render: (statusName: string) => {
      let color = '#03a65a';
      if (statusName.includes('Vắng không phép')) color = '#f64b3c';
      else if (statusName.includes('Vắng có phép')) color = '#ef8d32';
      return <Tag color={color}>{statusName}</Tag>;
    }
  },
  {
    title: 'Lý do vắng',
    dataIndex: 'reasonName',
    width: 250
  },
  {
    title: 'Mô tả',
    dataIndex: 'description',
    width: 300
  }
];
