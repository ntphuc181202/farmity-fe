import FarmityAvatarInTable from '@/components/FarmityAvatarInTable';
import { AdminListRes } from '@/services/account';
import { EditOutlined, EllipsisOutlined } from '@ant-design/icons';
import { Avatar, Button, Dropdown, MenuProps, Space, TableColumnsType, Tag } from 'antd';
import { FaTools } from 'react-icons/fa';
import { MdOutlineSecurity } from 'react-icons/md';
import { GrUpdate } from 'react-icons/gr';
import { RiDeleteBin7Fill } from 'react-icons/ri';

export type AdminColumnsType = {
  onUpdate: (accountId: string) => void;
  onChangePassword: (accountId: string) => void;
  onChangeStatus: (accountId: string) => void;
  onDelete: (accountId: string) => void;
} & AdminListRes;

export const AdminColumns: TableColumnsType<AdminColumnsType> = [
  {
    title: 'STT',
    dataIndex: '',
    key: 'STT',
    render: (_: any, __: any, index: number) => <span>{index + 1}</span>
  },
  {
    title: 'Ảnh đại diện',
    dataIndex: 'avatarUrl',
    key: 'avatar',
    render: (_: any, record: AdminListRes) => (
      <FarmityAvatarInTable
        src={record.image}
        alt={record.fullName}
      />
    )
  },
  {
    title: 'Họ và tên',
    dataIndex: 'fullName',
    key: 'fullName'
  },
  {
    title: 'Tên đăng nhập',
    dataIndex: 'username',
    key: 'username'
  },
  {
    title: 'Email',
    dataIndex: 'email',
    key: 'email'
  },
  {
    title: 'Số điện thoại',
    dataIndex: 'phone',
    key: 'phone'
  },
  {
    title: 'Trạng thái',
    dataIndex: '',
    key: 'Status',
    render: (_: any, record: AdminListRes) => (
      <>
        {record.statusName ? (
          <Tag
            color='blue'
            key={record.statusId}
          >
            {record.statusName}
          </Tag>
        ) : (
          <Tag
            color='red'
            key={record.statusId}
          >
            {'Chưa có trạng thái'}
          </Tag>
        )}
      </>
    )
  },
  {
    title: '',
    dataIndex: 'operation',
    fixed: 'right',
    align: 'right',
    render: (_, record: AdminColumnsType) => {
      const renderItems = (
        id: string,
        onUpdate: (id: string) => void,
        onChangePassword: (id: string) => void,
        onChangeStatus: (id: string) => void,
        onDelete: (id: string) => void
      ): MenuProps['items'] => {
        return [
          {
            label: (
              <a
                onClick={() => {
                  onUpdate?.(id);
                }}
              >
                <Space>
                  <GrUpdate />
                  Cập nhật
                </Space>
              </a>
            ),
            key: '0'
          },
          {
            label: (
              <a
                onClick={() => {
                  onChangePassword?.(id);
                }}
              >
                <Space>
                  <MdOutlineSecurity />
                  Đổi mật khẩu
                </Space>
              </a>
            ),
            key: '1'
          },
          {
            label: (
              <a
                onClick={() => {
                  onChangeStatus?.(id);
                }}
              >
                <Space>
                  <FaTools />
                  Đổi trạng thái
                </Space>
              </a>
            ),
            key: '2'
          },
          {
            type: 'divider'
          },
          {
            label: (
              <a
                onClick={() => {
                  onDelete?.(id);
                }}
              >
                <Space>
                  <RiDeleteBin7Fill />
                  Xóa
                </Space>
              </a>
            ),
            key: '3'
          }
        ];
      };
      return (
        <>
          <Dropdown
            menu={{
              items: renderItems(
                record.accountId,
                record.onUpdate!,
                record.onChangePassword!,
                record.onChangeStatus!,
                record.onDelete!
              )
            }}
          >
            <a onClick={e => e.preventDefault()}>
              <Space>
                <Button
                  type='text'
                  icon={<EllipsisOutlined />}
                ></Button>
              </Space>
            </a>
          </Dropdown>
        </>
      );
    }
  }
];
