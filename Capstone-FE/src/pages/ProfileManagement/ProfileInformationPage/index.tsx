import { useGetInfo } from '@/hooks/info/useGetInfo';
import TeacherProfileManagement from './_components/Teacher';
import StudentProfileManagement from './_components/Student';
import ProfileInformationPage from './_components/SuperAdmin';


const ProfileMainPage = () => {
  const { getRole } = useGetInfo();
  return (
    <>
      {(getRole() === 'SUPER_ADMIN' || getRole() === 'SCHOOL_ADMIN') && (
          <ProfileInformationPage />
        )}
        {(getRole() === 'ACTIVITY_MANAGER' || getRole() === 'HOMEROOM_TEACHER' || getRole() === 'SUBJECT_TEACHER') && (
          <TeacherProfileManagement />
        )}
        {(getRole() === 'ATTENDANCE_STUDENT' || getRole() === 'NORMAL_STUDENT') && (
          <StudentProfileManagement />
        )}
    </>
  );
};

export default ProfileMainPage;
