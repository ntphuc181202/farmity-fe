import { SystemHooks } from '@/hooks/system';
import { Button, DatePicker, Form, Input, Modal, Select } from 'antd';
import form from 'antd/es/form';
import { useState } from 'react';

interface IAddRoleFormProps {
  open: boolean;
  onClose: () => void;
  onReload: () => void;
}

export const AddAccountForm: React.FC<IAddRoleFormProps> = ({
  open,
  onClose,
  onReload
}) => {
  const [form] = Form.useForm();
  const [userType, setUserType] = useState<'teacher' | 'student'>('teacher');
  const { createPermission } = SystemHooks();

  const handleUserTypeChange = (value: 'teacher' | 'student') => {
    setUserType(value);
  };

  const onFinish = async (values: any) => {
    console.log(values);
    await createPermission({
      permissionName: values.permissionName,
      permissionCode: values.permissionCode
    });
    onReload();
    onClose();
  };

  return (
    <Modal
      title={`Create ${userType === 'teacher' ? 'Teacher' : 'Student'}`}
      open={open}
      onCancel={onClose}
      footer={null}
    >
      <Form
        form={form}
        layout='vertical'
        // onFinish={handleSubmit}
      >
        <Form.Item
          label='User Type'
          name='userType'
        >
          <Select
            defaultValue={userType}
            onChange={handleUserTypeChange}
          >
            <Select.Option value='teacher'>Teacher</Select.Option>
            <Select.Option value='student'>Student</Select.Option>
          </Select>
        </Form.Item>

        {userType === 'teacher' ? (
          <>
            <Form.Item
              label='Username'
              name='username'
              rules={[{ required: true, message: 'Please input the username!' }]}
            >
              <Input />
            </Form.Item>
            <Form.Item
              label='Password'
              name='password'
              rules={[{ required: true, message: 'Please input the password!' }]}
            >
              <Input.Password />
            </Form.Item>
            <Form.Item
              label='Full Name'
              name='fullName'
              rules={[{ required: true, message: 'Please input the full name!' }]}
            >
              <Input />
            </Form.Item>
            <Form.Item
              label='Phone'
              name='phone'
            >
              <Input />
            </Form.Item>
            <Form.Item
              label='Email'
              name='email'
            >
              <Input />
            </Form.Item>
            <Form.Item
              label='Address'
              name='address'
            >
              <Input />
            </Form.Item>
            <Form.Item
              label='Date of Birth'
              name='dob'
            >
              <DatePicker />
            </Form.Item>
            <Form.Item
              label='Citizen ID'
              name='citizenID'
            >
              <Input />
            </Form.Item>
            <Form.Item
              label='School'
              name='schoolId'
            >
              <Select
                options={[
                  { label: 'School A', value: 'school-a' },
                  { label: 'School B', value: 'school-b' }
                ]}
              />
            </Form.Item>
            <Form.Item
              label='Roles'
              name='roles'
            >
              <Select
                mode='multiple'
                options={[
                  { label: 'Role 1', value: 'role1' },
                  { label: 'Role 2', value: 'role2' }
                ]}
              />
            </Form.Item>
          </>
        ) : (
          <>
            <Form.Item
              label='Username'
              name='username'
              rules={[{ required: true, message: 'Please input the username!' }]}
            >
              <Input />
            </Form.Item>
            <Form.Item
              label='Password'
              name='password'
              rules={[{ required: true, message: 'Please input the password!' }]}
            >
              <Input.Password />
            </Form.Item>
            <Form.Item
              label='Full Name'
              name='fullName'
              rules={[{ required: true, message: 'Please input the full name!' }]}
            >
              <Input />
            </Form.Item>
            <Form.Item
              label='Phone'
              name='phone'
            >
              <Input />
            </Form.Item>
            <Form.Item
              label='Email'
              name='email'
            >
              <Input />
            </Form.Item>
            <Form.Item
              label='Address'
              name='address'
            >
              <Input />
            </Form.Item>
            <Form.Item
              label='Public Student ID'
              name='publicStudentID'
            >
              <Input />
            </Form.Item>
            <Form.Item
              label='Date of Birth'
              name='dob'
            >
              <DatePicker />
            </Form.Item>
            <Form.Item
              label='Citizen ID'
              name='citizenID'
            >
              <Input />
            </Form.Item>
            <Form.Item
              label='Parent Phone'
              name='parentPhone'
            >
              <Input />
            </Form.Item>
            <Form.Item
              label='Hometown'
              name='hometown'
            >
              <Input />
            </Form.Item>
            <Form.Item
              label='President Place'
              name='presidentPlace'
            >
              <Input />
            </Form.Item>
            <Form.Item
              label='Union Join Date'
              name='unionJoinDate'
            >
              <DatePicker />
            </Form.Item>
            <Form.Item
              label='School'
              name='schoolId'
            >
              <Select
                options={[
                  { label: 'School A', value: 'school-a' },
                  { label: 'School B', value: 'school-b' }
                ]} // Giả sử là list các trường
              />
            </Form.Item>
            <Form.Item
              label='Roles'
              name='roles'
            >
              <Select
                mode='multiple'
                options={[
                  { label: 'Role 1', value: 'role1' },
                  { label: 'Role 2', value: 'role2' }
                ]}
              />
            </Form.Item>
          </>
        )}

        <Form.Item>
          <Button
            type='primary'
            htmlType='submit'
            // loading={userType === 'teacher' ? isTeacherLoading : isStudentLoading}
          >
            Create {userType === 'teacher' ? 'Teacher' : 'Student'}
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  );
};
