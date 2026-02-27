import { useToast } from '@/components/Toast';
import {
  useGetStudentScheduleListQuery,
  useGetStudentScheduleDetailQuery,
  useGetTeacherScheduleDetailQuery,
  GetTeacherScheduleRequest,
  GetStudentScheduleRequest,
  useCreateScheduleMutation,
  CreateScheduleRequest,
  useGetAllSessionsQuery,
  useGetAllSlotsQuery,
  useCreateScheduleSlotMutation,
  CreateSlotRequest,
  useDeleteScheduleSlotMutation,
  UpdateSlotRequest,
  useUpdateScheduleSlotMutation,
  useDeleteScheduleMutation
} from '@/services/schedule';

const useGetScheduleListHook = (classId: string) => {
  const { data, error, isLoading, refetch } = useGetStudentScheduleListQuery(
    { classId },
    { skip: !classId || classId === '', refetchOnMountOrArgChange: true }
  );
  return {
    scheduleList: data,
    isLoading,
    error,
    refetch
  };
};

const useGetScheduleDetailHook = (request: GetStudentScheduleRequest) => {
  const { data, error, isLoading, refetch } = useGetStudentScheduleDetailQuery(
    {
      ...request
    },
    {
      skip: !request.ScheduleId || request.ScheduleId === '',
      refetchOnMountOrArgChange: true
    }
  );
  return {
    scheduleDetail: data,
    isLoading,
    error,
    refetch
  };
};

const useGetTeacherScheduleDetailHook = (request: GetTeacherScheduleRequest) => {
  const { data, error, isLoading, refetch } = useGetTeacherScheduleDetailQuery(
    {
      ...request
    },
    {
      skip: !request.teacherAccountID || request.teacherAccountID === '',
      refetchOnMountOrArgChange: true
    }
  );
  return {
    teacherScheduleDetail: data,
    isLoading,
    error,
    refetch
  };
};

const useGetAllSessionHook = () => {
  const { data, error, isLoading, refetch } = useGetAllSessionsQuery(null, {
    refetchOnMountOrArgChange: true
  });
  return {
    sessions: data,
    isLoading,
    error,
    refetch
  };
};

const useGetAllSlotHook = () => {
  const { data, error, isLoading, refetch } = useGetAllSlotsQuery(null, {
    refetchOnMountOrArgChange: true
  });
  return {
    slots: data,
    isLoading,
    error,
    refetch
  };
};

const useCreateScheduleHook = () => {
  const [importSchedule] = useCreateScheduleMutation();

  const { showSuccess, showError } = useToast();
  const create = async (scheduleData: CreateScheduleRequest): Promise<boolean> => {
    try {
      const res = await importSchedule(scheduleData);

      if (!res?.error) {
        showSuccess('Nhập thời khóa biểu thành công');
        return true;
      } else {
        const messageDes = (
          res.error as { data: { message: string } }
        )?.data.message.split('.')[1];
        showError('Nhập thời khóa biểu thất bại:', messageDes);
        return false;
      }
    } catch (e) {
      showError('Nhập thời khóa biểu thất bại');
      return false;
    }
  };
  return create;
};

const useCreateScheduleSlotHook = () => {
  const [createSlot] = useCreateScheduleSlotMutation();

  const { showSuccess, showError } = useToast();
  const create = async (slotData: CreateSlotRequest): Promise<boolean> => {
    try {
      const res = await createSlot(slotData);

      if (!res?.error) {
        showSuccess('Tạo tiết học thành công');
        return true;
      } else {
        const messageDes = (
          res.error as { data: { message: string } }
        )?.data.message.split('.')[1];
        showError('Tạo tiết học thất bại:', messageDes);
        return false;
      }
    } catch (e) {
      showError('Tạo tiết học thất bại');
      return false;
    }
  };
  return create;
};

const useUpdateScheduleSlotHook = () => {
  const [updateSlot] = useUpdateScheduleSlotMutation();

  const { showSuccess, showError } = useToast();
  const update = async (slotData: UpdateSlotRequest): Promise<boolean> => {
    try {
      const payload = {
        ...slotData
      };

      const res = await updateSlot(payload);

      if (!res?.error) {
        showSuccess('Cập tiết học thành công');
        return true;
      } else {
        const messageDes = (
          res.error as { data: { message: string } }
        )?.data.message.split('.')[1];
        showError('Cập nhật tiết học thất bại', messageDes);
        return false;
      }
    } catch (e) {
      showError('Cập nhật tiết học thất bại');
      return false;
    }
  };
  return update;
};

const useDeleteScheduleSlotHook = () => {
  const { showSuccess, showError, showInfo, showWarning } = useToast();
  const [deleteSlot] = useDeleteScheduleSlotMutation();

  const deleteSlotFunc = async (scheduleSlotId: string): Promise<boolean> => {
    try {
      const res = await deleteSlot({ scheduleSlotId });

      if (!res?.error) {
        showSuccess('Xóa tiết học thành công');
        return true;
      } else {
        const messageDes = (
          res.error as {
            data: {
              dataResponse: any;
            };
          }
        )?.data.dataResponse.split(': ')[1];
        showError('Xóa tiết học thất bại', messageDes);
        return false;
      }
    } catch (error) {
      showError('Xóa tiết học thất bại');
      return false;
    }
  };

  return deleteSlotFunc;
};

const useDeleteScheduleHook = () => {
  const { showSuccess, showError, showInfo, showWarning } = useToast();
  const [deleteSchedule] = useDeleteScheduleMutation();

  const deleteScheduleFunc = async (scheduleId: string): Promise<boolean> => {
    try {
      const res = await deleteSchedule({ scheduleId });

      if (!res?.error) {
        showSuccess('Xóa thời khóa biểu thành công');
        return true;
      } else {
        const messageDes = (
          res.error as {
            data: {
              dataResponse: any;
            };
          }
        )?.data.dataResponse.split(': ')[1];
        showError('Xóa thời khóa biểu thất bại', messageDes);
        return false;
      }
    } catch (error) {
      showError('Xóa thời khóa biểu thất bại');
      return false;
    }
  };

  return deleteScheduleFunc;
};

export {
  useGetScheduleListHook,
  useGetScheduleDetailHook,
  useGetTeacherScheduleDetailHook,
  useCreateScheduleHook,
  useGetAllSlotHook,
  useGetAllSessionHook,
  useCreateScheduleSlotHook,
  useUpdateScheduleSlotHook,
  useDeleteScheduleSlotHook,
  useDeleteScheduleHook
};
