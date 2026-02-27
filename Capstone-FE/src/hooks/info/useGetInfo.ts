import { AuthState, setSchool } from '@/libs/features/auth/authSlice';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/libs/state/store';
import { Role } from '@/types/auth/type';

export const useGetInfo = () => {
  const userAuth = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();

  const allInfo = (): AuthState => {
    return userAuth;
  };

  const getRole = (): Role => {
    return userAuth.roles[0];
  };

  const schoolObj = (): { schoolId: string; schoolName: string } | undefined => {
    if (!userAuth.schoolId && !userAuth.schoolName) {
      return undefined;
    }

    return {
      schoolId: userAuth.schoolId ?? '',
      schoolName: userAuth.schoolName ?? ''
    };
  };

  const maxAccessLevel = (): Role => {
    const role = userAuth.roles[0];
    return role;
  };

  const getSchoolInfo = (): { schoolId: string; schoolName: string } => {
    return {
      schoolId: userAuth.schoolId ?? '',
      schoolName: userAuth.schoolName ?? ''
    };
  };

  const setSchoolInfo = (school: { schoolId: string; schoolName: string }) => {
    dispatch(setSchool(school));
  };

  return {
    allInfo,
    getRole,
    schoolObj,
    maxAccessLevel,
    getSchoolInfo,
    setSchoolInfo
  };
};
