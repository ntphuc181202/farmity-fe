import React, { useEffect, useState } from 'react';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
// import 'moment/locale/vi';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import styles from './Calendar.module.scss';
import { useGetInfo } from '@/hooks/info/useGetInfo';
import { Row } from 'reactstrap';
import { useGetTeacherScheduleDetailHook } from '@/hooks/schedule';
import classNames from 'classnames/bind';

const cx = classNames.bind(styles);

moment.updateLocale('vi', {
  months:
    'Tháng 1_Tháng 2_Tháng 3_Tháng 4_Tháng 5_Tháng 6_Tháng 7_Tháng 8_Tháng 9_Tháng 10_Tháng 11_Tháng 12'.split(
      '_'
    ),
  monthsShort:
    'Thg 1_Thg 2_Thg 3_Thg 4_Thg 5_Thg 6_Thg 7_Thg 8_Thg 9_Thg 10_Thg 11_Thg 12'.split(
      '_'
    ),
  weekdays: 'Chủ nhật_Thứ hai_Thứ ba_Thứ tư_Thứ năm_Thứ sáu_Thứ bảy'.split('_'),
  weekdaysShort: 'Chủ Nhật_Thứ 2_Thứ 3_Thứ 4_Thứ 5_Thứ 6_Thứ 7'.split('_'),
  weekdaysMin: 'CN_T2_T3_T4_T5_T6_T7'.split('_'),
  longDateFormat: {
    LT: 'HH:mm',
    LTS: 'HH:mm:ss',
    L: 'DD/MM/YYYY',
    LL: 'D MMMM YYYY',
    LLL: 'D MMMM YYYY HH:mm',
    LLLL: 'dddd, D MMMM YYYY HH:mm'
  },
  calendar: {
    sameDay: '[Hôm nay lúc] LT',
    nextDay: '[Ngày mai lúc] LT',
    nextWeek: 'dddd [tuần tới lúc] LT',
    lastDay: '[Hôm qua lúc] LT',
    lastWeek: 'dddd [tuần trước lúc] LT',
    sameElse: 'L'
  },
  relativeTime: {
    future: 'trong %s',
    past: '%s trước',
    s: 'vài giây',
    ss: '%d giây',
    m: 'một phút',
    mm: '%d phút',
    h: 'một giờ',
    hh: '%d giờ',
    d: 'một ngày',
    dd: '%d ngày',
    M: 'một tháng',
    MM: '%d tháng',
    y: 'một năm',
    yy: '%d năm'
  },
  dayOfMonthOrdinalParse: /\d{1,2}/,
  ordinal: function (number) {
    return number.toString();
  },
  week: {
    dow: 1,
    doy: 4
  }
});

const localizer = momentLocalizer(moment);

