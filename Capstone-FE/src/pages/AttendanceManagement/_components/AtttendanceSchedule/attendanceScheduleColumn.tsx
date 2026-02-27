import FarmityAvatarInTable from '@/components/FarmityAvatarInTable';
import { AdminListRes } from '@/services/account';
import { EditOutlined, EllipsisOutlined } from '@ant-design/icons';
import { Avatar, Button, Dropdown, MenuProps, Space, TableColumnsType, Tag } from 'antd';
import { FaEdit, FaRegCalendarCheck, FaTools } from 'react-icons/fa';
import {
  MdDelete,
  MdOutlineAssignmentLate,
  MdOutlineAssignmentReturn,
  MdOutlineSecurity
} from 'react-icons/md';
import { LuListTodo } from 'react-icons/lu';
import { GrUpdate } from 'react-icons/gr';
import { ClassListRes } from '@/services/class';
import { AttendanceScheduleResponse } from '@/services/attendance';
import Dayjs from 'dayjs';

export type AttendanceScheduleType = {
  onTakeAttenDance: (scheduleDetailID: string) => void;
  onUpdateAttendance: (attendanceScheduleID: string) => void;
} & AttendanceScheduleResponse;

export const AttendanceSchedulesColumns: TableColumnsType<AttendanceScheduleType> = [
  {
    title: 'STT',
    dataIndex: '',
    key: 'STT',
    render: (_: any, __: any, index: number) => <span>{index + 1}</span>
  },
  {
    title: 'Tên lớp',
    dataIndex: 'className',
    key: 'className'
  },
  {
    title: 'Buổi',
    dataIndex: 'periodName',
    key: 'periodName'
  },
  {
    title: 'Thứ',
    dataIndex: 'dayOfWeek',
    key: 'dayOfWeek',
    align: 'center',
    render: (dayOfWeek: number) => dayOfWeekMapping[dayOfWeek] || ''
  },
  {
    title: 'Ngày điểm danh',
    dataIndex: '',
    key: '',
    align: 'center',
    render: (record: AttendanceScheduleResponse) => {
      return <>{Dayjs(record.attendanceTime).format('DD-MM-YYYY')}</>;
    }
  },

  {
    title: 'Trạng thái điểm danh',
    dataIndex: 'isAttendance',
    key: 'isAttendance',
    render: (_, record: AttendanceScheduleType) => {
      return record.isAttendance ? (
        <Tag color='green'>Đã điểm danh</Tag>
      ) : (
        <Tag color='blue'>Chưa điểm danh</Tag>
      );
    }
  },
  {
    title: '',
    dataIndex: 'operation',
    fixed: 'right',
    align: 'right',
    render: (_, record: AttendanceScheduleType) => {
      const renderItems = (): MenuProps['items'] => {
        if (!record.isAttendance) {
          // Nếu chưa điểm danh, chỉ hiển thị tùy chọn "Điểm danh"
          return [
            {
              label: (
                <a onClick={() => record.onTakeAttenDance?.(record.scheduleDetailID!)}>
                  <Space className='d-flex align-items-center'>
                    <FaRegCalendarCheck />
                    <span> Điểm danh</span>
                  </Space>
                </a>
              ),
              key: '0'
            }
          ];
        } else {
          // Nếu đã điểm danh, hiển thị cả "Xem điểm danh" và "Cập nhật điểm danh"
          return [
            {
              label: (
                <a
                  onClick={() => record.onUpdateAttendance(record.attendanceScheduleID!)}
                >
                  <Space className='d-flex align-items-center'>
                    <FaEdit />
                    <span> Cập nhật điểm danh</span>
                  </Space>
                </a>
              ),
              key: '0'
            }
          ];
        }
      };

      return (
        <Dropdown menu={{ items: renderItems() }}>
          <a onClick={e => e.preventDefault()}>
            <Space>
              <Button
                type='text'
                icon={<EllipsisOutlined />}
              />
            </Space>
          </a>
        </Dropdown>
      );
    }
  }
];

const dayOfWeekMapping: Record<number, string> = {
  1: 'Thứ 2',
  2: 'Thứ 3',
  3: 'Thứ 4',
  4: 'Thứ 5',
  5: 'Thứ 6',
  6: 'Thứ 7',
  7: 'CN'
};
