import * as yup from 'yup';

import { phoneNumberRegex } from './regex';

export const signInSchema = yup.object().shape({
  username: yup.string().required('Tài khoản không được để trống'),
  password: yup.string().required('Mật khẩu không được để trống')
  // .min(6, 'Mật khẩu phải có ít nhất 6 ký tự')
});

export const sendEmailRecoverySchema = yup.object().shape({
  usernameOrEmail: yup.string().required('Tài khoản không được để trống')
});

export const validateVerifyCodeSchema = yup.object().shape({
  otp: yup
    .string()
    .required('Mã OTP là bắt buộc')
    .matches(/^\d{6}$/, 'Mã OTP phải gồm 6 chữ số')
});

export const changePasswordSchema = yup.object().shape({
  password: yup.string().required('Mật khẩu không được để trống'),
  // .min(6, 'Mật khẩu phải có ít nhất 6 ký tự'),
  confirmPassword: yup
    .string()
    .required('Mật khẩu không được để trống')
    .oneOf([yup.ref('password'), ''], 'Mật khẩu không khớp')
});

//------------------------------ Student Management------------------------------------------
export const updateStudentAccount = yup.object({
  name: yup.string().required('Vui lòng nhập họ và tên'),
  studentId: yup.string().required('Vui lòng nhập mã định danh'),
  studentPhone: yup
    .string()
    .required('Vui lòng nhập số điện thoại')
    .matches(phoneNumberRegex, 'Số điện thoại không hợp lệ'),
  parentPhone: yup
    .string()
    .required('Vui lòng nhập số điện thoại')
    .matches(phoneNumberRegex, 'Số điện thoại không hợp lệ'),
  cardId: yup.string().required('Vui lòng nhập thẻ căn cước'),
  dateOfBirth: yup.string().required('Vui lòng chọn ngày sinh'),
  dateOfUnion: yup.string().required('Vui lòng chọn ngày gia nhập đoàn'),
  address: yup.string().required('Vui lòng nhập địa chỉ tạm trú'),
  presidentPlace: yup.string().required('Vui lòng nhập địa chỉ thường trú'),
  hometown: yup.string().required('Vui lòng nhập quê quán'),
  mail: yup.string()
});

export const filterStudent = yup.object({
  studentName: yup.string(),
  publicStudentId: yup.string()
});

//------------------------------ class Management------------------------------------------
export const updateClass = yup.object({
  name: yup.string().required('Vui lòng nhập tên lớp')
});

export const createClass = yup.object({
  academicYearId: yup.object({
    label: yup.string().nullable(),
    value: yup.string().required('*Vui lòng chọn năm học')
  }),
  gradeId: yup.object({
    label: yup.string().nullable(),
    value: yup.string().required('*Vui lòng chọn khối')
  }),
  name: yup.string().required('Vui lòng nhập tên lớp')
});
