import React from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';

interface AttendanceData {
  presentDays: number;
  excusedAbsences: number;
  unexcusedAbsences: number;
}

const AttendancePieChart = ({ attendanceData }: { attendanceData: AttendanceData }) => {
  const { presentDays, excusedAbsences, unexcusedAbsences } = attendanceData;

  const options = {
    chart: {
      type: 'pie'
    },
    title: {
      text: 'Thống kê Điểm danh'
    },
    noData: {
      text: 'Không có dữ liệu để hiển thị',
      style: {
        fontWeight: 'bold',
        fontSize: '15px',
        color: '#303030'
      }
    },
    tooltip: {
      pointFormat: '{series.name}: <b>{point.y} buổi ({point.percentage:.1f}%)</b>'
    },
    plotOptions: {
      pie: {
        allowPointSelect: true,
        cursor: 'pointer',
        dataLabels: {
          enabled: true,
          format: '<b>{point.name}</b>: {point.y} buổi'
        }
      }
    },
    credits: {
      enabled: false
    },
    series: [
      {
        name: 'Số buổi',
        colorByPoint: true,
        data:
          presentDays || excusedAbsences || unexcusedAbsences
            ? [
                { name: 'Đi học', y: presentDays, color: '#03a65a' },
                { name: 'Vắng có phép', y: excusedAbsences, color: '#ef8d32' },
                { name: 'Vắng không phép', y: unexcusedAbsences, color: '#f64b3c' }
              ]
            : []
      }
    ]
  };

  return (
    <HighchartsReact
      highcharts={Highcharts}
      options={options}
    />
  );
};

export default AttendancePieChart;
