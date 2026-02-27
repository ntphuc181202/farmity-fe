import FarmityAvatarInTable from '@/components/FarmityAvatarInTable';
import { AdminListRes } from '@/services/account';
import { EditOutlined, EllipsisOutlined } from '@ant-design/icons';
import { Avatar, Button, Dropdown, MenuProps, Space, TableColumnsType, Tag } from 'antd';
import { FaTools } from 'react-icons/fa';
import {
  MdDelete,
  MdOutlineAssignmentLate,
  MdOutlineAssignmentReturn,
  MdOutlineSecurity
} from 'react-icons/md';
import { GrUpdate } from 'react-icons/gr';
import { ClassListRes } from '@/services/class';

export type ClassListColumnType = {
  onUpdate: (accountId: string) => void;
  onDelete: (accountId: string) => void;
  onAssign: (classId: string, academicYearId: string) => void;
  onUnAssign: (teacherClassId: string) => void;
} & ClassListRes;

export const ClassListColumns: TableColumnsType<ClassListColumnType> = [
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
    title: 'Khối',
    dataIndex: 'gradeName',
    key: 'gradeName'
  },
  {
    title: 'Số lượng học sinh',
    dataIndex: 'numberOfStudents',
    key: 'numberOfStudents',
    render: (_, record: ClassListColumnType) => {
      return (
        <>{record.numberOfStudents ? record.numberOfStudents : 'Chưa có số liệu'} </>
      );
    }
  },
  {
    title: 'Giáo viên chủ nhiệm',
    dataIndex: 'homeRoomTeacherName',
    key: 'homeRoomTeacherName',
    render: (_, record: ClassListColumnType) => {
      return (
        <>
          {record.homeRoomTeacherName ? record.homeRoomTeacherName : 'Chưa có chủ nhiệm'}{' '}
        </>
      );
    }
  },
  {
    title: '',
    dataIndex: 'operation',
    fixed: 'right',
    align: 'right',
    render: (_, record: ClassListColumnType) => {
      const renderItems = (): MenuProps['items'] => [
        {
          label: (
            <a onClick={() => record.onUpdate(record.classId)}>
              <Space>
                <GrUpdate />
                Cập nhật
              </Space>
            </a>
          ),
          key: '0'
        },
        {
          label: record.teacherClassID ? (
            <a onClick={() => record.onUnAssign?.(record.teacherClassID!)}>
              <Space>
                <MdOutlineAssignmentLate />
                Miễn nhiệm
              </Space>
            </a>
          ) : (
            <a onClick={() => record.onAssign(record.classId, record.academicYearId)}>
              <Space>
                <MdOutlineAssignmentReturn />
                Bổ nhiệm
              </Space>
            </a>
          ),
          key: '1'
        },
        {
          label: (
            <a onClick={() => record.onDelete(record.classId)}>
              <Space>
                <MdDelete />
                Xoá
              </Space>
            </a>
          ),
          key: '2'
        }
      ];

      return (
        <Dropdown menu={{ items: renderItems() }}>
          <a onClick={e => e.preventDefault()}>
            <Space>
              <Button
                type='text'
                icon={<EllipsisOutlined />}
              ></Button>
            </Space>
          </a>
        </Dropdown>
      );
    }
  }
];
