import { AcademicHooks } from '@/hooks/academic';
import { useGetInfo } from '@/hooks/info/useGetInfo';
import { SystemHooks } from '@/hooks/system';
import { AcademicYears } from '@/services/academic';
import { generateUsername } from '@/utils/generated';
import { DownloadOutlined, InboxOutlined, UploadOutlined } from '@ant-design/icons';
import {
  Button,
  DatePicker,
  Input,
  message,
  Modal,
  Select,
  Space,
  Table,
  TableColumnsType,
  Upload
} from 'antd';
import { TableRowSelection } from 'antd/es/table/interface';
import Dragger from 'antd/es/upload/Dragger';
import moment from 'moment';
import { ValueType } from 'rc-input/lib/interface';
import { useEffect, useState } from 'react';
import * as XLSX from 'xlsx';
import dayjs, { Dayjs } from 'dayjs';
import { ImportTeachersType } from '@/services/account';
import { useImportTeachers } from '@/hooks/account';

interface UploadExcelModalProps {
  open: boolean;
  onClose: () => void;
  onUpload: (data: any[]) => void;
}

type ExcelData = {
  key: React.Key;
  username: string;
  name: string;
  phone?: string;
  email: string;
  citizenID?: string;
  dob?: string;
  address: string;
  role: string[];
};

