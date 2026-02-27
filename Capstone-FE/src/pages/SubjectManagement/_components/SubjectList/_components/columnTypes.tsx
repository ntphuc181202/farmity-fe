import FarmityAvatarInTable from '@/components/FarmityAvatarInTable';
import { AdminListRes } from '@/services/account';
import { EditOutlined, EllipsisOutlined } from '@ant-design/icons';
import { Avatar, Button, Dropdown, MenuProps, Space, TableColumnsType, Tag } from 'antd';
import { FaTools } from 'react-icons/fa';
import { MdDelete, MdOutlineSecurity } from 'react-icons/md';
import { GrUpdate } from 'react-icons/gr';
import { SubjectListRes } from '@/services/class';

export type SubjectColumnsType = {
  onUpdate: (accountId: string) => void;
  onDelete: (accountId: string) => void;
} & SubjectListRes;

export const SubjectColumns: TableColumnsType<SubjectColumnsType> = [
  {
    title: 'STT',
    dataIndex: '',
    key: 'STT',
    render: (_: any, __: any, index: number) => <span>{index + 1}</span>
  },
  {
    title: 'Tên môn học',
    dataIndex: 'subjectName',
    key: 'subjectName'
  },
  {
    title: 'Mã môn học',
    dataIndex: 'subjectCode',
    key: 'subjectCode',
    render: (_: any, record: SubjectListRes, index) => (
      <>
        {record.subjectCode.map((code, index) => (
          <Tag
            color='blue'
            key={'subjectCode' + index}
          >
            {code}
          </Tag>
        ))}
      </>
    )
  },
  {
    title: 'Loại môn học',
    dataIndex: '',
    key: '',
    render: (_: any, record: SubjectListRes, index) => (
      <>
        {record.subjectType ? (
          <Tag
            color='blue'
            key={'subjectType' + index}
          >
            {'Có tính điểm'}
          </Tag>
        ) : (
          <Tag
            color='red'
            key={'subjectType' + index}
          >
            {'Không tính điểm'}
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
    render: (_, record: SubjectColumnsType) => {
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
            label: (
              <a
                onClick={() => {
                  onDelete?.(id);
                }}
              >
                <Space>
                  <MdDelete />
                  Xoá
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
              items: renderItems(record.subjectId, record.onUpdate!, record.onDelete!)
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
