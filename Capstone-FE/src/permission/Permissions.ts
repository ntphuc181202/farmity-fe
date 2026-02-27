import { useGetInfo } from '@/hooks/info/useGetInfo';
import { RootState } from '@/libs/state/store';
import { getCookie } from '@/private/cookies';
import { Role } from '@/types/auth/type';
import { useSelector } from 'react-redux';

type TYPES = keyof typeof PERMISSIONS;
type Permission = (typeof PERMISSIONS)[TYPES][number];

const PERMISSIONS = {
  SCHOOL: ['CREATE_SCHOOL', 'READ_SCHOOL', 'DISABLE_SCHOOL', 'RETRIEVE_SCHOOL'] as const,
  ACCOUNT: [
    'CREATE_ADMIN_ACCOUNT',
    'DELETE_ADMIN_ACCOUNT',
    'DISABLE_ADMIN_ACCOUNT',
    'RETRIEVE_ADMIN_ACCOUNT',
    'UPDATE_ADMIN_ACCOUNT',

    'CREATE_ACCOUNT',
    'DELETE_ACCOUNT',
    'DISABLE_ACCOUNT',
    'RETRIEVE_ACCOUNT',
    'UPDATE_ACCOUNT'
  ] as const,
  TEST: ['CREATE_TEST', 'READ_TEST', 'DISABLE_TEST', 'RETRIEVE_TEST'] as const
} as const;

export function hasPermission(permission: Permission): boolean {
  try {
    const rawPermissions = getCookie('permissions') || '[]';
    const permissions: string[] = JSON.parse(decodeURIComponent(rawPermissions));

    return permissions.includes(permission);
  } catch (error) {
    console.error('Failed to check permission:', error);
    return false;
  }
}

export const hasRole = (...role: Role[]): boolean => {
  const { getRole } = useGetInfo();
  try {
    return role.includes(getRole());
  } catch (error) {
    return false;
  }
};
