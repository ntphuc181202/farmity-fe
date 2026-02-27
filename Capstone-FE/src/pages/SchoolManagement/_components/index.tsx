import FarmityTable from '@/components/FarmityTable';
import { useDeleteSchool, useGetSchools } from '@/hooks/school';
import { PlusOutlined } from '@ant-design/icons';
import { Button } from 'antd';
import { useState } from 'react';
import { SchoolColumns } from './columnTypes';
import CreateSchoolModal from './add';
import UpdateSchoolModal from './update';
import ConfirmModal from '@/components/ConfirmModal';

const SchoolManagement = () => {
  const [openCreateSchoolModal, setOpenCreateSchoolModal] = useState<boolean>(false);

  const [confirmOpen, setConfirmOpen] = useState<boolean>(false);

  const [schoolSelected, setSchoolSelected] = useState<string>('');
  const [openUpdateSchoolModal, setOpenUpdateSchoolModal] = useState<boolean>(false);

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

  const { schools, refetch } = useGetSchools(pagination.pageNumber, pagination.pageSize);

  const handleEvent = () => {
    refetch();
  };

  const handleUpdateSchool = (schoolId: string) => {
    setSchoolSelected(schoolId);
    setOpenUpdateSchoolModal(true);
  };

  const deleteSchool = useDeleteSchool();

  const handleDeleteSchool = async () => {
    setConfirmOpen(false);
    const isSuccess = await deleteSchool(schoolSelected);
    if (isSuccess) {
      handleEvent();
    }
  };

  return (
    <>
      <div className='d-flex justify-content-end py-3'>
        <div></div>
        <Button
          onClick={() => setOpenCreateSchoolModal(true)}
          type='primary'
          icon={<PlusOutlined />}
        >
          Tạo trường học
        </Button>
      </div>
      <FarmityTable
        totalSize={schools?.totalRecord || 0}
        pageSize={schools?.pageSize || 10}
        pageNumber={schools?.pageNumber || 1}
        columns={SchoolColumns}
        dataSource={
          schools && schools.pageData.length > 0
            ? schools.pageData.map(school => ({
                ...school,
                onUpdate: () => handleUpdateSchool(school.schoolId),
                onDelete: () => {
                  setSchoolSelected(school.schoolId);
                  setConfirmOpen(true);
                }
              }))
            : []
        }
        onChangePage={handleTableChange}
      />
      <CreateSchoolModal
        open={openCreateSchoolModal}
        onClose={() => setOpenCreateSchoolModal(false)}
        onReload={handleEvent}
      />

      <UpdateSchoolModal
        open={openUpdateSchoolModal}
        onClose={() => setOpenUpdateSchoolModal(false)}
        onReload={handleEvent}
        schoolId={schoolSelected}
      />

      <ConfirmModal
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleDeleteSchool}
        title={'Xác nhận xóa'}
        message={'Bạn có chắc chắn muốn xóa trường học này không?'}
        type='error'
      />
    </>
  );
};

export default SchoolManagement;