const UploadTeacherExcelModal: React.FC<UploadExcelModalProps> = ({
  open,
  onClose,
  onUpload
}) => {
  const [fileList, setFileList] = useState([]);
  const [data, setData] = useState<ExcelData[]>([]);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const { academics } = AcademicHooks();

  const [selectedAcademic, setSelectedAcademic] = useState<string>('');

  const { schoolList, roleTeacherList } = SystemHooks();

  const { getSchoolInfo } = useGetInfo();

  const existingUsernames = new Set<string>();

  const handleUpload = (file: Blob) => {
    const reader = new FileReader();
    reader.onload = e => {
      const binaryStr = e.target?.result;
      const workbook = XLSX.read(binaryStr, { type: 'binary' });

      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];

      const jsonData = XLSX.utils.sheet_to_json<any>(sheet).map((item, index) => ({
        key: index,
        name: item['Họ tên'] || '',
        username: generateUsername(
          item['Họ tên'],
          getSchoolInfo().schoolName,
          existingUsernames
        ),
        phone: item['Số điện thoại'] || '',
        email: item['Email'] || '',
        citizenID: item['Số CMND/CCCD'] || '',
        dob: item['Ngày sinh'] || '',
        address: item['Địa chỉ'] || '',
        role: []
      }));
      setData(jsonData);
      setErrors({});
    };
    reader.readAsBinaryString(file);
    return false;
  };

  const handleDownloadSample = () => {
    // const fileUrl = './sample_teachers.xlsx';
    // const fileName = 'sample_accounts.xlsx';
    // const sampleData = [
    //   { name: 'Nguyen Van A', email: 'nguyenvana@example.com', phone: '0123456789' },
    //   { name: 'Tran Thi B', email: 'tranthib@example.com', phone: '0987654321' }
    // ];
    // const worksheet = XLSX.utils.json_to_sheet(sampleData);
    // const workbook = XLSX.utils.book_new();
    // XLSX.utils.book_append_sheet(workbook, worksheet, 'Sample');
    // XLSX.writeFile(workbook, 'sample_accounts.xlsx');
    const fileUrl = './sample_teachers.xlsx';
    const fileName = 'sample_teachers.xlsx';

    fetch(fileUrl)
      .then(response => response.blob())
      .then(blob => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
      })
      .catch(error => console.error('Error downloading file:', error));
  };

  const validateField = (key: React.Key, field: string, value: string | string[]) => {
    let errorMsg = '';

    if (!value || (typeof value === 'string' && value.trim() === '')) {
      errorMsg = 'Trường này không được để trống';
    } else {
      switch (field) {
        case 'phone':
          if (typeof value === 'string' && !/^\d{10,11}$/.test(value)) {
            errorMsg = 'Số điện thoại không hợp lệ (10-11 chữ số)';
          }
          break;

        case 'email':
          if (typeof value === 'string' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            errorMsg = 'Email không hợp lệ';
          }
          break;

        case 'citizenID':
          if (typeof value === 'string' && !/^\d{9,12}$/.test(value)) {
            errorMsg = 'CMND/CCCD phải có 9 hoặc 12 chữ số';
          }
          break;

        case 'dob':
          if (typeof value === 'string' && !dayjs(value, 'YYYY-MM-DD', true).isValid()) {
            errorMsg = 'Ngày sinh không hợp lệ (YYYY-MM-DD)';
          }
          break;

        case 'address':
          if (typeof value === 'string' && value.length > 255) {
            errorMsg = 'Địa chỉ quá dài (tối đa 255 ký tự)';
          }
          break;

        case 'role':
          if (Array.isArray(value) && value.length === 0) {
            errorMsg = 'Phải chọn ít nhất một vai trò';
          }
          break;

        default:
          break;
      }
    }

    setErrors(prev => ({ ...prev, [`${key}-${field}`]: errorMsg }));
  };

  const handleEdit = (key: any, field: string, value: string | string[]) => {
    const newData = data.map(item =>
      item.key === key ? { ...item, [field]: value } : item
    );
    setData(newData);
    validateField(key, field, value);
  };

  const importTeachers = useImportTeachers();

  const handleSubmit = async () => {
    const newErrors: { [key: string]: string } = {};

    data.forEach(item => {
      if (!item.name) newErrors[`${item.key}-name`] = 'Họ và tên không được để trống';
      if (!item.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(item.email)) {
        newErrors[`${item.key}-email`] = 'Email không hợp lệ';
      }
      if (!item.phone || !/^\d{10,11}$/.test(item.phone)) {
        newErrors[`${item.key}-phone`] = 'Số điện thoại không hợp lệ (10-11 chữ số)';
      }
      if (item.citizenID && !/^\d{9,12}$/.test(item.citizenID)) {
        newErrors[`${item.key}-citizenID`] = 'CMND/CCCD phải có 9 hoặc 12 chữ số';
      }
      if (
        item.dob &&
        !dayjs(dayjs(item.dob).format('YYYY-MM-DD'), 'YYYY-MM-DD', true).isValid()
      ) {
        newErrors[`${item.key}-dob`] = 'Ngày sinh không hợp lệ (YYYY-MM-DD)';
      }
      if (!item.address) newErrors[`${item.key}-address`] = 'Địa chỉ không được để trống';
      if (!item.role.length)
        newErrors[`${item.key}-role`] = 'Phải chọn ít nhất một vai trò';
    });

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      message.error('Vui lòng kiểm tra lại các trường nhập liệu.');
      return;
    }

    const payload = data.map((item: ExcelData) => ({
      fullName: item.name,
      schoolId: getSchoolInfo().schoolId,
      password: import.meta.env.VITE_DEFAULT_PASSWORD,
      dob: item.dob ? dayjs(item.dob).format('YYYY-MM-DD') : undefined,
      roles: item.role,
      username: item.username,
      phone: item.phone,
      email: item.email,
      address: item.address,
      citizenID: item.citizenID
    }));

    const isSuccess = await importTeachers(payload);

    if (isSuccess) {
      onUpload(data);
      setFileList([]);
      setData([]);
      setErrors({});
      onClose();
    }
  };

  const columns: TableColumnsType<ExcelData> = [
    {
      title: 'Họ và tên',
      dataIndex: 'name',
      key: 'name',
      render: (text: any, record: ExcelData) => (
        <div>
          <Input
            value={text}
            onChange={e => handleEdit(record.key, 'name', e.target.value)}
            style={{ borderRadius: 8, marginBottom: 5 }}
          />
          {errors[`${record.key}-name`] && (
            <span style={{ color: 'red', fontSize: '12px' }}>
              {errors[`${record.key}-name`]}
            </span>
          )}
        </div>
      ),
      fixed: 'left',
      width: 200
    },
    {
      title: 'Tên đăng nhập',
      dataIndex: 'username',
      key: 'username',
      render: (text: ValueType, record: ExcelData) => (
        <div>
          <Input
            value={text}
            onChange={e => handleEdit(record.key, 'username', e.target.value)}
            style={{ borderRadius: 8, marginBottom: 5 }}
          />
          {errors[`${record.key}-username`] && (
            <span style={{ color: 'red', fontSize: '12px' }}>
              {errors[`${record.key}-username`]}
            </span>
          )}
        </div>
      ),
      width: 150
    },
    {
      title: 'Số điện thoại',
      dataIndex: 'phone',
      key: 'phone',
      render: (text: ValueType, record: ExcelData) => (
        <div>
          <Input
            value={text}
            onChange={e => handleEdit(record.key, 'phone', e.target.value)}
            style={{ borderRadius: 8, marginBottom: 5 }}
          />
          {errors[`${record.key}-phone`] && (
            <span style={{ color: 'red', fontSize: '12px' }}>
              {errors[`${record.key}-phone`]}
            </span>
          )}
        </div>
      ),
      width: 150
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
      render: (text: ValueType, record: ExcelData) => (
        <div>
          <Input
            value={text}
            onChange={e => handleEdit(record.key, 'email', e.target.value)}
            style={{ borderRadius: 8, marginBottom: 5 }}
          />
          {errors[`${record.key}-email`] && (
            <span style={{ color: 'red', fontSize: '12px' }}>
              {errors[`${record.key}-email`]}
            </span>
          )}
        </div>
      ),
      width: 150
    },
    {
      title: 'CMND',
      dataIndex: 'citizenID',
      key: 'citizenID',
      render: (text: ValueType, record: ExcelData) => (
        <div>
          <Input
            value={text}
            onChange={e => handleEdit(record.key, 'citizenID', e.target.value)}
            style={{ borderRadius: 8, marginBottom: 5 }}
          />
          {errors[`${record.key}-citizenID`] && (
            <span style={{ color: 'red', fontSize: '12px' }}>
              {errors[`${record.key}-citizenID`]}
            </span>
          )}
        </div>
      )
    },
    {
      title: 'Ngày sinh',
      dataIndex: 'dob',
      key: 'dob',
      render: (text: ValueType, record: ExcelData) => (
        <div>
          <DatePicker
            value={record.dob ? dayjs(record.dob) : null}
            onChange={(date, dateString) =>
              handleEdit(record.key, 'dob', dateString as string)
            }
            style={{ borderRadius: 8, marginBottom: 5 }}
            allowClear={false}
          />
          {errors[`${record.key}-dob`] && (
            <span style={{ color: 'red', fontSize: '12px' }}>
              {errors[`${record.key}-dob`]}
            </span>
          )}
        </div>
      ),
      width: 180
    },
    {
      title: 'Địa chỉ',
      dataIndex: 'address',
      key: 'address',
      render: (text: ValueType, record: ExcelData) => (
        <div>
          <Input
            value={text}
            onChange={e => handleEdit(record.key, 'address', e.target.value)}
            style={{ borderRadius: 8, marginBottom: 5 }}
          />
          {errors[`${record.key}-address`] && (
            <span style={{ color: 'red', fontSize: '12px' }}>
              {errors[`${record.key}-address`]}
            </span>
          )}
        </div>
      ),
      width: 150
    },
    {
      title: 'Vai trò',
      dataIndex: '',
      key: '',
      render: (text: any, record: ExcelData) => (
        <div>
          <Select
            value={record.role}
            mode='multiple'
            style={{ width: '100%', borderRadius: 8 }}
            placeholder='Chọn vai trò'
            className='w-100'
            onChange={value => handleEdit(record.key, 'role', value)}
            options={
              roleTeacherList?.map((role: any) => ({
                value: role.id,
                label: role.roleName
              })) || []
            }
          />
          {errors[`${record.key}-role`] && (
            <span style={{ color: 'red', fontSize: '12px' }}>
              {errors[`${record.key}-role`]}
            </span>
          )}
        </div>
      ),
      width: 200,
      fixed: 'right'
    }
  ];

  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  const onSelectChange = (newSelectedRowKeys: React.Key[]) => {
    setSelectedRowKeys(newSelectedRowKeys);
  };

  const rowSelection: TableRowSelection<ExcelData> = {
    selectedRowKeys,
    onChange: onSelectChange,
    selections: [
      Table.SELECTION_ALL,
      Table.SELECTION_INVERT,
      Table.SELECTION_NONE,
      {
        key: 'odd',
        text: 'Select Odd Row',
        onSelect: changeableRowKeys => {
          let newSelectedRowKeys = [];
          newSelectedRowKeys = changeableRowKeys.filter((_, index) => {
            if (index % 2 !== 0) {
              return false;
            }
            return true;
          });
          setSelectedRowKeys(newSelectedRowKeys);
        }
      },
      {
        key: 'even',
        text: 'Select Even Row',
        onSelect: changeableRowKeys => {
          let newSelectedRowKeys = [];
          newSelectedRowKeys = changeableRowKeys.filter((_, index) => {
            if (index % 2 !== 0) {
              return true;
            }
            return false;
          });
          setSelectedRowKeys(newSelectedRowKeys);
        }
      }
    ]
  };

  const [roleSelected, setRoleSelected] = useState<string[]>([]);

  const handleSetRoles = () => {
    if (selectedRowKeys.length !== 0) {
      selectedRowKeys.forEach((key: any) => {
        const newData = data.map(item =>
          selectedRowKeys.includes(item.key) ? { ...item, role: roleSelected } : item
        );
        setData(newData);
      });
    }
  };

  useEffect(() => {
    if (!open) {
      setFileList([]);
      setData([]);
      setErrors({});
      setSelectedRowKeys([]);
    }
  }, [open]);

  return (
    <Modal
      title='Nhập danh sách giáo viên'
      open={open}
      onCancel={onClose}
      footer={null}
      width={1200}
      style={{ padding: '20px' }}
    >
      <div style={{ marginBottom: 20 }}>
        <Button
          icon={<DownloadOutlined />}
          onClick={handleDownloadSample}
          style={{
            marginBottom: 10,
            backgroundColor: '#4CAF50',
            color: 'white',
            borderRadius: 8
          }}
        >
          Tải file mẫu
        </Button>
      </div>

      <Dragger
        accept='.xlsx,.xls'
        beforeUpload={handleUpload}
        fileList={fileList}
        onRemove={() => {
          setFileList([]);
          setData([]);
          setErrors({});
        }}
      >
        <p className='ant-upload-drag-icon mb-0'>
          <InboxOutlined />
        </p>
        <p className='ant-upload-text'>Nhấn và kéo thả file vào viền này</p>
        <p className='ant-upload-hint'>
          Bạn cũng có thể nhấn vào đây để chọn file từ máy tính
        </p>
        <Button
          icon={<UploadOutlined />}
          style={{
            backgroundColor: '#2196F3',
            color: 'white',
            borderRadius: 8,
            marginBottom: 20,
            marginTop: 10
          }}
        >
          Chọn file Excel
        </Button>
      </Dragger>

      {data.length > 0 && (
        <div className='d-flex justify-content-between align-items-center gap-4 mt-5'>
          <div>
            <p>Đã chọn {selectedRowKeys.length} dòng!</p>
          </div>

          <div className='w-100 d-flex justify-content-end align-items-center gap-4'>
            <Select
              mode='multiple'
              style={{ width: '100%', borderRadius: 8 }}
              placeholder='Chọn vai trò'
              // className='w-25'
              onChange={value => setRoleSelected(value)}
              options={
                roleTeacherList?.map((role: any) => ({
                  value: role.id,
                  label: role.roleName
                })) || []
              }
              value={roleSelected}
              disabled={selectedRowKeys.length === 0}
            />

            <Button
              type={'primary'}
              onClick={handleSetRoles}
              disabled={selectedRowKeys.length === 0}
            >
              Cài đặt vai trò
            </Button>
          </div>
        </div>
      )}

      {data.length > 0 && (
        <>
          <Table
            rowSelection={rowSelection}
            dataSource={data}
            columns={columns}
            pagination={{ pageSize: 5 }}
            style={{ borderRadius: 8 }}
            bordered
            scroll={{ x: 1200 }}
            className='mt-5'
          />
        </>
      )}

      <div style={{ marginTop: 20 }}>
        <Button
          type='primary'
          onClick={handleSubmit}
          style={{
            width: '100%',
            backgroundColor: '#4CAF50',
            borderRadius: 8,
            fontWeight: 'bold'
          }}
          disabled={data.length === 0}
        >
          Tạo tài khoản
        </Button>
      </div>
    </Modal>
  );
};

export default UploadTeacherExcelModal;