const ScheduleTeacher: React.FC = () => {

  const [itemSchedule, setItemSchedule] = useState<
    {
      subjectName: string;
      className?: string;
      start: any; 
      end: any;
    }[]
  >();

  const { allInfo } = useGetInfo();

  const { teacherScheduleDetail } = useGetTeacherScheduleDetailHook({
    teacherAccountID: allInfo().accountId as string,
    currentDate: undefined
  });

  useEffect(() => {
    if (teacherScheduleDetail) {
      const startOfWeek = moment('2025-02-17'); // Thứ 2 của tuần
  
      setItemSchedule(
        teacherScheduleDetail.map(item => {
          const { start, end } = mapSlotToTime(item.slotIndex, item.periodCode);
          
          // Đảm bảo start và end là Date
          const startDate = new Date(start);
          const endDate = new Date(end);
          
          const eventDate = startOfWeek.clone().add(item.dayOfWeek - 1, 'days');
  
          // Đặt giờ theo startDate và endDate
          const startTime = moment(eventDate).set({
            hour: startDate.getHours(),
            minute: startDate.getMinutes()
          }).toDate(); // ✅ Trả về Date, không phải string
  
          const endTime = moment(eventDate).set({
            hour: endDate.getHours(),
            minute: endDate.getMinutes()
          }).toDate(); // ✅ Trả về Date, không phải string
          console.log("Start " + startTime);
          console.log("End " + endTime);
          return {
            subjectName: item.subjectName,
            className: item.className,
            start: startTime,
            end: endTime
          };
        })
      );
    }
  }, [teacherScheduleDetail]);
  console.log('Item Schedule:', itemSchedule);
  ////////////////////////////////////////////////////////////////////////////////
  // ❌❌❌ Responsive Only ❌❌
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [view, setView] = useState(isMobile ? 'day' : 'week');

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      setView(mobile ? 'day' : 'week');
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  ////////////////////////////////////////////////////////////////////////////////

  const mapSlotToTime = (slotIndex: number, periodCode: string): { start: string, end: string } => {
    const timeMapping: Record<string, string[]> = {
      MORNING: ['07:00', '08:00', '09:00', '10:00', '11:00'],
      AFTERNOON: ['13:00', '14:00', '15:00', '16:00', '17:00']
    };
    const index = slotIndex > 5 ? slotIndex - 5 : slotIndex;
    const time = timeMapping[periodCode]?.[index - 1];
    if (!time) throw new Error('Invalid slot or period');
  
    const start = moment(`2025-01-20T${time}:00`).toISOString(); 
    const end = moment(start).add(60, 'minutes').toISOString();  
    
    return { start, end };
  };
  const scheduleEvents = [
  { title: 'Tiết 1', start: moment('2025-01-22T07:00:00').toDate(), end: moment('2025-01-22T07:45:00').toDate() },
  { title: 'Tiết 2', start: moment('2025-01-22T08:00:00').toDate(), end: moment('2025-01-22T08:45:00').toDate() },
  { title: 'Tiết 3', start: moment('2025-01-22T09:05:00').toDate(), end: moment('2025-01-22T09:50:00').toDate() },
  { title: 'Tiết 4', start: moment('2025-01-22T09:55:00').toDate(), end: moment('2025-01-22T10:40:00').toDate() },
  { title: 'Tiết 5', start: moment('2025-01-22T10:45:00').toDate(), end: moment('2025-01-22T11:30:00').toDate() },
  { title: 'Tiết 6', start: moment('2025-01-22T13:00:00').toDate(), end: moment('2025-01-22T13:45:00').toDate() },
  { title: 'Tiết 7', start: moment('2025-01-22T13:55:00').toDate(), end: moment('2025-01-22T14:40:00').toDate() },
  { title: 'Tiết 8', start: moment('2025-01-22T14:50:00').toDate(), end: moment('2025-01-22T15:35:00').toDate() },
  { title: 'Tiết 9', start: moment('2025-01-22T15:45:00').toDate(), end: moment('2025-01-22T16:30:00').toDate() },
  { title: 'Tiết 10', start: moment('2025-01-22T16:45:00').toDate(), end: moment('2025-01-22T17:30:00').toDate() }
];

  return (
    <>
      {!isMobile && (
        <Row>
          <div className={styles.container}>
            <h1 className={styles.title}>Thời Khóa Biểu Giáo Viên</h1>
            <p className={cx('nameTeacher')}>{allInfo().fullName}</p>
            <Calendar
              localizer={localizer}
              events={itemSchedule}
              style={{ height: 600 }}
              min={moment('2025-01-22T07:00:00').toDate()} 
              max={moment('2025-01-22T17:30:00').toDate()} 
              step={5}               
              timeslots={12}
              views={['week']}
              defaultView='week'
              startAccessor='start'
              endAccessor='end'
              formats={{
                timeGutterFormat: date => {
                  const time = moment(date).format('HH:mm');
                  const mapping: Record<string, string> = {
                    '07:00': 'Tiết 1',
                    '08:00': 'Tiết 2',
                    '09:00': 'Tiết 3',
                    '10:00': 'Tiết 4',
                    '11:00': 'Tiết 5',
                    '13:00': 'Tiết 1',
                    '14:00': 'Tiết 2',
                    '15:00': 'Tiết 3',
                    '16:00': 'Tiết 4',
                    '17:00': 'Tiết 5'
                  };
                  return mapping[time] || '';
                },
                dayFormat: date => moment(date).format('dddd'),
                dayHeaderFormat: date => moment(date).format('dddd'),
                weekdayFormat: date => moment(date).format('dddd')
              }}
              components={{
                toolbar: () => null, // Ẩn toolbar
                event: ({ event }) => (
                  <div className={cx('slotDetailItem')}>
                    <div className={cx('subjectName', 'w-100')}>{event.subjectName}</div>
                    <div className={cx('className')}>Lớp: {event.className}</div>
                  </div>
                )
              }}
            />
          </div>
        </Row>
      )}

      {isMobile && (
        <>
          <Row>
            <div className={styles.container}>
              <h1 className={styles.title}>Thời Khóa Biểu</h1>
              <Calendar
                localizer={localizer}
                events={itemSchedule}
                style={{ height: 500 }}
                min={moment('2025-01-22T07:00:00').toDate()}
                max={moment('2025-01-22T17:30:00').toDate()}
                step={45}
                timeslots={1}
                formats={{
                  timeGutterFormat: date => {
                    const time = moment(date).format('HH:mm');
                    switch (time) {
                      case '07:00':
                        return 'Tiết 1';
                      case '08:00':
                        return 'Tiết 2';
                      case '09:00':
                        return 'Tiết 3';
                      case '09:55':
                        return 'Tiết 4';
                      case '10:45':
                        return 'Tiết 5';
                      case '13:00':
                        return 'Tiết 6';
                      case '13:55':
                        return 'Tiết 7';
                      case '14:50':
                        return 'Tiết 8';
                      case '15:45':
                        return 'Tiết 9';
                      case '16:45':
                        return 'Tiết 10';
                      default:
                        return '';
                    }
                  },
                  dayHeaderFormat: date => moment(date).format('dddd'),
                  weekdayFormat: date => moment(date).format('dddd')
                }}
                components={{
                  toolbar: () => null, // Ẩn toolbar
                  event: ({ event }) => (
                    <div className={cx('slotDetailItem')}>
                      <div className={cx('subjectName', 'w-100')}>{event.subjectName}</div>
                      <div className={cx('className')}>{event.className}</div>
                    </div>
                  )
                }}
              />
            </div>
          </Row>
        </>
      )}
    </>
  );
};

export default ScheduleTeacher;

// const events = [
//   {
//     title: 'Toán',
//     start: ,
//     end: moment('2025-02-11T07:45:00').toDate()
//   },
//   {
//     title: 'Văn',
//     start: moment('2025-02-04T08:00:00').toDate(),
//     end: moment('2025-02-04T08:45:00').toDate()
//   },
//   {
//     title: 'Anh',
//     start: moment('2025-02-04T09:00:00').toDate(),
//     end: moment('2025-02-04T09:45:00').toDate()
//   },
//   {
//     title: 'Lý',
//     start: moment('2025-02-05T07:00:00').toDate(),
//     end: moment('2025-02-05T07:45:00').toDate()
//   },
//   {
//     title: 'Hóa',
//     start: moment('2025-02-05T08:00:00').toDate(),
//     end: moment('2025-02-05T08:45:00').toDate()
//   }
// ];

// const periods = [
//   'Tiết 1 (7:00 - 7:45)',
//   'Tiết 2 (8:00 - 8:45)',
//   'Tiết 3 (9:00 - 9:45)',
//   'Tiết 4 (10:00 - 10:45)',
//   'Tiết 5 (13:00 - 13:45)',
//   'Tiết 6 (14:00 - 14:45)'
// ];
