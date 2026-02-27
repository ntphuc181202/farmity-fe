import * as yup from 'yup';
import dayjs, { Dayjs } from 'dayjs';

export const updateSchoolSchema = yup.object().shape({
  schoolName: yup.string().required('Họ và tên không được để trống'),
  province: yup.string().required('Tỉnh không được để trống'),
  hotline: yup.string().required('Số điện thoại không được để trống').matches(/^[0-9]{10,11}$/, 'Số điện thoại không hợp lệ'),
  email: yup.string().required('Email không được để trống').email('Email không hợp lệ'),
  schoolCode: yup.string().required('Mã trường không được để trống'),
});

export const createSchoolSchema = yup.object().shape({
  schoolName: yup.string().required('Họ và tên không được để trống'),
  province: yup.string().required('Tỉnh không được để trống'),
  hotline: yup.string().required('Số điện thoại không được để trống').matches(/^[0-9]{10,11}$/, 'Số điện thoại không hợp lệ'),
  email: yup.string().required('Email không được để trống').email('Email không hợp lệ'),
  schoolCode: yup.string().required('Mã trường không được để trống'),
});

