import { hasRole } from '@/permission/Permissions';
import { Card } from 'antd';
import React from 'react';
import { useParams } from 'react-router-dom';
import ClassDetailMainPage from './_components/Main';

const ClassDetailPage = () => {
  const isSchoolAdmin = hasRole('SCHOOL_ADMIN');
  const isHomeroomTeacher = hasRole('HOMEROOM_TEACHER');
  const isStudent = hasRole('NORMAL_STUDENT') || hasRole('ATTENDANCE_STUDENT');

  return (
    <>{(isSchoolAdmin || isHomeroomTeacher || isStudent) && <ClassDetailMainPage />}</>
  );
};

export default ClassDetailPage;
