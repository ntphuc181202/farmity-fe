import { useToast } from '@/components/Toast';
import { useGetExamsQuery } from '@/services/class';
import {
  PermissionData,
  useCreatePermissionMutation,
  useGetAllRoleCreateStudentQuery,
  useGetAllRoleCreateTeacherQuery,
  useGetAllSchoolQuery,
  useGetAllStatusQuery,
  useGetPermissionsQuery,
  useGetRolesQuery
} from '@/services/system';

export const SystemHooks = () => {
  const { showSuccess, showError, showInfo, showWarning } = useToast();

  const { data: roles } = useGetRolesQuery(
    {},
    {
      refetchOnMountOrArgChange: true
    }
  );

  const { data: permissions, refetch: permissionRefetch } = useGetPermissionsQuery(
    {},
    {
      refetchOnMountOrArgChange: true
    }
  );

  const { data: schoolList } = useGetAllSchoolQuery(undefined, {
    refetchOnMountOrArgChange: true
  });

  const { data: roleTeacherList } = useGetAllRoleCreateTeacherQuery(undefined, {
    refetchOnMountOrArgChange: true
  });

  const { data: roleStudentList } = useGetAllRoleCreateStudentQuery(undefined, {
    refetchOnMountOrArgChange: true
  });

  const { data: statusList } = useGetAllStatusQuery(
    {},
    {
      refetchOnMountOrArgChange: true
    }
  );

  const { data: examList } = useGetExamsQuery(null, {
    refetchOnMountOrArgChange: true
  });

  const [createNewPermission] = useCreatePermissionMutation();

  const getRole = () => {
    try {
      return roles;
    } catch (e) {
      console.error('Error fetching roles:', e);
      return [];
    }
  };

  const getPermissions = () => {
    try {
      return permissions;
    } catch (e) {
      console.error('Error fetching permissions:', e);
      return [];
    }
  };

  const createPermission = async (permission: PermissionData): Promise<boolean> => {
    try {
      const res = await createNewPermission(permission).unwrap();
      if (res) {
        await permissionRefetch();
        showSuccess('Tạo quyền thành công!');
        return true;
      } else {
        showError('Tạo quyền thất bại!');
        return false;
      }
    } catch (e) {
      showError('Tạo quyền thất bại!', 'Kiểm tra lại thông tin đã nhập!');
      return false;
    }
  };

  return {
    roleList: getRole() || [],
    permissions: getPermissions() || [],
    schoolList: schoolList || [],
    roleTeacherList: roleTeacherList || [],
    roleStudentList: roleStudentList || [],
    examList: examList || [],
    statusList: statusList || [],
    createPermission,
    permissionRefetch
  };
};
