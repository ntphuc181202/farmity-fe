import FarmityTable from '@/components/FarmityTable';
import { useGetStudents, useGetTeachers } from '@/hooks/account';
import { useEffect, useState } from 'react';
import { Button, Select, Space, Table } from 'antd';
import { AcademicYears, Grade } from '@/services/academic';
import { AcademicHooks } from '@/hooks/academic';
import { PlusOutlined } from '@ant-design/icons';
import {
  useDeleteClassHook,
  useGetClasses,
  useUnAssignHomeRoomHook
} from '@/hooks/class';
import { useGetInfo } from '@/hooks/info/useGetInfo';
import { ClassListColumns, ClassListColumnType } from './classListColunmType';
import { AssignHomeRoomProp, ClassListRes } from '@/services/class';
import CreateClassModel from '../add';
import UpdateClassModel from '../update';
import ConfirmModal from '@/components/ConfirmModal';
import AssignHomeRoomModal from '../assign';
import { useNavigate } from 'react-router-dom';
import { configRoutes } from '@/constants/routes';

const ClassList = () => {
  const navigate = useNavigate();
  const { grades, academics } = AcademicHooks();
  const { getSchoolInfo } = useGetInfo();

  const [createClassModal, setCreateClassModal] = useState<boolean>(false);
  const [updateClassModal, setUpdateClassModal] = useState<boolean>(false);
  const [assignHomeRoomModel, setAssignHomeRoomModel] = useState<boolean>(false);
  const [deleteClassModal, setDeleteClassModal] = useState<boolean>(false);
  const [unAssignHomeRoomModel, setUnAssignHomeRoomModel] = useState<boolean>(false);
  const [selectedClassId, setSelectedClassId] = useState<string>('');
  const [selectedTeacherClassId, setSelectedTeacherClassId] = useState<string>('');
  const [selectedAssignClassID, setSelectedAssignClassID] = useState<string>('');
  const [selectedAcademicYearID, setSelectedAcademicYearID] = useState<string>('');

  const deleteClass = useDeleteClassHook();
  const unAssignHomeroom = useUnAssignHomeRoomHook();

  const handleDelete = async () => {
    const isSuccess = await deleteClass(selectedClassId);
    if (isSuccess) {
      handleEvent();
      setDeleteClassModal(false);
    }
  };

  const handleUnAssign = async () => {
    const isSuccess = await unAssignHomeroom(selectedTeacherClassId);
    if (isSuccess) {
      handleEvent();
      setUnAssignHomeRoomModel(false);
    }
  };

  const [filters, setFilters] = useState({
    gradeId: null as string | null,
    academicYearId: null as string | null
  });

  const { classes, error, refetch } = useGetClasses(
    getSchoolInfo()?.schoolId,
    filters.academicYearId,
    filters.gradeId,
    1,
    100
  );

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

  const handleEvent = () => {
    refetch();
  };

  const handleUpdateClass = (classId: string) => {
    setSelectedClassId(classId);
    setUpdateClassModal(true);
  };
  const handleDeleteClass = (classId: string) => {
    setSelectedClassId(classId);
    setDeleteClassModal(true);
  };

  const handleUnAssignHomeRoom = (teacherClassID: string) => {
    setUnAssignHomeRoomModel(true);
    setSelectedTeacherClassId(teacherClassID);
  };
  const handleAssignHomeRoom = (classID: string, academicYearID: string) => {
    setSelectedAcademicYearID(academicYearID);
    setSelectedAssignClassID(classID);
    setAssignHomeRoomModel(true);
  };

  return (
    <>
      <>
        <Space className='mb-3 d-flex justify-content-between'>
          <div>
            <Select
              options={
                academics?.map((academic: AcademicYears) => ({
                  value: academic.academicYearID,
                  label: academic.academicYearName
                })) || []
              }
              placeholder='Chọn Năm học'
              onChange={value => setFilters({ ...filters, academicYearId: value })}
              style={{ width: 150, marginRight: 10 }}
              allowClear
            />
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
          </div>
          <>
            <Button
              type='primary'
              icon={<PlusOutlined />}
              onClick={() => setCreateClassModal(true)}
            >
              Tạo lớp học
            </Button>
          </>
        </Space>

        <Table
          onRow={record => ({
            onClick: event => {
              const target = event.target as HTMLElement;
              const isWithinLink = target.tagName === 'A' || target.closest('a');
              const isWithinAction =
                target.closest('td')?.classList.contains('ant-table-cell') &&
                !target.closest('td')?.classList.contains('ant-table-selection-column') &&
                !target.closest('td')?.classList.contains('ant-table-cell-fix-right');

              if (isWithinAction && !isWithinLink) {
                navigate(`./${record.classId}`);
              }
            }
          })}
          // currentPage={students?.pageNumber ?? 1}
          columns={ClassListColumns}
          dataSource={
            Array.isArray(classes)
              ? classes.map((classItem: ClassListRes) => ({
                  ...classItem,
                  onUpdate: () => handleUpdateClass(classItem.classId),
                  onDelete: () => handleDeleteClass(classItem.classId),
                  onAssign: () =>
                    handleAssignHomeRoom(classItem.classId, classItem.academicYearId),
                  onUnAssign: () => handleUnAssignHomeRoom(classItem.teacherClassID!)
                })) || []
              : []
          }
          rowKey={(record: any) => record.key || JSON.stringify(record)}
          //   onChangePage={handleTableChange}
        />
        <CreateClassModel
          open={createClassModal}
          onClose={() => setCreateClassModal(false)}
          onReload={handleEvent}
        />

        <UpdateClassModel
          open={updateClassModal}
          onClose={() => setUpdateClassModal(false)}
          onReload={handleEvent}
          classId={selectedClassId}
        />
        <AssignHomeRoomModal
          open={assignHomeRoomModel}
          onClose={() => setAssignHomeRoomModel(false)}
          onReload={handleEvent}
          classId={selectedAssignClassID}
          academicYearId={selectedAcademicYearID}
        />
        <ConfirmModal
          isOpen={deleteClassModal}
          onClose={() => setDeleteClassModal(false)}
          onConfirm={handleDelete}
          title='Xác nhận xoá'
          message='Bạn có chắc chắn muốn xoá lớp học này không?'
          type='error'
        />
        <ConfirmModal
          isOpen={unAssignHomeRoomModel}
          onClose={() => setUnAssignHomeRoomModel(false)}
          onConfirm={handleUnAssign}
          title='Xác nhận miễn nhiệm'
          message='Bạn có chắc chắn miễn nhiệm cho giáo viên lớp hiện tại?'
          type='warning'
        />
      </>
    </>
  );
};

export default ClassList;
