import { useToast } from '@/components/Toast';
import {
  AssignHomeRoomProp,
  CreateClassProp,
  SubjectData,
  SubjectReq,
  UpdateClassRequest,
  useAssignHomeRoomMutation,
  useCreateClassMutation,
  useCreateSubjectMutation,
  useDeleteClassMutation,
  useDeleteSubjectMutation,
  useGetClassByIdQuery,
  useGetClassesQuery,
  useGetClassSpecificQuery,
  useGetStudentInClassQuery,
  useGetSubjectQuery,
  useGetSubjectsQuery,
  useUnAssignHomeRoomMutation,
  useUpdateClassMutation,
  useUpdateSubjectMutation
} from '@/services/class';

const useGetClasses = (
  schoolId: string | null,
  academicYearId: string | null,
  gradeId: string | null,
  pageNumber: number = 1,
  pageSize: number = 10
) => {
  const { data, error, isLoading, refetch } = useGetClassesQuery(
    schoolId && academicYearId && (gradeId == null || gradeId)
      ? {
          schoolId,
          academicYearId,
          gradeId,
          pageNumber: pageNumber,
          pageSize: pageSize
        }
      : null,
    {
      skip:
        !schoolId ||
        !academicYearId ||
        schoolId === '' ||
        academicYearId === '' ||
        (gradeId === '' && gradeId !== null),
      refetchOnMountOrArgChange: true
    }
  );

  return {
    classes: data?.pageData,
    isLoading,
    error,
    refetch
  };
};

const useGetClassHook = ({ classId }: { classId: string }) => {
  const { data, error, isLoading, refetch } = useGetClassByIdQuery(
    { classId: classId },
    {
      skip: !classId || classId === '',
      refetchOnMountOrArgChange: true
    }
  );

  return {
    classData: data,
    isLoading,
    error,
    refetch
  };
};

const useGetStudentInClassHook = ({ classId }: { classId: string }) => {
  const { data, error, isLoading, refetch } = useGetStudentInClassQuery(
    { classId: classId },
    {
      skip: !classId || classId === '',
      refetchOnMountOrArgChange: true
    }
  );

  return {
    data: data,
    isLoading,
    error,
    refetch
  };
};

const useGetAllClasses = (schoolId: string | null, academicYearId: string | null) => {
  const { data, error, isLoading, refetch } = useGetClassesQuery(
    schoolId && academicYearId
      ? {
          schoolId,
          academicYearId,
          pageNumber: null,
          pageSize: null
        }
      : null,
    {
      skip: !schoolId || !academicYearId || schoolId === '' || academicYearId === '',
      refetchOnMountOrArgChange: true
    }
  );

  return {
    classes: data?.pageData,
    isLoading,
    error,
    refetch
  };
};

const useGetClassSpecial = ({ academicYearID }: { academicYearID: string }) => {
  const { data, error, isLoading, refetch } = useGetClassSpecificQuery(
    academicYearID
      ? {
          academicYearID
        }
      : null,
    {
      skip: !academicYearID || academicYearID === '',
      refetchOnMountOrArgChange: true
    }
  );

  return {
    class: data?.classes,
    isLoading,
    error,
    refetch
  };
};

const useGetSubjects = ({ schoolId }: { schoolId: string }) => {
  const { data, error, isLoading, refetch } = useGetSubjectsQuery(
    schoolId
      ? {
          request: schoolId
        }
      : null,
    {
      skip: !schoolId || schoolId === '',
      refetchOnMountOrArgChange: true
    }
  );

  return {
    subjects: data,
    isLoading,
    error,
    refetch
  };
};

const useCreateSubject = () => {
  const { showSuccess, showError, showInfo, showWarning } = useToast();
  const [createSubject] = useCreateSubjectMutation();

  const create = async (subject: SubjectData): Promise<boolean> => {
    try {
      const res = await createSubject(subject);
      console.log(res);

      if (!res?.error) {
        showSuccess('Tạo lớp thành công');
        return true;
      } else {
        const messageDes = (
          res.error as {
            data: {
              dataResponse: any;
            };
          }
        )?.data.dataResponse.split(': ')[1];
        showError('Tạo lớp thất bại', messageDes);
        return false;
      }
    } catch (error) {
      showError('Tạo lớp thất bại');
      return false;
    }
  };

  return create;
};

const useGetSubject = ({ subjectId }: { subjectId: string }) => {
  const { data, error, isLoading, refetch } = useGetSubjectQuery(
    subjectId && subjectId !== '' ? { subjectId } : null,
    {
      skip: !subjectId || subjectId === '',
      refetchOnMountOrArgChange: true
    }
  );

  return {
    subject: data,
    isLoading,
    error,
    refetch
  };
};

const useUpdateSubject = () => {
  const { showSuccess, showError, showInfo, showWarning } = useToast();
  const [updateSubject] = useUpdateSubjectMutation();

  const update = async (subject: SubjectReq): Promise<boolean> => {
    try {
      const res = await updateSubject(subject);

      if (!res?.error) {
        showSuccess('Cập nhật lớp thành công');
        return true;
      } else {
        const messageDes = (
          res.error as {
            data: {
              dataResponse: any;
            };
          }
        )?.data.dataResponse.split(': ')[1];
        showError('Cập nhật lớp thất bại', messageDes);
        return false;
      }
    } catch (error) {
      showError('Cập nhật lớp thất bại');
      return false;
    }
  };

  return update;
};

