import * as yup from 'yup';

export const createClassSchema = yup.object().shape({
  className: yup.string().required('Tên lớp không được để trống'),
  gradeId: yup.string().required('Khối lớp không được để trống'),
  schoolId: yup.string().required('Trường học không được để trống'),
  academicYearId: yup.string().required('Năm học không được để trống')
});

export const updateClassSchema = yup.object().shape({
  className: yup.string().required('Tên lớp không được để trống'),
  gradeId: yup.string().required('Khối lớp không được để trống'),
  schoolId: yup.string().required('Trường học không được để trống'),
  academicYearId: yup.string().required('Năm học không được để trống')
});

export const assignHomeRoomSchema = yup.object().shape({
  teacherId: yup.string().required('Giáo viên không được để trống')
});
