import { useGetStudents } from '@/hooks/account';
import { useGetClassHook } from '@/hooks/class';
import { useGetInfo } from '@/hooks/info/useGetInfo';
import { useParams } from 'react-router-dom';

const ClassInfo = () => {
  const { classId } = useParams();
  const { classData } = useGetClassHook({ classId: classId || '' });

  const { getSchoolInfo } = useGetInfo();
  const { students } = useGetStudents({
    StudentClassId: classId || '',
    schoolId: getSchoolInfo().schoolId,
    academicYearId: null
  });

  return (
    <>
      <div className='container'>
        <h1 className='text-primary text-center mb-4'>Thông tin lớp học</h1>
        <div className='row mx-4'>
          <div className='col-12 col-sm-12 col-md-12 col-lg-12'>
            <div className='d-flex justify-content-between mb-3'>
              <strong className='me-2'>Tên lớp:</strong>
              <span>{classData?.className}</span>
            </div>
            <div className='d-flex justify-content-between mb-3'>
              <strong className='me-2'>Khối:</strong>
              <span>{classData?.gradeName}</span>
            </div>
            <div className='d-flex justify-content-between mb-3'>
              <strong className='me-2'>Năm học:</strong>
              <span>{classData?.academicYearName}</span>
            </div>
            <div className='d-flex justify-content-between mb-3'>
              <strong className='me-2'>Sĩ số:</strong>
              {/* <span>{classData?.numberOfStudents}</span> */}
              <span>{students?.pageData.length}</span>
            </div>
          </div>

          <div className='col-12 col-sm-12 col-md-12 col-lg-12'>
            <div className='d-flex justify-content-between mb-3'>
              <strong className='me-2'>Chủ nhiệm:</strong>
              <span className='text-truncate'>
                {classData?.homeRoomTeacherName
                  ? classData.homeRoomTeacherName
                  : 'Chưa có giáo viên chủ nhiệm'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ClassInfo;
