import {
  useGetAdminsQuery,
  TeacherData,
  TeacherOneReq,
  useCreateTeacherMutation,
  useGetTeacherQuery,
  useGetTeachersQuery,
  useUpdatePasswordAccountMutation,
  useUpdateStatusAccountMutation,
  useUpdateTeacherMutation,
  useCreateAdminMutation,
  AdminData,
  useUpdateAdminMutation,
  UpdateAdminData,
  useGetAdminQuery,
  useGetStudentsQuery,
  StudentReq,
  useCreateStudentMutation,
  StudentData,
  useGetStudentQuery,
  useUpdateStudentMutation,
  StudentOneReq,
  useUpdatePasswordProfileMutation,
  useGetStudentDashboardQuery,
  ImportTeachersType,
  useImportTeachersMutation,
  ImportStudentsType,
  useImportStudentsMutation,
  useDeleteAdminMutation,
  useDeleteTeacherMutation,
  useDeleteStudentMutation
} from '@/services/account';
import Dayjs from 'dayjs';
import { SystemHooks } from '../system';
import { RoleRes } from '@/services/system';
import { useToast } from '@/components/Toast';
import { TransferStudentReq, useTransferStudentMutation } from '@/services/class';

const useGetAdmins = (
  schoolId: string | null,
  pageNumber: number = 1,
  pageSize: number = 10
) => {
  const { data, error, isLoading, refetch } = useGetAdminsQuery(
    schoolId ? { schoolId, PageNumber: pageNumber, PageSize: pageSize } : null,
    { skip: !schoolId || schoolId === '', refetchOnMountOrArgChange: true }
  );

  return {
    admins: data,
    isLoading,
    error,
    refetch
  };
};

const useCreateAdmin = () => {
  const [createAdmin] = useCreateAdminMutation();
  const { roleList } = SystemHooks();

  const { showSuccess, showError, showInfo, showWarning } = useToast();

  const create = async (adminData: AdminData): Promise<boolean> => {
    let roleID: RoleRes = {
      id: '',
      roleName: '',
      roleCode: '',
      accessLevel: 0
    };
    if (roleList.length > 0) {
      roleID = roleList.find((role: RoleRes) => {
        if (role.roleCode === 'SCHOOL_ADMIN') {
          return role.id;
        }
      });
    }

    try {
      const payload = {
        ...adminData,
        roles: [roleID.id]
      };

      const res = await createAdmin(payload);

      console.log('res', res);
      if (!res?.error) {
        showSuccess('Tạo quản trị viên thành công');
        return true;
      } else {
        const messageDes = (
          res.error as { data: { message: string } }
        )?.data.message.split('.')[1];
        showError('Tạo quản trị viên thất bại', messageDes);
        return false;
      }
    } catch (e) {
      showError('Tạo quản trị viên thất bại');
      return false;
    }
  };
  return create;
};

const useGetAdmin = (accountId: string) => {
  const { data, error, isLoading, refetch } = useGetAdminQuery(
    accountId ? { accountId } : null,
    { skip: !accountId || accountId === '', refetchOnMountOrArgChange: true }
  );

  return {
    admin: data,
    isLoading,
    error,
    refetch
  };
};

const useUpdateAdmin = () => {
  const [updateAdmin] = useUpdateAdminMutation();
  const { roleList } = SystemHooks();

  const { showSuccess, showError, showInfo, showWarning } = useToast();

  const update = async (
    adminData: UpdateAdminData,
    IsSuperAdmin: boolean = false
  ): Promise<boolean> => {
    const roleID: RoleRes = roleList.find(
      (role: RoleRes) =>
        (IsSuperAdmin && role.roleCode === 'SUPER_ADMIN') ||
        (!IsSuperAdmin && role.roleCode === 'SCHOOL_ADMIN')
    ) || { id: '', roleName: '', roleCode: '', accessLevel: 0 };

    if (!roleID.id) {
      console.error('Không tìm thấy role phù hợp!');
      return false;
    }

    try {
      const payload = {
        ...adminData,
        roles: [roleID.id]
      };

      const res = await updateAdmin(payload);
      if (!res?.error) {
        showSuccess('Cập nhật quản trị viên thành công');
        return true;
      } else {
        const messageDes = (
          res.error as { data: { message: string } }
        )?.data.message.split('.')[1];
        showError('Cập nhật quản trị viên thất bại', messageDes);
        return false;
      }
    } catch (e) {
      showError('Cập nhật quản trị viên thất bại');
      return false;
    }
  };
  return update;
};