const useDeleteSubject = () => {
  const { showSuccess, showError, showInfo, showWarning } = useToast();
  const [deleteSubject] = useDeleteSubjectMutation();

  const deleteSub = async (subjectId: string): Promise<boolean> => {
    try {
      const res = await deleteSubject({ subjectId });

      if (!res?.error) {
        showSuccess('Xóa lớp thành công');
        return true;
      } else {
        const messageDes = (
          res.error as {
            data: {
              dataResponse: any;
            };
          }
        )?.data.dataResponse.split(': ')[1];
        showError('Xóa lớp thất bại', messageDes);
        return false;
      }
    } catch (error) {
      showError('Xóa lớp thất bại');
      return false;
    }
  };

  return deleteSub;
};

const useCreateClassHook = () => {
  const [createTeacher] = useCreateClassMutation();

  const { showSuccess, showError } = useToast();
  const create = async (classData: CreateClassProp): Promise<boolean> => {
    try {
      const payload = {
        ...classData
      };

      const res = await createTeacher(payload);

      if (!res?.error) {
        showSuccess('Tạo lớp thành công');
        return true;
      } else {
        const messageDes = (
          res.error as { data: { message: string } }
        )?.data.message.split('.')[1];
        showError('Tạo lớp thất bại', messageDes);
        return false;
      }
    } catch (e) {
      showError('Tạo lớp thất bại');
      return false;
    }
  };
  return create;
};

const useUpdateClassHook = () => {
  const [updateClass] = useUpdateClassMutation();

  const { showSuccess, showError } = useToast();
  const update = async (classData: UpdateClassRequest): Promise<boolean> => {
    try {
      const payload = {
        ...classData
      };

      const res = await updateClass(payload);

      if (!res?.error) {
        showSuccess('Cập nhật lớp thành công');
        return true;
      } else {
        const messageDes = (
          res.error as { data: { message: string } }
        )?.data.message.split('.')[1];
        showError('Cập nhật lớp thất bại', messageDes);
        return false;
      }
    } catch (e) {
      showError('Cập nhật lớp thất bại');
      return false;
    }
  };
  return update;
};

const useDeleteClassHook = () => {
  const { showSuccess, showError, showInfo, showWarning } = useToast();
  const [deleteClass] = useDeleteClassMutation();

  const deleteClassFunc = async (classId: string): Promise<boolean> => {
    try {
      const res = await deleteClass({ classId });

      if (!res?.error) {
        showSuccess('Xóa lớp thành công');
        return true;
      } else {
        const messageDes = (
          res.error as {
            data: {
              dataResponse: any;
            };
          }
        )?.data.dataResponse.split(': ')[1];
        showError('Xóa lớp thất bại', messageDes);
        return false;
      }
    } catch (error) {
      showError('Xóa lớp thất bại');
      return false;
    }
  };

  return deleteClassFunc;
};

const useUnAssignHomeRoomHook = () => {
  const { showSuccess, showError, showInfo, showWarning } = useToast();
  const [unAssign] = useUnAssignHomeRoomMutation();

  const useUnAssignHomeRoomFunc = async (teacherClassID: string): Promise<boolean> => {
    try {
      const res = await unAssign({ teacherClassId: teacherClassID });

      if (!res?.error) {
        showSuccess('Miễn nhiệm thành công');
        return true;
      } else {
        const messageDes = (
          res.error as {
            data: {
              dataResponse: any;
            };
          }
        )?.data.dataResponse.split(': ')[1];
        showError('Miễn nhiệm thất bại', messageDes);
        return false;
      }
    } catch (error) {
      showError('Miễn nhiệm thất bại');
      return false;
    }
  };

  return useUnAssignHomeRoomFunc;
};

const useAssignHomeRoomHook = () => {
  const { showSuccess, showError, showInfo, showWarning } = useToast();
  const [assign] = useAssignHomeRoomMutation();

  const createFunc = async (data: AssignHomeRoomProp): Promise<boolean> => {
    try {
      const res = await assign(data);
      console.log(res);

      if (!res?.error) {
        showSuccess('Bổ nhiệm thành công');
        return true;
      } else {
        const messageDes = (
          res.error as {
            data: {
              dataResponse: any;
            };
          }
        )?.data.dataResponse.split(': ')[1];
        showError('Bổ nhiệm thất bại', messageDes);
        return false;
      }
    } catch (error) {
      showError('Bổ nhiệm thất bại');
      return false;
    }
  };

  return createFunc;
};
export {
  useGetClasses,
  useGetAllClasses,
  useGetClassSpecial,
  useGetSubjects,
  useCreateSubject,
  useGetSubject,
  useUpdateSubject,
  useDeleteSubject,
  useCreateClassHook,
  useGetClassHook,
  useUpdateClassHook,
  useDeleteClassHook,
  useUnAssignHomeRoomHook,
  useAssignHomeRoomHook,
  useGetStudentInClassHook
};
