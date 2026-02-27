import * as yup from 'yup';
import dayjs, { Dayjs } from 'dayjs';

export const updateAccountSchema = yup.object().shape({
  fullName: yup.string().required('Họ và tên không được để trống'),
  phone: yup
    .string()
    .matches(/^[0-9]{10}$/, 'Số điện thoại không hợp lệ')
    .optional(),
  email: yup.string().nullable().email('Email không hợp lệ'),
  address: yup.string().optional(),
  roles: yup.array().of(yup.string().required())
});

export const transferStudentSchema = yup.object().shape({
  classID: yup.string().required('Lớp không được để trống')
});

export const updateTeacherAccountSchema = yup.object().shape({
  fullName: yup.string().required('Họ và tên không được để trống'),
  phone: yup
    .string()
    .matches(/^[0-9]{10}$/, 'Số điện thoại không hợp lệ')
    .optional(),
  email: yup.string().nullable().email('Email không hợp lệ'),
  address: yup.string().optional(),
  citizenID: yup
    .string()
    .matches(/^[0-9]{12}$/, 'CCCD phải bao gồm đúng 12 chữ số')
    .required('CCCD không được để trống'),
  dob: yup
    .date()
    .nullable()
    .max(new Date(), 'Ngày sinh không hợp lệ')
    .required('Ngày sinh không được để trống')
});

export const updateStudentAccountSchema = yup.object().shape({
  fullName: yup.string().required('Họ và tên không được để trống'),
  phone: yup
    .string()
    .matches(/^[0-9]{10}$/, 'Số điện thoại không hợp lệ')
    .optional(),
  email: yup.string().nullable().email('Email không hợp lệ'),
  address: yup.string().optional(),
  citizenID: yup
    .string()
    .matches(/^[0-9]{12}$/, 'CCCD phải bao gồm đúng 12 chữ số')
    .nullable(),
  dob: yup
    .date()
    .nullable()
    .max(new Date(), 'Ngày sinh không hợp lệ')
    .required('Ngày sinh không được để trống'),
  parentPhone: yup
    .string()
    .matches(/^[0-9]{10}$/, 'Số điện thoại không hợp lệ')
    .optional(),
  hometown: yup.string().optional(),
  presidentPlace: yup.string().optional(),
  unionJoinDate: yup
    .date()
    .nullable()
    .max(new Date(), 'Ngày vào Đoàn không hợp lệ')
    .required('Ngày vào Đoàn không được để trống')
});

export const createAdminSchema = yup.object().shape({
  username: yup.string().required('Tài khoản không được để trống'),
  password: yup.string().required('Mật khẩu không được để trống'),
  fullName: yup.string().required('Họ và tên không được để trống'),
  phone: yup
    .string()
    .matches(/^[0-9]{10}$/, 'Số điện thoại không hợp lệ')
    .optional(),
  email: yup.string().required('Email không được để trống').email('Email không hợp lệ'),
  address: yup.string().optional(),
  schoolId: yup.string().required('Trường học không được để trống'),
  roles: yup.array().of(yup.string().required())
});

export const updateAdminSchema = yup.object().shape({
  fullName: yup.string().required('Họ và tên không được để trống'),
  phone: yup
    .string()
    .matches(/^[0-9]{10}$/, 'Số điện thoại không hợp lệ')
    .notRequired(),
  email: yup.string().email('Email không hợp lệ').required('Email không được để trống'),
  address: yup.string().optional(),
  schoolId: yup.string().required('Trường học không được để trống'),
  roles: yup.array().of(yup.string().required())
});

export const createTeacherSchema = yup.object().shape({
  username: yup.string().required('Tài khoản không được để trống'),
  password: yup.string().required('Mật khẩu không được để trống'),
  fullName: yup.string().required('Họ và tên không được để trống'),
  phone: yup
    .string()
    .matches(/^[0-9]{10}$/, 'Số điện thoại không hợp lệ')
    .optional(),
  email: yup.string().email('Email không hợp lệ').optional(),
  address: yup.string().optional(),
  dob: yup.string().optional(),
  citizenID: yup
    .string()
    .matches(/^\d{12}$/, 'CMND/CCCD phải có 12 chữ số')
    .optional(),
  schoolId: yup.string().required('Trường học không được để trống'),
  roles: yup
    .array()
    .of(yup.string().required('Vai trò không được để trống'))
    .required('Vai trò là bắt buộc')
});