const useDeleteAdmin = () => {
  const [deleteAdmin] = useDeleteAdminMutation();
  const { showSuccess, showError } = useToast();

  const remove = async (accountId: string): Promise<boolean> => {
    try {
      const res = await deleteAdmin({ accountId });
      if (!res?.error) {
        showSuccess('Xóa quản trị viên thành công');
        return true;
      } else {
        const messageDes = (res.error as { data: { message: string } })?.data.message;
        showError('Xóa quản trị viên thất bại', messageDes);
        return false;
      }
    } catch (e) {
      showError('Xóa quản trị viên thất bại');
      return false;
    }
  };
  return remove;
};

const useGetTeachers = (
  schoolId: string | null,
  pageNumber: number | null,
  pageSize: number | null
) => {
  const { data, error, isLoading, refetch } = useGetTeachersQuery(
    schoolId ? { schoolId, PageNumber: pageNumber, PageSize: pageSize } : null,
    { skip: !schoolId || schoolId === '', refetchOnMountOrArgChange: true }
  );

  return {
    teachers: data,
    isLoading,
    error,
    refetch
  };
};

const useCreateTeacher = () => {
  const [createTeacher] = useCreateTeacherMutation();

  const { showSuccess, showError } = useToast();
  const create = async (teacherData: TeacherData): Promise<boolean> => {
    try {
      const payload = {
        ...teacherData,
        dob: Dayjs(teacherData.dob).format('YYYY-MM-DD')
      };

      const res = await createTeacher(payload);

      if (!res?.error) {
        showSuccess('Tạo giáo viên thành công');
        return true;
      } else {
        const messageDes = (
          res.error as { data: { message: string } }
        )?.data.message.split('.')[1];
        showError('Tạo giáo viên thất bại', messageDes);
        return false;
      }
    } catch (e) {
      showError('Tạo giáo viên thất bại');
      return false;
    }
  };
  return create;
};

const useImportTeachers = () => {
  const [importTeachers] = useImportTeachersMutation();

  const { showSuccess, showError } = useToast();
  const create = async (teacherData: ImportTeachersType): Promise<boolean> => {
    try {
      const res = await importTeachers(teacherData);

      if (!res?.error) {
        showSuccess('Tạo giáo viên thành công');
        return true;
      } else {
        const messageDes = (
          res.error as { data: { message: string } }
        )?.data.message.split('.')[1];
        showError('Tạo giáo viên thất bại', messageDes);
        return false;
      }
    } catch (e) {
      showError('Tạo giáo viên thất bại');
      return false;
    }
  };
  return create;
};

const useGetTeacher = (accountId: string) => {
  const { data, error, isLoading, refetch } = useGetTeacherQuery(
    accountId ? { accountId } : null,
    { skip: !accountId || accountId === '', refetchOnMountOrArgChange: true }
  );

  return {
    teacher: data,
    isLoading,
    error,
    refetch
  };
};

const useUpdateTeacher = () => {
  const { showSuccess, showError } = useToast();
  const [updateTeacher] = useUpdateTeacherMutation();
  const update = async (teacherData: TeacherOneReq): Promise<boolean> => {
    try {
      const payload = {
        ...teacherData,
        dob: Dayjs(teacherData.dob).format('YYYY-MM-DD')
      };

      const res = await updateTeacher(payload);
      if (!res?.error) {
        showSuccess('Cập nhật giáo viên thành công');
        return true;
      } else {
        const messageDes = (
          res.error as { data: { message: string } }
        )?.data.message.split('.')[1];
        showError('Cập nhật giáo viên thất bại', messageDes);
        return false;
      }
    } catch (e) {
      showError('Cập nhật giáo viên thất bại');
      return false;
    }
  };
  return update;
};

