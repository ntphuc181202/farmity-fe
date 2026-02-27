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
  Table,
  TableColumnsType
} from 'antd';
import { TableRowSelection } from 'antd/es/table/interface';
import Dragger from 'antd/es/upload/Dragger';
import { ValueType } from 'rc-input/lib/interface';
import { useEffect, useState } from 'react';
import * as XLSX from 'xlsx';
import dayjs, { Dayjs } from 'dayjs';
import { useImportStudents, useImportTeachers } from '@/hooks/account';
import { useGetClasses, useGetClassSpecial } from '@/hooks/class';
import { ClassSpecific, ClassSpecifics } from '@/services/class';
import { ImportStudentsType } from '@/services/account';

interface UploadExcelModalProps {
  open: boolean;
  onClose: () => void;
  onUpload: (data: any[]) => void;
}

type ExcelData = {
  key: React.Key;
  name: string;
  username: string;
  email?: string | undefined;
  address: any;
  phone?: any | undefined;

  gradeId: string;
  classId: string;

  publicStudentID: string;
  citizenID: string;
  dob?: string;
  role: string[];
};

const UploadStudentExcelModal: React.FC<UploadExcelModalProps> = ({
  open,
  onClose,
  onUpload
}) => {
  const [fileList, setFileList] = useState([]);
  const [data, setData] = useState<ExcelData[]>([]);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const { grades, academics } = AcademicHooks();

  const [selectedAcademic, setSelectedAcademic] = useState<string>('');

  const { getSchoolInfo } = useGetInfo();
  const { class: classSuper } = useGetClassSpecial({
    academicYearID: selectedAcademic
  }) as { class: Record<string, ClassSpecifics[]> | undefined };

  const { schoolList, roleStudentList } = SystemHooks();

  //////////////////////////////////////

  const gradeMapping = grades.reduce(
    (acc, item) => {
      acc[item.gradeName] = item.gradeId;
      return acc;
    },
    {} as Record<string, string>
  );

  const transformedClassData = classSuper
    ? Object.keys(classSuper).reduce<Record<string, ClassSpecifics[]>>(
        (acc, gradeName) => {
          const gradeId = gradeMapping[gradeName] || gradeName;
          acc[gradeId] = classSuper[gradeName];
          return acc;
        },
        {} as Record<string, any[]>
      )
    : {};

  console.log(transformedClassData);

  ////////////////////////////////////

  const existingUsernames = new Set<string>();

  const handleUpload = (file: Blob) => {
    const reader = new FileReader();
    reader.onload = e => {
      const binaryStr = e.target?.result;
      const workbook = XLSX.read(binaryStr, { type: 'binary' });

      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];

      const jsonData = XLSX.utils.sheet_to_json<any>(sheet).map((item, index) => {
        const _gradeId = grades.find(
          grade => grade.gradeName.trim() === item['Khối học'].trim()
        );

        const _classId = transformedClassData[_gradeId?.gradeId || '']?.find(
          classItem => classItem.className.trim() === item['Lớp học'].trim()
        );

        console.log(typeof item['Mã định danh Bộ GĐ&ĐT']);

        return {
          key: index,
          name: item['Họ tên'] || '',
          username: generateUsername(
            item['Họ tên'],
            getSchoolInfo().schoolName,
            existingUsernames,
            item['Ngày sinh'] || ''
          ),

          gradeId: _gradeId?.gradeId || '',
          classId: _classId ? _classId.classId : '',
          dob: item['Ngày sinh'] || '',
          email: item['Email'] || '',
          phone: item['Số điện thoại'] || '',
          address: item['Địa chỉ'] || '',

          publicStudentID: item['Mã định danh Bộ GĐ&ĐT'].toString() || '',
          citizenID: item['Số định danh cá nhân'].toString() || '',
          role: []
        };
      });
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
    const fileUrl = './sample_students.xlsx';
    const fileName = 'sample_students.xlsx';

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
            errorMsg = 'Phải chọn vai trò';
          }
          break;

        case 'gradeId':
          if (typeof value === 'string' && value.trim() === '') {
            errorMsg = 'Khối học không được để trống';
          }
          break;

        case 'classId':
          if (typeof value === 'string' && value.trim() === '') {
            errorMsg = 'Lớp học không được để trống';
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

  const importStudents = useImportStudents();

  const handleSubmit = async () => {
    const newErrors: { [key: string]: string } = {};

    data.forEach(item => {
      if (!item.name) newErrors[`${item.key}-name`] = 'Họ và tên không được để trống';
      if (
        item.email &&
        item.email !== '' &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(item.email)
      ) {
        newErrors[`${item.key}-email`] = 'Email không hợp lệ';
      }
      if (item.phone && item.phone !== '' && !/^\d{10,11}$/.test(item.phone)) {
        newErrors[`${item.key}-phone`] = 'Số điện thoại không hợp lệ (10-11 chữ số)';
      }
      if (!/^\d{9,12}$/.test(item.citizenID)) {
        newErrors[`${item.key}-citizenID`] = 'CMND/CCCD phải có 9 hoặc 12 chữ số';
      }
      if (
        item.dob &&
        !dayjs(dayjs(item.dob).format('YYYY-MM-DD'), 'YYYY-MM-DD', true).isValid()
      ) {
        newErrors[`${item.key}-dob`] = 'Ngày sinh không hợp lệ (YYYY-MM-DD)';
      }
      if (!item.address) newErrors[`${item.key}-address`] = 'Địa chỉ không được để trống';
      if (!item.role.length) newErrors[`${item.key}-role`] = 'Phải chọn vai trò';
      if (!item.gradeId)
        newErrors[`${item.key}-gradeId`] = 'Khối học không được để trống';
      if (!item.classId) newErrors[`${item.key}-classId`] = 'Lớp học không được để trống';
    });

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      message.error('Vui lòng kiểm tra lại các trường nhập liệu.');
      return;
    }

    const payload: ImportStudentsType = data.map((item: ExcelData) => ({
      username: item.username,
      password: import.meta.env.VITE_DEFAULT_PASSWORD,
      fullName: item.name,
      phone: item.phone || undefined,
      email: item.email || undefined,
      address: item.address || undefined,
      publicStudentID: item.publicStudentID,
      dob: item.dob ? dayjs(item.dob).format('YYYY-MM-DD') : undefined,
      citizenID: item.citizenID,
      parentPhone: undefined,
      hometown: undefined,
      presidentPlace: undefined,
      unionJoinDate: undefined,
      schoolId: getSchoolInfo().schoolId,
      classId: item.classId,
      roles: item.role
    }));

    const isSuccess = await importStudents(payload);

    if (isSuccess) {
      onUpload(data);
      setFileList([]);
      setData([]);
      setErrors({});
      onClose();
      setSelectedAcademic('');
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
      title: 'Khối học',
      dataIndex: 'gradeId',
      key: 'gradeId',
      render: (text: any, record: ExcelData) => (
        <div>
          <Select
            value={record.gradeId}
            style={{ width: '100%', borderRadius: 8 }}
            placeholder='Chọn khối học'
            options={grades.map(grade => ({
              value: grade.gradeId,
              label: grade.gradeName
            }))}
            onChange={value => {
              handleEdit(record.key, 'gradeId', value);
              handleEdit(record.key, 'classId', '');
            }}
          />
        </div>
      ),
      width: 150
    },
    {
      title: 'Lớp học',
      dataIndex: 'classId',
      key: 'classId',
      render: (text: any, record: ExcelData) => (
        <div>
          <Select
            value={record.classId}
            style={{ width: '100%', borderRadius: 8 }}
            placeholder='Chọn khối học'
            options={
              Array.isArray(transformedClassData[record.gradeId])
                ? transformedClassData[record.gradeId].map((classItem: any) => {
                    return {
                      value: classItem.classId,
                      label: classItem.className
                    };
                  })
                : []
            }
            onChange={value => handleEdit(record.key, 'classId', value)}
          />
          {errors[`${record.key}-classId`] && (
            <span style={{ color: 'red', fontSize: '12px' }}>
              {errors[`${record.key}-classId`]}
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
      title: 'Mã định danh cá nhân',
      dataIndex: '',
      key: '',
      render: (text: ValueType, record: ExcelData) => (
        <div>
          <Input
            value={record.citizenID}
            onChange={e => handleEdit(record.key, 'citizenID', e.target.value)}
            style={{ borderRadius: 8, marginBottom: 5 }}
          />
          {errors[`${record.key}-citizenID`] && (
            <span style={{ color: 'red', fontSize: '12px' }}>
              {errors[`${record.key}-citizenID`]}
            </span>
          )}
        </div>
      ),
      width: 150
    },
    {
      title: 'Mã định danh Bộ GĐ&ĐT',
      dataIndex: '',
      key: '',
      render: (text: ValueType, record: ExcelData) => (
        <div>
          <Input
            value={record.publicStudentID}
            onChange={e => handleEdit(record.key, 'publicStudentID', e.target.value)}
            style={{ borderRadius: 8, marginBottom: 5 }}
          />
          {errors[`${record.key}-publicStudentID`] && (
            <span style={{ color: 'red', fontSize: '12px' }}>
              {errors[`${record.key}-publicStudentID`]}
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
            maxCount={1}
            style={{ width: '100%', borderRadius: 8 }}
            placeholder='Chọn vai trò'
            className='w-100'
            onChange={value => handleEdit(record.key, 'role', value)}
            options={
              roleStudentList?.map((role: any) => ({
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
      width: 200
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
      setSelectedAcademic('');
    }
  }, [open]);

  return (
    <Modal
      title='Nhập danh sách học sinh'
      open={open}
      onCancel={onClose}
      footer={null}
      width={1200}
      style={{ padding: '20px' }}
    >
      <div
        style={{ marginBottom: 20 }}
        className='d-flex justify-content-between gap-4'
      >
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

        <div className='d-flex gap-4 align-items-center'>
          <p
            className={`${!(selectedAcademic || selectedAcademic !== '') && 'text-danger'}`}
          >
            Chọn năm học
          </p>
          <Select
            value={selectedAcademic}
            placeholder='Chọn năm học'
            options={academics.map(academic => ({
              value: academic.academicYearID,
              label: academic.academicYearName
            }))}
            onChange={value => {
              setSelectedAcademic(value);
            }}
            style={{ width: 120 }}
            allowClear={false}
          />
        </div>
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
        disabled={selectedAcademic === ''}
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
            backgroundColor: `${selectedAcademic === '' ? '#d9d9d9' : '#4CAF50'}`,
            color: 'white',
            borderRadius: 8,
            marginBottom: 20,
            marginTop: 10
          }}
          disabled={selectedAcademic === ''}
        >
          Chọn file Excel
        </Button>
      </Dragger>

      <div className='d-flex justify-content-between align-items-center gap-4 mt-5'>
        <div>
          <p>Đã chọn {selectedRowKeys.length} dòng!</p>
        </div>

        <div className='w-100 d-flex justify-content-end align-items-center gap-4'>
          <Select
            mode='multiple'
            maxCount={1}
            style={{ width: '100%', borderRadius: 8 }}
            placeholder='Chọn vai trò'
            // className='w-25'
            onChange={value => setRoleSelected(value)}
            options={
              roleStudentList?.map((role: any) => ({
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

export default UploadStudentExcelModal;
