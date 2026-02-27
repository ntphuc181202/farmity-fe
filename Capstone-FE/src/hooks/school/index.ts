import { useToast } from '@/components/Toast';
import {
  useGetAllSchoolsQuery,
  useGetSchoolQuery,
  useCreateSchoolMutation,
  useUpdateSchoolMutation,
  CreateSchoolRequest,
  UpdateSchoolRequest,
  useDeleteSchoolMutation
} from '@/services/school';

const useGetSchools = (pageNumber?: number | 1, pageSize?: number | 10) => {
  const { data, error, isLoading, refetch } = useGetAllSchoolsQuery(
    { pageNumber: pageNumber, pageSize: pageSize },
    { refetchOnMountOrArgChange: true }
  );

  return {
    schools: data,
    isLoading,
    error,
    refetch
  };
};

const useGetSchool = (schoolId: string) => {
  const { data, error, isLoading, refetch } = useGetSchoolQuery(
    schoolId ? { schoolId } : null,
    { skip: !schoolId || schoolId === '', refetchOnMountOrArgChange: true }
  );
  return {
    school: data,
    isLoading,
    error,
    refetch
  };
};

const useCreateSchool = () => {
  const [createSchool] = useCreateSchoolMutation();

  const { showSuccess, showError } = useToast();
  const create = async (schoolData: CreateSchoolRequest): Promise<boolean> => {
    try {
      const payload = {
        ...schoolData
      };

      const res = await createSchool(payload);

      if (!res?.error) {
        showSuccess('Tạo trường học thành công');
        return true;
      } else {
        const messageDes = (res.error as { data: { message: string } })?.data.message;
        showError('Tạo trường học thất bại', messageDes);
        return false;
      }
    } catch (e) {
      showError('Tạo trường học thất bại');
      return false;
    }
  };
  return create;
};

const useUpdateSchool = () => {
  const { showSuccess, showError } = useToast();
  const [updateSchool] = useUpdateSchoolMutation();
  const update = async (schoolData: UpdateSchoolRequest): Promise<boolean> => {
    try {
      const payload = {
        ...schoolData
      };

      const res = await updateSchool(payload);
      if (!res?.error) {
        showSuccess('Cập nhật trường học thành công');
        return true;
      } else {
        const messageDes = (res.error as { data: { message: string } })?.data.message;
        showError('Cập nhật trường học thất bại', messageDes);
        return false;
      }
    } catch (e) {
      showError('Cập nhật trường học thất bại');
      return false;
    }
  };
  return update;
};

const useDeleteSchool = () => {
  const { showSuccess, showError } = useToast();
  const [deleteSchool] = useDeleteSchoolMutation();

  const deleteSchoolById = async (schoolId: string): Promise<boolean> => {
    try {
      const res = await deleteSchool({ schoolId });
      if (!res?.error) {
        showSuccess('Xóa trường học thành công');
        return true;
      } else {
        const messageDes = (res.error as { data: { message: string } })?.data.message;
        showError('Xóa trường học thất bại', messageDes);
        return false;
      }
    } catch (e) {
      showError('Xóa trường học thất bại');
      return false;
    }
  };
  return deleteSchoolById;
};

export {
  //School
  useGetSchools,
  useGetSchool,
  useCreateSchool,
  useUpdateSchool,
  useDeleteSchool
};
