import FarmityAvatarInTable from '@/components/FarmityAvatarInTable';
import { StudentListRes } from '@/services/account';
import { EllipsisOutlined } from '@ant-design/icons';
import { Button, Dropdown, MenuProps, Space, TableColumnsType, Tag } from 'antd';
import { FaExchangeAlt, FaTools } from 'react-icons/fa';
import { GrUpdate } from 'react-icons/gr';
import { MdOutlineSecurity } from 'react-icons/md';
import { RiDeleteBin7Fill } from 'react-icons/ri';

export type StudentColumnsType = {
  onUpdate: (accountId: string) => void;
  // onChangePassword: (accountId: string) => void;
  // onChangeStatus: (accountId: string) => void;
  onTransfer: (accountId: string) => void;
  // onDelete: (accountId: string) => void;
} & StudentListRes;

export const StudentColumns: TableColumnsType<StudentColumnsType> = [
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
    render: (_: any, record: StudentListRes) => (
      <FarmityAvatarInTable
        src={record.image}
        alt={record.fullName}
      />
    )
  },
  {
    title: 'Họ và tên',
    dataIndex: 'fullName'
  },
  {
    title: 'Tên đăng nhập',
    dataIndex: 'username'
  },
  {
    title: 'Vai trò',
    dataIndex: 'roleNames',
    key: 'roleNames',
    render: (_: any, record: StudentListRes) => (
      <>
        {record.roleNames?.map((role, index) => (
          <Tag
            color='blue'
            key={index}
          >
            {role}
          </Tag>
        ))}
      </>
    )
  },
  {
    title: 'Trạng thái',
    dataIndex: '',
    key: 'Status',
    render: (_: any, record: StudentListRes, index) => (
      <>
        {record.accountStatus ? (
          <Tag
            color='blue'
            key={`status-${index}`}
          >
            {record.accountStatus}
          </Tag>
        ) : (
          <Tag
            color='red'
            key={`status-${index}`}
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
    key: 'operation',
    fixed: 'right',
    align: 'right',
    render: (_, record: StudentColumnsType) => {
      const renderItems = (
        id: string,
        onUpdate: (id: string) => void,
        onTransfer: (id: string) => void
        // onChangePassword: (id: string) => void,
        // onChangeStatus: (id: string) => void,
        // onDelete: (id: string) => void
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
                  onTransfer?.(id);
                }}
              >
                <Space>
                  <FaExchangeAlt />
                  Chuyển lớp
                </Space>
              </a>
            ),
            key: '1'
          }
          // {
          //   label: (
          //     <a
          //       onClick={() => {
          //         onChangePassword?.(id);
          //       }}
          //     >
          //       <Space>
          //         <MdOutlineSecurity />
          //         Đổi mật khẩu
          //       </Space>
          //     </a>
          //   ),
          //   key: '2'
          // },
          // {
          //   label: (
          //     <a
          //       onClick={() => {
          //         onChangeStatus?.(id);
          //       }}
          //     >
          //       <Space>
          //         <FaTools />
          //         Đổi trạng thái
          //       </Space>
          //     </a>
          //   ),
          //   key: '3'
          // },
          // {
          //   type: 'divider'
          // },
          // {
          //   label: (
          //     <a
          //       onClick={() => {
          //         onDelete?.(id);
          //       }}
          //     >
          //       <Space>
          //         <RiDeleteBin7Fill />
          //         Xóa
          //       </Space>
          //     </a>
          //   ),
          //   key: '4'
          // }
        ];
      };
      return (
        <>
          <Dropdown
            menu={{
              items: renderItems(
                record.accountId,
                record.onUpdate!,
                record.onTransfer!
                // record.onChangePassword!,
                // record.onChangeStatus!,
                // record.onDelete!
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
