import { useGetStudent } from '@/hooks/account';
import { useGetStudentInClassHook } from '@/hooks/class';
import { useGetInfo } from '@/hooks/info/useGetInfo';
import { useEffect } from 'react';
import { StudentInClassColumns } from '../atttendanceDetailColumnType';
import { Table, Button, Card } from 'antd';
import { StudentInClassResponse } from '@/services/class';
import { Row } from 'reactstrap';
import { AttendanceData } from '@/services/attendance';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { takeAttendanceDataSchema } from '../attendanceForm';
import {
  useGetAbsentReasonsHook,
  useGetAttendanceStatusesHook,
  useTakeAttendanceForClassHook
} from '@/hooks/attendance';
import { Input } from 'antd';
import { useNavigate, useParams } from 'react-router-dom';
import { hasRole } from '@/permission/Permissions';

const TakeAttendancePage = () => {
  const { scheduleDetailID } = useParams();

  const { allInfo } = useGetInfo();

  const { student } = useGetStudent(allInfo().accountId as string);

  const takeAttendance = useTakeAttendanceForClassHook();

  const navigate = useNavigate();

  const isTeacher = hasRole('HOMEROOM_TEACHER');

  // const

  const {
    attendanceStatuses,
    isLoading: loadingStatus,
    refetch: refetchStatus
  } = useGetAttendanceStatusesHook();
  const {
    absentReasons,
    isLoading: loadingReason,
    refetch: refetchReasons
  } = useGetAbsentReasonsHook();

  const {
    data: studentList,
    error,
    refetch
  } = useGetStudentInClassHook({
    classId: student?.classId as string
  });

  useEffect(() => {
    if (student?.classId) {
      refetch();
    }
  }, [student]);

  const {
    control,
    setValue,
    watch,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<Omit<AttendanceData, 'attendanceData'>>({
    resolver: yupResolver(takeAttendanceDataSchema),
    defaultValues: {
      schoolID: student?.schoolId,
      accountAttendanceID: student?.accountId,
      scheduleDetailID: scheduleDetailID,
      note: ''
    }
  });

  console.log(watch());

  const handleSubmitAttendance = async (data: any) => {
    const formattedData = Object.entries(data.attendanceData || {}).map(
      ([studentID, attendance]) => {
        const attendanceInfo = attendance as {
          statusID: string;
          reasonID?: string | null;
          description?: string;
        };

        return {
          studentID,
          statusID: attendanceInfo.statusID,
          reasonID: attendanceInfo.reasonID || null,
          description: attendanceInfo.description || ''
        };
      }
    );

    const payload = {
      scheduleDetailID: data.scheduleDetailID,
      accountAttendanceID: data.accountAttendanceID,
      schoolID: data.schoolID,
      note: data.note ?? '',
      attendanceData: formattedData
    };

    const isSuccess = await takeAttendance(payload);
    if (isSuccess) navigate(-1);
  };

  return (
    <Card>
      <Row>
        <form
          onSubmit={handleSubmit(handleSubmitAttendance)}
          className=''
        >
          <div className='form-group my-2 mb-3'>
            <label
              htmlFor='note'
              className='form-label'
            >
              Ghi chú điểm danh
            </label>
            <Controller
              name='note'
              control={control}
              render={({ field }) => (
                <Input
                  {...field}
                  id='note'
                  type='text'
                  placeholder='Nhập ghi chú'
                  className='form-input'
                  value={field.value ?? ''}
                />
              )}
            />
            {errors.note && <span className='error-message'>{errors.note.message}</span>}
          </div>
          <Table
            columns={StudentInClassColumns({
              isTeacher,
              control,
              setValue,
              watch,
              attendanceStatuses,
              absentReasons
            })}
            dataSource={
              Array.isArray(studentList)
                ? studentList.map((item: StudentInClassResponse) => ({
                    ...item,
                    onView: () => {}
                  })) || []
                : []
            }
            rowKey={(record: any) => record.key || JSON.stringify(record)}
          />

          <div className='form-group py-3 d-flex justify-content-end gap-3'>
            <Button
              type='primary'
              htmlType='submit'
              className='submit-button w-100'
              // disabled={isSubmitting}
            >
              {isSubmitting ? 'Đang gửi dữ liệu...' : 'Điểm danh'}
            </Button>
          </div>
        </form>
      </Row>
    </Card>
  );
};

export default TakeAttendancePage;
