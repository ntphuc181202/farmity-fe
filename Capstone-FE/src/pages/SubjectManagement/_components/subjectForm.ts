import * as yup from 'yup';
import dayjs, { Dayjs } from 'dayjs';

export const createSubjectSchema = yup.object().shape({
  subjectName: yup
    .string()
    .trim()
    .required('Tên môn học là bắt buộc')
    .min(3, 'Tên môn học phải có ít nhất 3 ký tự')
    .max(100, 'Tên môn học không được vượt quá 100 ký tự'),

  subjectCode: yup
    .array()
    .of(yup.string().trim().required('Mã môn học không được để trống'))
    .min(1, 'Cần ít nhất một mã môn học')
    .required('Mã môn học không được để trống'),

  haveMark: yup.boolean().required('Trường này là bắt buộc'),

  examComponentData: yup.array().of(
    yup.object().shape({
      quantity: yup
        .string()
        .matches(/^\d*$/, 'Số lượng phải là số nguyên')
        .when('isSelected', {
          is: (isSelectedItem: boolean) => isSelectedItem,
          then: schema => schema.required('Vui lòng nhập số lượng bài thi'),
          otherwise: schema => schema.nullable()
        })
        .nullable()
    })
  ),
  schoolId: yup.string().required('Mã trường là bắt buộc')
});

export const updateSubjectSchema = yup.object().shape({
  subjectName: yup
    .string()
    .trim()
    .required('Tên môn học là bắt buộc')
    .min(3, 'Tên môn học phải có ít nhất 3 ký tự')
    .max(100, 'Tên môn học không được vượt quá 100 ký tự'),

  subjectCode: yup
    .array()
    .of(yup.string().trim().required('Mã môn học không được để trống'))
    .min(1, 'Cần ít nhất một mã môn học')
    .required('Mã môn học không được để trống'),

  haveMark: yup.boolean().required('Trường này là bắt buộc'),

  examComponentData: yup.array().of(
    yup.object().shape({
      quantity: yup
        .string()
        .matches(/^\d*$/, 'Số lượng phải là số nguyên')
        .when('isSelected', {
          is: (isSelectedItem: boolean) => isSelectedItem,
          then: schema => schema.required('Vui lòng nhập số lượng bài thi'),
          otherwise: schema => schema.nullable()
        })
        .nullable()
    })
  )
});
