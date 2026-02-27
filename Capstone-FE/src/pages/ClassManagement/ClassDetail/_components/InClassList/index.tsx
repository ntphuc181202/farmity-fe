import { useGetStudents } from '@/hooks/account';
import { useGetInfo } from '@/hooks/info/useGetInfo';
import { useGetSchool } from '@/hooks/school';
import { Table } from 'antd';
import { useParams } from 'react-router-dom';
import { StudentColumns } from '../columnTypes';
import { StudentListRes } from '@/services/account';
import { useState } from 'react';
import UpdateStudentModal from './_components/update';
import { hasRole } from '@/permission/Permissions';

const InClassList = () => {
  const { classId } = useParams();

  const { getSchoolInfo } = useGetInfo();
  const { students, refetch } = useGetStudents({
    StudentClassId: classId || '',
    schoolId: getSchoolInfo().schoolId,
    academicYearId: null
  });

  const [studentSelected, setStudentSelected] = useState<string>('');
  const [openUpdateStudentodal, setOpenUpdateStudentModal] = useState<boolean>(false);

  const handleUpdateStudent = (accountId: string) => {
    setStudentSelected(accountId);
    setOpenUpdateStudentModal(true);
  };

  const isStudent = hasRole('NORMAL_STUDENT') || hasRole('ATTENDANCE_STUDENT');

  const handleEvent = () => {
    try {
      refetch();
    } catch (e) {
      // console.log(e);
    }
  };

  return (
    <div>
      <div className='my-2'>
        <h1 className='text-primary text-center mb-4'>Danh sách học sinh</h1>
      </div>
      <Table
        columns={StudentColumns.filter(
          column => (isStudent && column.key !== 'operation') || !isStudent
        )}
        dataSource={
          Array.isArray(students?.pageData)
            ? students.pageData.map((student: StudentListRes) => ({
                ...student,
                onUpdate: () => handleUpdateStudent(student.accountId)
              }))
            : []
        }
        rowKey={(record: any) => record.key || JSON.stringify(record)}
        scroll={{ x: 768 }}
      />
      <UpdateStudentModal
        open={openUpdateStudentodal}
        onClose={() => setOpenUpdateStudentModal(false)}
        onReload={handleEvent}
        accountId={studentSelected}
      />
    </div>
  );
};

export default InClassList;
