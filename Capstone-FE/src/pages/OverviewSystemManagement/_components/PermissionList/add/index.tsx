import { useCreatePermission } from '@/hooks/permission/Permission';
import { SystemHooks } from '@/hooks/system';
import { Button, Form, Input, Modal, Space } from 'antd';

interface IAddRoleFormProps {
  open: boolean;
  onClose: () => void;
  onReload: () => void;
}

export const AddRoleForm: React.FC<IAddRoleFormProps> = ({ open, onClose, onReload }) => {
  const { createPermission } = SystemHooks();

  const onFinish = async (values: any) => {
    const isSuccess = await createPermission({
      permissionName: values.permissionName,
      permissionCode: values.permissionCode
    });
    if (isSuccess) {
      onReload();
      onClose();
    }
  };

  return (
    <Modal
      open={open}
      onCancel={onClose}
      footer={null}
    >
      <div className='text-center p-3'>
        <h1>Tạo quyền mới</h1>
      </div>
      <Form
        name='createPermission'
        onFinish={onFinish}
        layout='vertical'
      >
        <Form.Item
          label='Tên quyền'
          name='permissionName'
          rules={[{ required: true, message: 'Vui lòng nhập tên quyền!' }]}
        >
          <Input placeholder='Nhập tên quyền' />
        </Form.Item>

        <Form.Item
          label='Mã quyền'
          name='permissionCode'
          rules={[{ required: true, message: 'Vui lòng nhập mã quyền!' }]}
        >
          <Input placeholder='Nhập mã quyền' />
        </Form.Item>

        <Form.Item className='d-flex justify-content-end'>
          <Space>
            <Button
              type='default'
              onClick={onClose}
              className='cancel-button'
            >
              Huỷ
            </Button>

            <Button
              type='primary'
              htmlType='submit'
            >
              Tạo quyền
            </Button>
          </Space>
        </Form.Item>
      </Form>
    </Modal>
  );
};
