import FarmityTable from '@/components/FarmityTable';
import { Button, Table } from 'antd';
import { AdminColumns } from './_components/columnTypes';
import { SystemHooks } from '@/hooks/system';
import { useDeleteAdmin, useGetAdmins } from '@/hooks/account';
import { useGetInfo } from '@/hooks/info/useGetInfo';
import { PlusOutlined } from '@ant-design/icons';
import { useState } from 'react';
import CreateAdminModal from './_components/add';
import UpdateAdminModal from './_components/update';
import UpdatePasswordModal from '../updatePassword';
import UpdateStatusModal from '../updateStatus';
import ConfirmModal from '@/components/ConfirmModal';

const AdminList = () => {
  const [adminSelected, setAdminSelected] = useState<string>('');
  const [openCreateAdminModal, setOpenCreateAdminModal] = useState<boolean>(false);
  const [openUpdateAdminModal, setOpenUpdateAdminModal] = useState<boolean>(false);

  const [confirmOpen, setConfirmOpen] = useState<boolean>(false);

  const [openUpdatePasswordModal, setOpenUpdatePasswordModal] = useState<boolean>(false);
  const [openUpdateStatusModal, setOpenUpdateStatusModal] = useState<boolean>(false);

  const { getSchoolInfo } = useGetInfo();

  const [pagination, setPagination] = useState<{
    pageNumber: number;
    pageSize: number;
  }>({
    pageNumber: 1,
    pageSize: 10
  });

  const handleTableChange = (page: number, pageSize: number) => {
    setPagination({
      pageNumber: page || 1,
      pageSize: pageSize || 10
    });
  };

  const { admins, refetch } = useGetAdmins(
    getSchoolInfo()?.schoolId && getSchoolInfo()?.schoolId
      ? getSchoolInfo()?.schoolId
      : null,
    pagination.pageNumber,
    pagination.pageSize
  );

  const handleEvent = () => {
    refetch();
  };

  const handleUpdateAdmin = (accountId: string) => {
    setAdminSelected(accountId);
    setOpenUpdateAdminModal(true);
  };

  const handleUpdatePassword = (accountId: string) => {
    setAdminSelected(accountId);
    setOpenUpdatePasswordModal(true);
  };

  const handleUpdateStatus = (accountId: string) => {
    setAdminSelected(accountId);
    setOpenUpdateStatusModal(true);
  };

  const deleteAdmin = useDeleteAdmin();

  const handleDeleteAdmin = async () => {
    setConfirmOpen(false);
    const isSuccess = await deleteAdmin(adminSelected);

    if (isSuccess) {
      handleEvent();
    }
  };

  return (
    <>
      <div className='d-flex justify-content-end py-3'>
        <div></div>
        <Button
          onClick={() => setOpenCreateAdminModal(true)}
          type='primary'
          icon={<PlusOutlined />}
        >
          Tạo quản trị viên
        </Button>
      </div>
      <FarmityTable
        totalSize={admins?.totalRecord || 0}
        pageSize={admins?.pageSize || 10}
        pageNumber={admins?.pageNumber || 1}
        columns={AdminColumns}
        dataSource={
          admins && admins.pageData.length > 0
            ? admins.pageData.map(admin => ({
                ...admin,
                onUpdate: () => handleUpdateAdmin(admin.accountId),
                onChangePassword: () => handleUpdatePassword(admin.accountId),
                onChangeStatus: () => handleUpdateStatus(admin.accountId),
                onDelete: () => {
                  setAdminSelected(admin.accountId);
                  setConfirmOpen(true);
                }
              }))
            : []
        }
        onChangePage={handleTableChange}
      />
      <CreateAdminModal
        open={openCreateAdminModal}
        onClose={() => setOpenCreateAdminModal(false)}
        onReload={handleEvent}
      />
      <UpdateAdminModal
        open={openUpdateAdminModal}
        onClose={() => setOpenUpdateAdminModal(false)}
        onReload={handleEvent}
        accountId={adminSelected}
      />
      <UpdatePasswordModal
        open={openUpdatePasswordModal}
        onClose={() => setOpenUpdatePasswordModal(false)}
        onReload={handleEvent}
        accountId={adminSelected}
      />
      <UpdateStatusModal
        open={openUpdateStatusModal}
        onClose={() => setOpenUpdateStatusModal(false)}
        onReload={handleEvent}
        accountId={adminSelected}
      />
      <ConfirmModal
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleDeleteAdmin}
        title={'Xác nhận xóa'}
        message={'Bạn có chắc chắn muốn xóa quản trị viên này không?'}
        type='error'
      />
    </>
  );
};

export default AdminList;
