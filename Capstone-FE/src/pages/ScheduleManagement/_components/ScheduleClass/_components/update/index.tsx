import { useGetSubjects } from '@/hooks/class';
import { useGetInfo } from '@/hooks/info/useGetInfo';
import { yupResolver } from '@hookform/resolvers/yup';
import { Button, Input, Modal, Select } from 'antd';
import { Controller, useForm } from 'react-hook-form';
import { updateSlotSchema } from '../scheduleForm';
import * as yup from 'yup';
import { UpdateSlotRequest } from '@/services/schedule';
import { useDeleteScheduleSlotHook, useUpdateScheduleSlotHook } from '@/hooks/schedule';
import { useGetTeachers } from '@/hooks/account';
import ConfirmModal from '@/components/ConfirmModal';
import { useState } from 'react';

type UpdateSlotForm = yup.InferType<typeof updateSlotSchema>;

type IModalProps = {
  open: boolean;
  onClose: () => void;
  onReload: () => void;
  slotDetailSelected: any;
};

const UpdateSlotModal = ({
  open,
  onClose,
  onReload,
  slotDetailSelected
}: IModalProps) => {
  const { getSchoolInfo } = useGetInfo();

  const [confirmOpen, setConfirmOpen] = useState<boolean>(false);

  const { subjects, refetch: subjectListRefetch } = useGetSubjects({
    schoolId: getSchoolInfo()?.schoolId
  });

  const updateSchedule = useUpdateScheduleSlotHook();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<UpdateSlotForm>({
    resolver: yupResolver(updateSlotSchema)
  });

  const handleSubmitUpdate = async (data: any) => {
    const { subjectId, teacherCode } = data;
    const isSuccess = await updateSchedule({
      subjectId,
      teacherCode,
      slotDetailID: slotDetailSelected.slotDetailID
    });
    if (isSuccess) {
      onReload();
      onClose();
    }
  };

  const deleteSlot = useDeleteScheduleSlotHook();

  const handleDeleteSlot = async () => {
    setConfirmOpen(false);
    const isSuccess = await deleteSlot(slotDetailSelected.slotDetailID);
    if (isSuccess) {
      onReload();
    }
  };

  return (
    <>
      <Modal
        open={open}
        onCancel={onClose}
        footer={null}
        width={800}
      >
        <h2 className='text-center p-3'>Thông tin tiết học</h2>

        <h4 className='text-danger text-center'>
          {slotDetailSelected?.title} - {slotDetailSelected?.teacherName}
        </h4>

        <form
          onSubmit={handleSubmit(handleSubmitUpdate)}
          className='subject-form'
        >
          <div className='form-group my-2'>
            <label
              htmlFor='roles'
              className='form-label w-100'
            >
              Môn học <span className='text-danger'>*</span>
            </label>
            <Controller
              name='subjectId'
              control={control}
              render={({ field }) => (
                <Select
                  id='roles'
                  placeholder='Chọn môn học'
                  className='w-100'
                  {...field}
                  options={
                    subjects?.map((x: any) => ({
                      value: x.subjectId,
                      label: x.subjectName
                    })) || []
                  }
                />
              )}
            />
            {errors.subjectId && (
              <span className='error-message'>{errors.subjectId.message}</span>
            )}
          </div>

          <div className='form-group my-2'>
            <label
              htmlFor='teacherCode'
              className='form-label'
            >
              Mã giáo viên <span className='text-danger'>*</span>
            </label>
            <Controller
              name='teacherCode'
              control={control}
              render={({ field }) => (
                <Input
                  id='teacherCode'
                  type='text'
                  placeholder='Nhập mã giáo viên'
                  {...field}
                  className='form-input'
                />
              )}
            />
            {errors.teacherCode && (
              <span className='error-message'>{errors.teacherCode.message}</span>
            )}
          </div>

          <div className='form-group py-3 d-flex justify-content-end gap-3'>
            <Button
              type='default'
              onClick={onClose}
              className='cancel-button'
            >
              Huỷ
            </Button>

            <Button
              type='primary'
              htmlType='submit'
              className='submit-button'
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Đang cập nhật...' : 'Cập nhật'}
            </Button>

            <Button
              style={{ backgroundColor: ' red', color: 'white' }}
              onClick={() => setConfirmOpen(true)}
            >
              Xóa
            </Button>
          </div>
        </form>

        <ConfirmModal
          isOpen={confirmOpen}
          onClose={() => setConfirmOpen(false)}
          onConfirm={handleDeleteSlot}
          title={'Xác nhận xóa'}
          message={'Bạn có chắc chắn muốn xóa tiết học này không?'}
          type='error'
        />
      </Modal>
    </>
  );
};

export default UpdateSlotModal;
