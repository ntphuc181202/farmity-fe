import { useGetAttendanceScheduleOfClassHook } from '@/hooks/attendance';
import { AttendanceSchedulesColumns } from './attendanceScheduleColumn';
import { Card, DatePicker, Table, Typography } from 'antd';
import {
  AttendanceScheduleResponse,
  GetClassAttendanceScheduleProps
} from '@/services/attendance';
import { Col, Label, Row } from 'reactstrap';
import { useEffect, useState } from 'react';
import { set } from 'react-hook-form';
import { useGetInfo } from '@/hooks/info/useGetInfo';
import { useGetStudent } from '@/hooks/account';
import Dayjs from 'dayjs';
import { useNavigate } from 'react-router-dom';

const AttendanceSchedule = () => {
  const navigate = useNavigate();

  const [selectedDate, setSelectedDate] = useState<string>(
    new Date().toISOString().split('T')[0]
  );

  const { allInfo } = useGetInfo();

  const { student } = useGetStudent(allInfo().accountId as string);

  const { attendanceSchedule, error, refetch } = useGetAttendanceScheduleOfClassHook({
    ClassroomID: student?.classId || '',
    InputDate: selectedDate || ''
  });

  useEffect(() => {
    if (student?.classId && selectedDate != '') {
      refetch();
    }
  }, [student, selectedDate]);

  const handleTakeAttendance = (scheduleDetailID: string) => {
    navigate(`./diem-danh/${scheduleDetailID}`);
  };
  const handleUpdateAttendance = (attendanceScheduleID: string) => {
    navigate(`./cap-nhat/${attendanceScheduleID}`);
  };

  const handleWeekChange = (date: any) => {
    if (date) {
      const startOfWeek = date.startOf('week').add(1, 'day');
      setSelectedDate(startOfWeek.format('YYYY-MM-DD'));
    }
  };

  console.log(attendanceSchedule);

  return (
    <Card>
      <Row>
        <Col
          className='d-flex justify-content-end mb-3'
          md={12}
        >
          <div className='d-flex align-items-center'>
            <Typography className='me-2'>Chọn tuần điểm danh</Typography>
            <DatePicker
              onChange={handleWeekChange}
              picker='week'
              className='border border-primary'
              defaultValue={Dayjs()}
            />
          </div>
        </Col>
        <Col md={12}>
          <Table
            columns={AttendanceSchedulesColumns}
            dataSource={
              Array.isArray(attendanceSchedule)
                ? attendanceSchedule.map((item: AttendanceScheduleResponse) => ({
                    ...item,
                    onTakeAttenDance: () => handleTakeAttendance(item.scheduleDetailID),
                    onUpdateAttendance: () =>
                      handleUpdateAttendance(item.attendanceScheduleID!)
                  })) || []
                : []
            }
            rowKey={(record: any) => record.key || JSON.stringify(record)}
          />
        </Col>
      </Row>
    </Card>
  );
};

export default AttendanceSchedule;
