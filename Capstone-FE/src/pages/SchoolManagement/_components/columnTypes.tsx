import { EllipsisOutlined } from '@ant-design/icons';
import { Button, Dropdown, MenuProps, Space, TableColumnsType } from 'antd';
import { GrUpdate } from 'react-icons/gr';
import { SchoolListResponse } from '@/services/school';
import { RiDeleteBin7Fill } from 'react-icons/ri';

export type SchoolColumnsType = {
  onUpdate: (schoolId: string) => void;
  onDelete: (schoolId: string) => void;
} & SchoolListResponse;

export const SchoolColumns: TableColumnsType<SchoolColumnsType> = [
  {
    title: 'STT',
    dataIndex: '',
    key: 'STT',
    render: (_: any, __: any, index: number) => <span>{index + 1}</span>
  },
  {
    title: 'Tên trường học',
    dataIndex: 'schoolName',
    key: 'schoolName'
  },
  {
    title: 'Mã trường học',
    dataIndex: 'schoolCode',
    key: 'schoolCode'
  },
  {
    title: 'Email',
    dataIndex: 'email',
    key: 'email'
  },
  {
    title: 'Số điện thoại',
    dataIndex: 'hotline',
    key: 'hotline'
  },
  {
    title: '',
    dataIndex: 'operation',
    fixed: 'right',
    align: 'right',
    render: (_, record: SchoolColumnsType) => {
      const renderItems = (
        id: string,
        onUpdate: (id: string) => void,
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
            key: '1'
          }
        ];
      };
      return (
        <>
          <Dropdown
            menu={{
              items: renderItems(record.schoolId, record.onUpdate!, record.onDelete!)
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