export const updateTeacherSchema = yup.object().shape({
  fullName: yup.string().required('Họ và tên không được để trống'),
  phone: yup
    .string()
    .matches(/^[0-9]{10}$/, 'Số điện thoại không hợp lệ')
    .notRequired(),
  email: yup.string().email('Email không hợp lệ').notRequired(),
  address: yup.string(),
  dob: yup
    .mixed<Dayjs | string>()
    .nullable()
    .test('is-valid-date', 'Ngày sinh không hợp lệ', value =>
      value ? dayjs(value, 'YYYY-MM-DD', true).isValid() : true
    ),
  citizenID: yup.string().notRequired(),
  // .matches(/^\d{12}$/, 'CMND/CCCD phải có 12 chữ số')
  schoolId: yup.string(),
  roles: yup
    .array()
    .of(yup.string().required('Vai trò không được để trống'))
    .required('Vai trò là bắt buộc')
});

export const createStudentSchema = yup.object().shape({
  username: yup.string().required('Tài khoản không được để trống'),
  fullName: yup.string().required('Họ và tên không được để trống'),
  password: yup.string().required('Mật khẩu không được để trống'),
  phone: yup
    .string()
    .matches(/^(\+84|0)[1-9][0-9]{8}$/, 'Số điện thoại không hợp lệ')
    .optional(),
  email: yup.string().email('Email không hợp lệ').optional(),
  address: yup.string().optional(),
  publicStudentID: yup.string().optional(),
  dob: yup.string().optional(),
  citizenID: yup.string().optional().length(12, 'CMND/CCCD phải có 12 ký tự'),
  parentPhone: yup
    .string()
    // .matches(/^(\+84|0)[1-9][0-9]{8}$/, 'Số điện thoại phụ huynh không hợp lệ')
    .optional(),
  hometown: yup.string().optional(),
  presidentPlace: yup.string().optional(),
  unionJoinDate: yup.string().optional(),
  schoolId: yup.string().required('Mã trường không được để trống'),
  roles: yup
    .array()
    .of(yup.string().required('Vai trò không được để trống'))
    .required('Vai trò là bắt buộc')
});

export const updateStudentSchema = yup.object().shape({
  fullName: yup.string().required('Họ và tên không được để trống'),
  phone: yup
    .string()
    .notRequired()
    .matches(/^(\+84|0)[1-9][0-9]{8}$/, 'Số điện thoại không hợp lệ'),
  email: yup.string().notRequired().email('Email không hợp lệ'),
  address: yup.string().optional(),
  publicStudentID: yup.string().optional(),
  dob: yup
    .mixed<Dayjs | string>()
    .nullable()
    .test('is-valid-date', 'Ngày sinh không hợp lệ', value =>
      value ? dayjs(value, 'YYYY-MM-DD', true).isValid() : true
    ),
  citizenID: yup.string().optional().length(12, 'CMND/CCCD phải có 12 ký tự'),
  parentPhone: yup
    .string()
    // .matches(/^(\+84|0)[1-9][0-9]{8}$/, 'Số điện thoại phụ huynh không hợp lệ')
    .optional(),
  hometown: yup.string().optional(),
  presidentPlace: yup.string().optional(),
  unionJoinDate: yup
    .mixed<Dayjs | string>()
    .nullable()
    .test('is-valid-date', 'Ngày gia nhập đoàn không hợp lệ', value =>
      value ? dayjs(value, 'YYYY-MM-DD', true).isValid() : true
    ),
  schoolId: yup.string().required('Mã trường không được để trống'),
  roles: yup
    .array()
    .of(yup.string().required('Vai trò không được để trống'))
    .required('Vai trò là bắt buộc')
});

export const updatePasswordSchema = yup.object().shape({
  newPassword: yup.string().required('Mật khẩu mới không được để trống'),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('newPassword'), ''], 'Mật khẩu không khớp')
    .required('Xác nhận mật khẩu không được để trống')
});

export const changePasswordProfileSchema = yup.object().shape({
  oldPassword: yup.string().required('Mật khẩu mới không được để trống'),
  newPassword: yup.string().required('Mật khẩu mới không được để trống'),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('newPassword'), ''], 'Mật khẩu không khớp')
    .required('Xác nhận mật khẩu không được để trống')
});

export const updateStatusSchema = yup.object().shape({
  accountStatusID: yup.string().required('Trạng thái không được để trống')
});