const useDeleteTeacher = () => {
  const { showSuccess, showError } = useToast();
  const [deleteTeacher] = useDeleteTeacherMutation();

  const remove = async (accountId: string): Promise<boolean> => {
    try {
      const res = await deleteTeacher({ accountId });
      if (!res?.error) {
        showSuccess('Xóa giáo viên thành công');
        return true;
      } else {
        const messageDes = (res.error as { data: { message: string } })?.data.message;
        showError('Xóa giáo viên thất bại', messageDes);
        return false;
      }
    } catch (e) {
      showError('Xóa giáo viên thất bại');
      return false;
    }
  };
  return remove;
};

const useGetStudents = (
  _studentReq: {
    schoolId: string | null;
    academicYearId: string | null;
    StudentClassId: string | null;
  },
  pageNumber: number = 1,
  pageSize: number = 10
) => {
  const { data, error, isLoading, refetch } = useGetStudentsQuery(
    (_studentReq.StudentClassId || _studentReq.StudentClassId === null) &&
      (_studentReq.academicYearId || _studentReq.academicYearId === null) &&
      _studentReq.schoolId
      ? ({ ..._studentReq, PageNumber: pageNumber, PageSize: pageSize } as StudentReq)
      : null,
    {
      skip: !_studentReq.schoolId,
      refetchOnMountOrArgChange: true
    }
  );

  return {
    students: data,
    isLoading,
    error,
    refetch
  };
};

const useCreateStudent = () => {
  const [createStudent] = useCreateStudentMutation();
  const { showSuccess, showError } = useToast();

  const create = async (studentData: StudentData): Promise<boolean> => {
    try {
      const payload = {
        ...studentData,
        dob: studentData.dob ? Dayjs(studentData.dob).format('YYYY-MM-DD') : undefined
      };

      const res = await createStudent(payload);
      if (!res?.error) {
        showSuccess('Tạo học sinh thành công');
        return true;
      } else {
        const messageDes = (
          res.error as { data: { message: string } }
        )?.data.message.split('.')[1];
        showError('Tạo học sinh thất bại', messageDes);
        return false;
      }
    } catch (e) {
      showError('Tạo học sinh thất bại');
      return false;
    }
  };
  return create;
};

const useImportStudents = () => {
  const [importStudents] = useImportStudentsMutation();

  const { showSuccess, showError } = useToast();
  const create = async (studentData: ImportStudentsType): Promise<boolean> => {
    try {
      const res = await importStudents(studentData);

      if (!res?.error) {
        showSuccess('Nhập học sinh thành công');
        return true;
      } else {
        const messageDes = (
          res.error as { data: { message: string } }
        )?.data.message.split('.')[1];
        showError('Nhập học sinh thất bại', messageDes);
        return false;
      }
    } catch (e) {
      showError('Nhập học sinh thất bại');
      return false;
    }
  };
  return create;
};

const useGetStudent = (accountId: string) => {
  const { data, isLoading, error, refetch } = useGetStudentQuery(
    { accountId },
    { skip: !accountId || accountId === '', refetchOnMountOrArgChange: true }
  );

  return {
    student: data,
    isLoading,
    error,
    refetch
  };
};

const useUpdateStudent = () => {
  const { showSuccess, showError } = useToast();
  const [updateStudent] = useUpdateStudentMutation();

  const update = async (studentData: StudentOneReq): Promise<boolean> => {
    try {
      const payload = {
        ...studentData,
        dob: studentData.dob ? Dayjs(studentData.dob).format('YYYY-MM-DD') : '',
        unionJoinDate: studentData.unionJoinDate
          ? Dayjs(studentData.unionJoinDate).format('YYYY-MM-DD')
          : ''
      };

      const res = await updateStudent(payload);
      if (!res?.error) {
        showSuccess('Cập nhật học sinh thành công');
        return true;
      } else {
        const messageDes = (
          res.error as { data: { message: string } }
        )?.data.message.split('.')[1];
        showError('Cập nhật học sinh thất bại', messageDes);
        return false;
      }
    } catch (e) {
      showError('Cập nhật học sinh thất bại');
      return false;
    }
  };
  return update;
};

