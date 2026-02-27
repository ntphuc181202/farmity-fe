import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { useToast } from '@/components/Toast';
import { Card, Select } from 'antd';
import { useGetStudentDashBoard } from '@/hooks/account';
import { useGetInfo } from '@/hooks/info/useGetInfo';
import { AcademicHooks } from '@/hooks/academic';
import { AcademicYears } from '@/services/academic';
import { useEffect, useState } from 'react';
const DashboardPage = () => {
  const [selectedAcademic, setSelectedAcademic] = useState<string | null>(null);

  const { getSchoolInfo } = useGetInfo();
  const { academics } = AcademicHooks();

  const { dashboard, error } = useGetStudentDashBoard(
    selectedAcademic ?? '',
    getSchoolInfo().schoolId
  );

  const categories = dashboard?.map(item => item.gradeName) || [];
  const data = dashboard?.map(item => item.quantity) || [];

  useEffect(() => {
    if (Array.isArray(academics) && academics.length > 0 && !selectedAcademic) {
      setSelectedAcademic(academics[0]?.academicYearID ?? '');
    }
  }, [academics, selectedAcademic]);

  const studentChartOptions = {
    chart: { type: 'column', backgroundColor: '#f8f9fa' },
    title: { text: 'Số lượng học sinh theo khối' },
    xAxis: { categories },
    yAxis: { title: { text: 'Số lượng học sinh' } },
    series: [{ name: 'Học sinh', data, color: '#1890ff' }]
  };

  const performanceChartOptions = {
    chart: { type: 'line', backgroundColor: '#f8f9fa' },
    title: { text: 'Điểm trung bình theo kỳ' },
    xAxis: { categories: ['Học kỳ 1', 'Học kỳ 2', 'Học kỳ 3'] },
    yAxis: { title: { text: 'Điểm trung bình' } },
    series: [{ name: 'Điểm trung bình', data: [7.5, 8.0, 8.2], color: '#52c41a' }]
  };

  return (
    <div className='container mt-5 pt-5'>
      <h2 className='text-center mb-4'>📊 Dashboard Quản Lý Trường Học</h2>
      <Select
        defaultValue={academics?.[0]?.academicYearID}
        className='mb-4'
        options={
          academics?.map((academic: AcademicYears) => ({
            value: academic.academicYearID,
            label: academic.academicYearName
          })) || []
        }
        placeholder='Chọn Năm học'
        onChange={value => setSelectedAcademic(value)}
        style={{ width: 150 }}
        allowClear
      />
      <div className='row g-4'>
        <div className='col-md-6'>
          <Card
            hoverable
            className='shadow-lg border-0 p-3'
          >
            <HighchartsReact
              highcharts={Highcharts}
              options={studentChartOptions}
            />
          </Card>
        </div>
        <div className='col-md-6'>
          <Card
            hoverable
            className='shadow-lg border-0 p-3'
          >
            <HighchartsReact
              highcharts={Highcharts}
              options={performanceChartOptions}
            />
          </Card>
        </div>
      </div>
    </div>
  );
};
export default DashboardPage;
