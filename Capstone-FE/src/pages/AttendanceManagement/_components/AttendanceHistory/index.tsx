import { useGetStudent } from '@/hooks/account';
import { useGetStudentAttendanceHistoryHook } from '@/hooks/attendance';
import { useGetInfo } from '@/hooks/info/useGetInfo';
import { Card, Col, Row, Table } from 'antd';
import { AttendanceHistoryColumns } from './attendanceHistoryColumn';
import { AttendanceHistoryResponse } from '@/services/attendance';
import AttendancePieChart from './_components/PieChart';
import { useEffect, useState } from 'react';

const statusNamePresent = 'Có mặt';
const statusNameExcused = 'Vắng có phép';
const statusNameUnexcused = 'Vắng không phép';

const AttendanceHistoryPage = () => {
  const { allInfo } = useGetInfo();

  const { student } = useGetStudent(allInfo().accountId as string);

  const { data } = useGetStudentAttendanceHistoryHook(student?.accountId as string);

  const [filteredData, setFilteredData] = useState<{
    presentDays: number;
    excusedAbsences: number;
    unexcusedAbsences: number;
  }>({
    presentDays: 0,
    excusedAbsences: 0,
    unexcusedAbsences: 0
  });

  useEffect(() => {
    if (Array.isArray(data)) {
      const counts = data.reduce(
        (acc, item: AttendanceHistoryResponse) => {
          if (item.statusName === statusNamePresent) acc.presentDays += 1;
          if (item.statusName === statusNameExcused) acc.excusedAbsences += 1;
          if (item.statusName === statusNameUnexcused) acc.unexcusedAbsences += 1;
          return acc;
        },
        { presentDays: 0, excusedAbsences: 0, unexcusedAbsences: 0 }
      );

      setFilteredData(counts);
    }
  }, [data]);

  return (
    <>
      <Row gutter={[16, 16]}>
        <Col span={24}>
          <Row gutter={[16, 16]}>
            <Col
              sm={24}
              md={12}
            >
              <Card className='shadow'>
                <Row
                  gutter={[16, 16]}
                  justify='center'
                >
                  <Col
                    xs={24}
                    sm={24}
                    md={24}
                  >
                    <Card className='text-center'>
                      <h1 className=' fw-bold'>Lịch sử điểm danh</h1>
                    </Card>
                  </Col>

                  <Col
                    xs={24}
                    sm={24}
                    md={24}
                  >
                    <Card
                      className='text-center text-white shadow rounded'
                      style={{ backgroundColor: '#03a65a' }}
                    >
                      <h2 className='fw-bold'>Đi học</h2>
                      <p className='fw-bold'>{filteredData.presentDays}</p>
                    </Card>
                  </Col>

                  <Col
                    xs={24}
                    sm={24}
                    md={24}
                  >
                    <Card
                      className='text-center text-white shadow rounded'
                      style={{ backgroundColor: '#ef8d32' }}
                    >
                      <h2 className='fw-bold'>Vắng có phép</h2>
                      <p className='fw-bold'>{filteredData.excusedAbsences}</p>
                    </Card>
                  </Col>

                  <Col
                    xs={24}
                    sm={24}
                    md={24}
                  >
                    <Card
                      className='text-center text-white shadow rounded'
                      style={{ backgroundColor: '#f64b3c' }}
                    >
                      <h2 className='fw-bold'>Vắng không phép</h2>
                      <p className='fw-bold'>{filteredData.unexcusedAbsences}</p>
                    </Card>
                  </Col>
                </Row>
              </Card>
            </Col>

            <Col
              sm={24}
              md={12}
            >
              <Card className='shadow'>
                <AttendancePieChart
                  attendanceData={{
                    presentDays: filteredData.presentDays,
                    excusedAbsences: filteredData.excusedAbsences,
                    unexcusedAbsences: filteredData.unexcusedAbsences
                  }}
                />
              </Card>
            </Col>
          </Row>
        </Col>

        <Col span={24}>
          <Card>
            <Table
              columns={AttendanceHistoryColumns}
              dataSource={
                Array.isArray(data)
                  ? data.map((item: AttendanceHistoryResponse) => ({
                      ...item
                    })) || []
                  : []
              }
              rowKey={(record: any) => record.key || JSON.stringify(record)}
              scroll={{ x: 768 }}
            />
          </Card>
        </Col>
      </Row>
    </>
  );
};

export default AttendanceHistoryPage;
