import FarmityTable from '@/components/FarmityTable';
import { useDeleteTeacher, useGetTeachers } from '@/hooks/account';
import { useEffect, useState } from 'react';
import { TeacherColumns } from './_components/columnTypes';
import CreateTeacherModal from './_components/add';
import { Button, Select, Space } from 'antd';
import { SystemHooks } from '@/hooks/system';
import UpdateTeacherModal from './_components/update';
import { useGetInfo } from '@/hooks/info/useGetInfo';
import UpdatePasswordModal from '../updatePassword';
import UpdateStatusModal from '../updateStatus';
import { PlusOutlined } from '@ant-design/icons';
import UploadTeacherExcelModal from './_components/addList';
import ConfirmModal from '@/components/ConfirmModal';

const TeacherList = () => {
  const [openCreateTeacherModal, setOpenCreateTeacherModal] = useState<boolean>(false);
  const [openAddListModal, setOpenAddListModal] = useState<boolean>(false);

  const [confirmOpen, setConfirmOpen] = useState<boolean>(false);

  const [teacherSelected, setTeacherSelected] = useState<string>('');
  const [openUpdateTeacherModal, setOpenUpdateTeacherModal] = useState<boolean>(false);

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

  const { teachers, refetch } = useGetTeachers(
    getSchoolInfo()?.schoolId && getSchoolInfo()?.schoolId
      ? getSchoolInfo()?.schoolId
      : null,
    pagination.pageNumber,
    pagination.pageSize
  );

  const handleTableChange = (page: number, pageSize: number) => {
    setPagination({
      pageNumber: page || 1,
      pageSize: pageSize || 10
    });
  };

  const { schoolList } = SystemHooks();

  const handleUpdateTeacher = (accountId: string) => {
    setTeacherSelected(accountId);
    setOpenUpdateTeacherModal(true);
  };

  const handleUpdatePassword = (accountId: string) => {
    setTeacherSelected(accountId);
    setOpenUpdatePasswordModal(true);
  };

  const handleUpdateStatus = (accountId: string) => {
    setTeacherSelected(accountId);
    setOpenUpdateStatusModal(true);
  };

  const handleEvent = () => {
    refetch();
  };

  const deleteTeacher = useDeleteTeacher();

  const handleDeleteTeacher = async () => {
    setConfirmOpen(false);
    const isSuccess = await deleteTeacher(teacherSelected);
    if (isSuccess) {
      handleEvent();
    }
  };

  return (
    <>
      <Space className='d-flex justify-content-end p-3'>
        <Button
          type='primary'
          className='ml-3'
          icon={<PlusOutlined />}
          onClick={() => setOpenAddListModal(true)}
        >
          Nhập danh sách giáo viên
        </Button>

        <Button
          type='primary'
          icon={<PlusOutlined />}
          onClick={() => setOpenCreateTeacherModal(true)}
        >
          Tạo giáo viên
        </Button>
      </Space>

      <FarmityTable
        // currentPage={teachers?.pageNumber ?? 1}
        totalSize={teachers?.totalRecord ?? 0}
        pageSize={teachers?.pageSize ?? 10}
        pageNumber={teachers?.pageNumber ?? 1}
        columns={TeacherColumns}
        dataSource={
          teachers && teachers.pageData.length > 0
            ? teachers.pageData.map(teacher => ({
                ...teacher,
                onUpdate: () => handleUpdateTeacher(teacher.accountId),
                onChangePassword: () => handleUpdatePassword(teacher.accountId),
                onChangeStatus: () => handleUpdateStatus(teacher.accountId),
                onDelete: () => {
                  setTeacherSelected(teacher.accountId);
                  setConfirmOpen(true);
                }
              }))
            : []
        }
        onChangePage={handleTableChange}
      />
      <UpdateTeacherModal
        open={openUpdateTeacherModal}
        onClose={() => setOpenUpdateTeacherModal(false)}
        onReload={handleEvent}
        accountId={teacherSelected}
      />
      <CreateTeacherModal
        open={openCreateTeacherModal}
        onClose={() => setOpenCreateTeacherModal(false)}
        onReload={handleEvent}
      />
      <UpdatePasswordModal
        open={openUpdatePasswordModal}
        onClose={() => setOpenUpdatePasswordModal(false)}
        onReload={handleEvent}
        accountId={teacherSelected}
      />
      <UpdateStatusModal
        open={openUpdateStatusModal}
        onClose={() => setOpenUpdateStatusModal(false)}
        onReload={handleEvent}
        accountId={teacherSelected}
      />
      <UploadTeacherExcelModal
        open={openAddListModal}
        onClose={() => setOpenAddListModal(false)}
        onUpload={handleEvent}
      />
      <ConfirmModal
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleDeleteTeacher}
        title={'Xác nhận xóa'}
        message={'Bạn có chắc chắn muốn xóa giáo viên này không?'}
        type='error'
      />
    </>
  );
};

export default TeacherList;
