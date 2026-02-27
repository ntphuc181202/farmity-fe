import * as yup from 'yup';

export const updateSlotSchema = yup.object().shape({
  slotDetailID: yup.string(),
  subjectId: yup.string().required('Vui lòng chọn môn học'),
  teacherCode: yup.string().required('Vui lòng nhập mã giáo viên')
});

export const createSlotSchema = yup.object().shape({
  slotDetailID: yup.string(),
  subjectId: yup.string().required('Vui lòng chọn môn học'),
  teacherCode: yup.string().required('Vui lòng nhập mã giáo viên'),
  sessionId: yup.string().required('Vui lòng chọn buổi'),
  slotID: yup.string().required('Vui lòng chọn tiết')
});
