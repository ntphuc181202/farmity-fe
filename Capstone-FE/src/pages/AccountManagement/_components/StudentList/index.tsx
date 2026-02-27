import FarmityTable from '@/components/FarmityTable';
import { useDeleteStudent, useGetStudents, useGetTeachers } from '@/hooks/account';
import { useEffect, useState } from 'react';
import { Button, Select, Space } from 'antd';
import { AcademicYears, Grade } from '@/services/academic';
import { AcademicHooks } from '@/hooks/academic';
import { PlusOutlined } from '@ant-design/icons';
import UpdatePasswordModal from '../updatePassword';
import UpdateStatusModal from '../updateStatus';
import { useGetClasses } from '@/hooks/class';
import { useGetInfo } from '@/hooks/info/useGetInfo';
import CreateStudentModal from './_components/add';
import UpdateStudentModal from './_components/update';
import UploadStudentExcelModal from './_components/addList';
import TransferStudentModal from './_components/transfer';
import { useToast } from '@/components/Toast';
import ConfirmModal from '@/components/ConfirmModal';
import { StudentColumns } from './_components/columnTypes';

const StudentList = () => {
  const [openCreateStudentModal, setOpenCreateStudentModal] = useState<boolean>(false);
  const [openAddListModal, setOpenAddListModal] = useState<boolean>(false);

  const [confirmOpen, setConfirmOpen] = useState<boolean>(false);

  const [studentSelected, setStudentSelected] = useState<string>('');
  const [openUpdateStudentodal, setOpenUpdateStudentModal] = useState<boolean>(false);
  const [openUpdatePasswordModal, setOpenUpdatePasswordModal] = useState<boolean>(false);
  const [openUpdateStatusModal, setOpenUpdateStatusModal] = useState<boolean>(false);
  const [openTransferModal, setOpenTransferModal] = useState<boolean>(false);

  const { grades, academics } = AcademicHooks();

  const [pagination, setPagination] = useState<{
    pageNumber: number;
    pageSize: number;
  }>({
    pageNumber: 1,
    pageSize: 10
  });

  const [filters, setFilters] = useState({
    gradeId: null as string | null,
    academicYearId: null as string | null,
    classId: null as string | null
  });

  const { getSchoolInfo } = useGetInfo();
  const { classes, error } = useGetClasses(
    getSchoolInfo()?.schoolId,
    filters.academicYearId,
    filters.gradeId,
    1,
    100
  );

  const { students, refetch } = useGetStudents(
    {
      academicYearId: filters.academicYearId,
      schoolId: getSchoolInfo()?.schoolId,
      StudentClassId: filters.classId
    },
    pagination.pageNumber,
    pagination.pageSize
  );

  useEffect(() => {
    setPagination(prev => ({
      ...prev,
      pageNumber: 1
    }));
  }, [filters]);

  const handleTableChange = (page: number, pageSize: number) => {
    setPagination({
      pageNumber: page || 1,
      pageSize: pageSize || 10
    });
  };

  const handleUpdateStudent = (accountId: string) => {
    setStudentSelected(accountId);
    setOpenUpdateStudentModal(true);
  };

  const handleUpdatePassword = (accountId: string) => {
    setStudentSelected(accountId);
    setOpenUpdatePasswordModal(true);
  };

  const handleUpdateStatus = (accountId: string) => {
    setStudentSelected(accountId);
    setOpenUpdateStatusModal(true);
  };

  const handleTransferStudent = (accountId: string) => {
    // if (filters.academicYearId && filters.gradeId && filters.gradeId) {
    setStudentSelected(accountId);
    setOpenTransferModal(true);
    // } else {
    //   showError('Vui lòng chọn đủ: Khối, Năm học, Lớp!');
    // }
  };

  const deleteStudent = useDeleteStudent();

  const handleDeleteStudent = async () => {
    setConfirmOpen(false);
    const isSuccess = await deleteStudent(studentSelected);
    if (isSuccess) {
      handleEvent();
    }
  };

  const handleEvent = () => {
    try {
      refetch();
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <>
      <div className='d-flex justify-content-between p-3'>
        <Space>
          <Select
            options={
              grades?.map((grade: Grade) => ({
                value: grade.gradeId,
                label: grade.gradeName
              })) || []
            }
            placeholder='Chọn Khối'
            onChange={value => setFilters({ ...filters, gradeId: value })}
            style={{ width: 150, marginRight: 10 }}
            allowClear
          />

          <Select
            options={
              academics?.map((academic: AcademicYears) => ({
                value: academic.academicYearID,
                label: academic.academicYearName
              })) || []
            }
            placeholder='Chọn Năm học'
            onChange={value => setFilters({ ...filters, academicYearId: value })}
            style={{ width: 150 }}
            allowClear
          />

          <Select
            options={
              Array.isArray(classes)
                ? classes.map((classItem: any) => ({
                    value: classItem.classId,
                    label: classItem.className
                  })) || []
                : []
            }
            placeholder='Chọn Lớp'
            onChange={value => setFilters({ ...filters, classId: value })}
            style={{ width: 150 }}
          />
        </Space>

        <Space>
          <Button
            type='primary'
            className='ml-3'
            icon={<PlusOutlined />}
            onClick={() => setOpenAddListModal(true)}
          >
            Nhập danh sách học sinh
          </Button>

          <Button
            type='primary'
            icon={<PlusOutlined />}
            onClick={() => setOpenCreateStudentModal(true)}
          >
            Tạo học sinh
          </Button>
        </Space>
      </div>

      <FarmityTable
        // currentPage={students?.pageNumber ?? 1}
        pageSize={students?.pageSize ?? 10}
        pageNumber={students?.pageNumber ?? 1}
        totalSize={students?.totalRecord ?? 0}
        columns={StudentColumns}
        dataSource={
          students && students.pageData.length > 0
            ? students.pageData.map(student => ({
                ...student,
                onUpdate: () => handleUpdateStudent(student.accountId),
                onTransfer: () => handleTransferStudent(student.accountId),
                onChangePassword: () => handleUpdatePassword(student.accountId),
                onChangeStatus: () => handleUpdateStatus(student.accountId),
                onDelete: () => {
                  setStudentSelected(student.accountId);
                  setConfirmOpen(true);
                }
              }))
            : []
        }
        onChangePage={handleTableChange}
      />
      <UpdateStudentModal
        open={openUpdateStudentodal}
        onClose={() => setOpenUpdateStudentModal(false)}
        onReload={handleEvent}
        accountId={studentSelected}
      />
      <CreateStudentModal
        open={openCreateStudentModal}
        onClose={() => setOpenCreateStudentModal(false)}
        onReload={handleEvent}
      />
      <UpdatePasswordModal
        open={openUpdatePasswordModal}
        onClose={() => setOpenUpdatePasswordModal(false)}
        onReload={handleEvent}
        accountId={studentSelected}
      />
      <UpdateStatusModal
        open={openUpdateStatusModal}
        onClose={() => setOpenUpdateStatusModal(false)}
        onReload={handleEvent}
        accountId={studentSelected}
      />
      <UploadStudentExcelModal
        open={openAddListModal}
        onClose={() => setOpenAddListModal(false)}
        onUpload={handleEvent}
      />
      <TransferStudentModal
        open={openTransferModal}
        onClose={() => setOpenTransferModal(false)}
        onReload={handleEvent}
        academicYearId={filters.academicYearId!}
        studentID={studentSelected}
      />
      <ConfirmModal
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleDeleteStudent}
        title={'Xác nhận xóa'}
        message={'Bạn có chắc chắn muốn xóa học sinh này không?'}
        type={'error'}
      />
    </>
  );
};

export default StudentList;
