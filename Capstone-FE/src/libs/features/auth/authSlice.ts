import { Role } from '@/types/auth/type';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type AuthState = {
  accountId: string | null;
  username: string | null;
  fullName?: string | null;
  email: string | null;
  phone: string | null;
  address: string | null;

  image: string | null;

  roles: Role[];

  isFisrtLogin: boolean;

  schoolId?: string | null;
  schoolName?: string | null;
  classroomID?: string | null;
  studentType?: string | null;
  teacherType?: string | null;
};

const initialState: AuthState = {
  accountId: null,
  username: null,
  fullName: null,
  email: null,
  phone: null,
  address: null,

  image: null,

  roles: [],

  isFisrtLogin: false,

  schoolId: '',
  schoolName: '',
  classroomID: null,
  studentType: null,
  teacherType: null
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, action: PayloadAction<AuthState>) => {
      Object.assign(state, action.payload);
    },
    setAvatar: (state, action: PayloadAction<string>) => {
      state.image = action.payload;
    },
    logout: () => initialState,
    setSchool: (
      state,
      action: PayloadAction<{ schoolId: string; schoolName: string }>
    ) => {
      state.schoolId = action.payload.schoolId;
      state.schoolName = action.payload.schoolName;
    }
  }
});

export const { setCredentials, setSchool, logout } = authSlice.actions;
export default authSlice.reducer;