const useDeleteStudent = () => {
  const { showSuccess, showError } = useToast();
  const [deleteStudent] = useDeleteStudentMutation();

  const remove = async (accountId: string): Promise<boolean> => {
    try {
      const res = await deleteStudent({ accountId });
      if (!res?.error) {
        showSuccess('Xóa học sinh thành công');
        return true;
      } else {
        const messageDes = (res.error as { data: { message: string } })?.data.message;
        showError('Xóa học sinh thất bại', messageDes);
        return false;
      }
    } catch (e) {
      showError('Xóa học sinh thất bại');
      return false;
    }
  };
  return remove;
};

const useTransferStudentHook = () => {
  const { showSuccess, showError } = useToast();
  const [transfer] = useTransferStudentMutation();

  const update = async (data: TransferStudentReq): Promise<boolean> => {
    try {
      const res = await transfer(data);
      if (!res?.error) {
        showSuccess('Cập nhật lớp cho học sinh thành công');
        return true;
      } else {
        const messageDes = (
          res.error as { data: { message: string } }
        )?.data.message.split('.')[1];
        showError('Cập nhật lớp cho học sinh thất bại', messageDes);
        return false;
      }
    } catch (e) {
      showError('Cập nhật lớp cho học sinh thất bại');
      return false;
    }
  };
  return update;
};

const useGetStudentDashBoard = (AcademicYearId: string, SchoolId: string) => {
  const { data, error, refetch } = useGetStudentDashboardQuery(
    { AcademicYearId, SchoolId },
    { skip: !AcademicYearId || !SchoolId }
  );
  return {
    dashboard: data,
    error,
    refetch
  };
};

const useUpdatePassword = () => {
  const [updatePassword] = useUpdatePasswordAccountMutation();
  const { showSuccess, showError } = useToast();

  const update = async (data: {
    accountID: string;
    password: string;
  }): Promise<boolean> => {
    try {
      const res = await updatePassword(data);
      if (!res?.error) {
        showSuccess('Cập nhật mật khẩu thành công');
        return true;
      } else {
        showError('Cập nhật mật khẩu thất bại');
        return false;
      }
    } catch (e) {
      showError('Cập nhật mật khẩu thất bại');
      return false;
    }
  };

  return update;
};

const useUpdatePasswordProfile = () => {
  const [updatePasswordProfile] = useUpdatePasswordProfileMutation();
  const { showSuccess, showError } = useToast();

  const update = async (data: {
    accountID: string | null;
    oldPassword: string;
    newPassword: string;
  }): Promise<boolean> => {
    try {
      const res = await updatePasswordProfile(data);
      if (!res?.error) {
        showSuccess('Cập nhật mật khẩu thành công');
        return true;
      } else {
        const messageDes =
          (res.error as { data: { message: string } })?.data.message ||
          'Lỗi không xác định';
        showError('Cập nhật mật khẩu thất bại', messageDes);
        return false;
      }
    } catch (e) {
      showError('Cập nhật mật khẩu thất bại');
      return false;
    }
  };

  return update;
};

const useUpdateStatus = () => {
  const { showSuccess, showError } = useToast();
  const [updateStatus] = useUpdateStatusAccountMutation();

  const update = async (data: {
    accountID: string;
    accountStatusID: string;
  }): Promise<boolean> => {
    try {
      const res = await updateStatus(data);
      if (!res?.error) {
        showSuccess('Cập nhật trạng thái thành công');
        return true;
      } else {
        const messageDes = (res.error as { data: { message: string } })?.data.message;
        showError('Cập nhật trạng thái thất bại', messageDes);
        return false;
      }
    } catch (e) {
      showError('Cập nhật trạng thái thất bại');
      return false;
    }
  };
  return update;
};

export {
  useUpdatePassword,
  useUpdatePasswordProfile,
  useUpdateStatus,

  //Admin
  useGetAdmins,
  useCreateAdmin,
  useGetAdmin,
  useUpdateAdmin,
  useDeleteAdmin,

  //Teacher
  useGetTeachers,
  useCreateTeacher,
  useImportTeachers,
  useGetTeacher,
  useUpdateTeacher,
  useDeleteTeacher,

  //Student
  useGetStudents,
  useCreateStudent,
  useImportStudents,
  useGetStudent,
  useUpdateStudent,
  useDeleteStudent,
  useGetStudentDashBoard,
  useTransferStudentHook
};
