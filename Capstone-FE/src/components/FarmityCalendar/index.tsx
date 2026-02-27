import React from 'react';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
// import 'moment/locale/vi';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import styles from './Calendar.module.scss';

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

const events = [
  {
    title: 'Toán',
    start: moment('2025-02-04T07:00:00').toDate(),
    end: moment('2025-02-04T07:45:00').toDate()
  },
  {
    title: 'Văn',
    start: moment('2025-02-04T08:00:00').toDate(),
    end: moment('2025-02-04T08:45:00').toDate()
  },
  {
    title: 'Anh',
    start: moment('2025-02-04T09:00:00').toDate(),
    end: moment('2025-02-04T09:45:00').toDate()
  },
  {
    title: 'Lý',
    start: moment('2025-02-05T07:00:00').toDate(),
    end: moment('2025-02-05T07:45:00').toDate()
  },
  {
    title: 'Hóa',
    start: moment('2025-02-05T08:00:00').toDate(),
    end: moment('2025-02-05T08:45:00').toDate()
  }
];

const periods = [
  'Tiết 1 (7:00 - 7:45)',
  'Tiết 2 (8:00 - 8:45)',
  'Tiết 3 (9:00 - 9:45)',
  'Tiết 4 (10:00 - 10:45)',
  'Tiết 5 (13:00 - 13:45)',
  'Tiết 6 (14:00 - 14:45)'
];

const FarmityCalendar: React.FC = () => {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Thời Khóa Biểu</h1>
      <Calendar
        localizer={localizer}
        events={events}
        style={{ height: 500 }}
        min={moment('2025-01-22T07:00:00').toDate()}
        max={moment('2025-01-22T18:00:00').toDate()}
        startAccessor={'start'}
        endAccessor={'end'}
        defaultView='week'
        views={['week']}
        step={45}
        timeslots={1}
        components={{
          // timeSlotWrapper: props => (
          //   <TimeSlotWrapper
          //     children={undefined}
          //     slotMetrics={{
          //       date: new Date()
          //     }}
          //     {...props}
          //   />
          // ),
          timeGutterHeader: () => <div>Tiết học</div>,
          event: ({ event }) => (
            <div>
              <div>{event.title}</div>
            </div>
          )
        }}
        formats={{
          timeGutterFormat: date => moment(date).format('HH:mm'),
          monthHeaderFormat: date => moment(date).format('[Tháng] M YYYY'),
          dayHeaderFormat: date => moment(date).format('dddd, DD/MM'),
          weekdayFormat: date => moment(date).format('dddd')
        }}
        messages={{
          week: 'Tuần',
          day: 'Ngày',
          previous: 'Trước',
          next: 'Sau',
          today: 'Hôm nay'
        }}
      />
    </div>
  );
};

export default FarmityCalendar;
