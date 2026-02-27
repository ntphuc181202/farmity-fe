import { useGetStudent } from '@/hooks/account';
import { useGetStudentInClassHook } from '@/hooks/class';
import { useGetInfo } from '@/hooks/info/useGetInfo';
import { useEffect, useState } from 'react';
import {
  AttendanceStudentReportColumns,
  StudentInClassColumns
} from '../atttendanceDetailColumnType';
import { Table, Button, Card } from 'antd';
import { StudentInClassResponse } from '@/services/class';
import { Row } from 'reactstrap';
import {
  AttendanceData,
  StudentAttendanceReport,
  StudentAttendanceReportResponse,
  UpdateAttendanceReportRequest
} from '@/services/attendance';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { takeAttendanceDataSchema } from '../attendanceForm';
import {
  useGetAbsentReasonsHook,
  useGetAttendanceStatusesHook,
  useGetStudentAttendanceReportHook,
  useTakeAttendanceForClassHook,
  useUpdateAttendanceForClassHook
} from '@/hooks/attendance';
import { Input } from 'antd';
import { useNavigate, useParams } from 'react-router-dom';
import { hasRole } from '@/permission/Permissions';

const UpdateAttendancePage = () => {
  const { attendanceScheduleID } = useParams();
  const navigate = useNavigate();

  const updateAttendance = useUpdateAttendanceForClassHook();
  const [teacherId, setTeacherId] = useState<string | null>(null);
  const isTeacher = hasRole('HOMEROOM_TEACHER');

  const { data: attendanceReportData } = useGetStudentAttendanceReportHook(
    attendanceScheduleID as string
  );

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
    control,
    setValue,
    watch,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<UpdateAttendanceReportRequest[]>({
    // resolver: yupResolver(takeAttendanceDataSchema),
    defaultValues: []
  });

  const mapAttendanceUpdate = (
    students: StudentAttendanceReportResponse[],
    attendanceData: Record<
      string,
      { description?: string; reasonId?: string; statusId: string }
    >,
    teacherId: string | null
  ): UpdateAttendanceReportRequest[] => {
    return students.map((student): UpdateAttendanceReportRequest => {
      const update = (attendanceData as any).attendanceData[student.studentID];
      return {
        attendanceStatusID: student.attendanceStatusID,
        statusId: update?.statusId ?? student.statusId,
        reasonId: update?.reasonId || null,
        description: update?.description || null,
        teacherId: teacherId
      };
    });
  };

  const handleSubmitAttendance = async (data: any) => {
    console.log('After: ', data);

    // Map dữ liệu để chuẩn bị gửi đi
    const updatedAttendanceList = mapAttendanceUpdate(
      attendanceReportData || [],
      data,
      teacherId || null
    );

    if (updatedAttendanceList) {
      const res = await updateAttendance(updatedAttendanceList);
      if (res) navigate(-2);
    }
  };

  return (
    <Card>
      <Row>
        <form
          onSubmit={handleSubmit(handleSubmitAttendance)}
          className=''
        >
          <Table
            columns={AttendanceStudentReportColumns({
              isTeacher,
              control,
              setValue,
              watch,
              attendanceStatuses,
              absentReasons
            }).filter(column => column !== null)}
            dataSource={
              Array.isArray(attendanceReportData)
                ? attendanceReportData.map((item: StudentAttendanceReportResponse) => ({
                    ...item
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

export default UpdateAttendancePage;
