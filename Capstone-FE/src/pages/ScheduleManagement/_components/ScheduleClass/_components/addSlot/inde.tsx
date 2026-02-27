import { useGetSubjects } from '@/hooks/class';
import { useGetInfo } from '@/hooks/info/useGetInfo';
import { yupResolver } from '@hookform/resolvers/yup';
import { Button, Input, Modal, Select } from 'antd';
import { Controller, useForm } from 'react-hook-form';
import * as yup from 'yup';
import { createSlotSchema } from '../scheduleForm';
import {
  useCreateScheduleSlotHook,
  useGetAllSessionHook,
  useGetAllSlotHook
} from '@/hooks/schedule';
import { useEffect, useState } from 'react';

type CreateSlotForm = yup.InferType<typeof createSlotSchema>;

type IModalProps = {
  open: boolean;
  onClose: () => void;
  onReload: () => void;
  scheduleDetailSelected: any;
};

const CreateSlotModal = ({
  open,
  onClose,
  onReload,
  scheduleDetailSelected
}: IModalProps) => {
  const { getSchoolInfo } = useGetInfo();

  const [sessionsOption, setSessionsOption] = useState<any>([]);

  const { subjects, refetch: subjectListRefetch } = useGetSubjects({
    schoolId: getSchoolInfo()?.schoolId
  });

  const { sessions, refetch: refetchSessions } = useGetAllSessionHook();

  const { slots, refetch: refetchSlots } = useGetAllSlotHook();

  useEffect(() => {
    const options = sessions?.filter(x => x.dayOfWeek !== -1);
    setSessionsOption(options);
  }, [sessions]);

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<CreateSlotForm>({
    resolver: yupResolver(createSlotSchema)
  });

  const createSchedule = useCreateScheduleSlotHook();

  const handleSubmitCreate = async (data: any) => {
    const { subjectId, teacherCode, sessionId, slotID } = data;

    const isSuccess = await createSchedule({
      subjectId,
      teacherCode,
      scheduleId: scheduleDetailSelected?.scheduleId,
      sessionId,
      slotID
    });
    if (isSuccess) {
      onReload();
      onClose();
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
        <h2 className='text-center p-3'>Tạo tiết học</h2>
        <form
          onSubmit={handleSubmit(handleSubmitCreate)}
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

          <div className='form-group my-2'>
            <label
              htmlFor='roles'
              className='form-label w-100'
            >
              Buổi học <span className='text-danger'>*</span>
            </label>
            <Controller
              name='sessionId'
              control={control}
              render={({ field }) => (
                <Select
                  id='roles'
                  placeholder='Chọn buổi học'
                  className='w-100'
                  {...field}
                  options={
                    sessionsOption?.map((x: any) => {
                      return x.dayOfWeek !== 7
                        ? {
                            value: x.id,
                            label: `Thứ ${x.dayOfWeek + 1} - Buổi ${x.periodName}`
                          }
                        : {
                            value: x.id,
                            label: `Chủ nhật - Buổi ${x.periodName}`
                          };
                    }) || []
                  }
                />
              )}
            />
            {errors.sessionId && (
              <span className='error-message'>{errors.sessionId.message}</span>
            )}
          </div>

          <div className='form-group my-2'>
            <label
              htmlFor='roles'
              className='form-label w-100'
            >
              Tiết học <span className='text-danger'>*</span>
            </label>
            <Controller
              name='slotID'
              control={control}
              render={({ field }) => (
                <Select
                  id='roles'
                  placeholder='Chọn tiết học'
                  className='w-100'
                  {...field}
                  options={
                    slots?.map((x: any) => ({
                      value: x.slotId,
                      label: x.slotIndex
                    })) || []
                  }
                />
              )}
            />
            {errors.subjectId && (
              <span className='error-message'>{errors.subjectId.message}</span>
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
              {isSubmitting ? 'Đang tạo tiết học...' : 'Tạo tiết học'}
            </Button>
          </div>
        </form>
      </Modal>
    </>
  );
};

export default CreateSlotModal;
