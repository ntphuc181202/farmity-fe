import { hasRole } from '@/permission/Permissions';
import SubjectList from '../SubjectList';

const MainSubjectManagement = () => {
  return <div>{hasRole('SCHOOL_ADMIN') && <SubjectList />}</div>;
};

export default MainSubjectManagement;
