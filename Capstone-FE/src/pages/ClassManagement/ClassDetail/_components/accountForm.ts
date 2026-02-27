import * as yup from 'yup';
import dayjs, { Dayjs } from 'dayjs';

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
