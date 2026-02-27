import { useEffect } from 'react';
import ClassList from '../_components/ClassList';
import { useGetInfo } from '@/hooks/info/useGetInfo';
import { hasRole } from '@/permission/Permissions';
import { useGetStudent, useGetTeacher } from '@/hooks/account';
import { useNavigate } from 'react-router-dom';
import { configRoutes } from '@/constants/routes';

export const not_assign = 'chua-duoc-phan-cong';

const ClassManagement = () => {
  const { allInfo } = useGetInfo();
  const accountId = allInfo()?.accountId ?? '';
  const { teacher, refetch } = useGetTeacher(accountId);

  const { student } = useGetStudent(accountId);
  const navigate = useNavigate();

  const isSchoolAdmin = hasRole('SCHOOL_ADMIN');
  const isHomeroomTeacher = hasRole('HOMEROOM_TEACHER');
  const isStudent = hasRole('NORMAL_STUDENT') || hasRole('ATTENDANCE_STUDENT');
  console.log(student);

  useEffect(() => {
    console.log(student);
    if (isHomeroomTeacher && teacher) {
      if (teacher.classId) {
        navigate(`${configRoutes.ClassManagementPage}/${teacher.classId}`, {
          replace: true
        });
        console.log('teacher.classId', teacher.classId);
      } else {
        navigate(`${configRoutes.ClassManagementPage}/${not_assign}`, { replace: true });
      }
    } else if (isStudent && student) {
      if (student.classId) {
        navigate(`${configRoutes.ViewClassPage}/${student.classId}`, { replace: true });
      } else {
        navigate(`${configRoutes.ViewClassPage}/${not_assign}`, { replace: true });
      }
    }
  }, [teacher, navigate]);

  return (
    <>
      <ClassList />
    </>
  );
};

export default ClassManagement;
