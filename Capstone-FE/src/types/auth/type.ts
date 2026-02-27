export type SignInProps = {
  username: string;
  password: string;
};

export type GetUserProps = {
  token: string;
};

export type Role =
  | 'SUPER_ADMIN'
  // 'ADMIN'
  | 'SCHOOL_ADMIN'
  // 'TEACHER'
  | 'ACTIVITY_MANAGER'
  | 'HOMEROOM_TEACHER'
  | 'SUBJECT_TEACHER'
  // 'STUDENT'
  | 'ATTENDANCE_STUDENT'
  | 'NORMAL_STUDENT';

export const ROLE = [
  'SUPER_ADMIN',

  'SCHOOL_ADMIN',

  'ACTIVITY_MANAGER',
  'HOMEROOM_TEACHER',
  'SUBJECT_TEACHER',
  
  'ATTENDANCE_STUDENT',
  'NORMAL_STUDENT'
];

export type Roles = Role[];
