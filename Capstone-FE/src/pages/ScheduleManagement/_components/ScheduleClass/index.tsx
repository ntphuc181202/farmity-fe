import React, { useEffect, useState } from 'react';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
// import 'moment/locale/vi';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import styles from './Calendar.module.scss';
import { useGetInfo } from '@/hooks/info/useGetInfo';
import { useGetClasses, useGetSubjects } from '@/hooks/class';
import { Button, Select, Space } from 'antd';
import { AcademicYears, Grade } from '@/services/academic';
import { AcademicHooks } from '@/hooks/academic';
import { Col, Row } from 'reactstrap';
import {
  useDeleteScheduleHook,
  useGetAllSessionHook,
  useGetAllSlotHook,
  useGetScheduleDetailHook,
  useGetScheduleListHook
} from '@/hooks/schedule';
import {
  CreateScheduleDetailRequest,
  CreateScheduleRequest,
  ScheduleResponse,
  SlotDetailResponse
} from '@/services/schedule';
import Dayjs from 'dayjs';
import classNames from 'classnames/bind';
import { useGetStudent } from '@/hooks/account';
import UploadSchedule from './_components/addList';
import { PlusOutlined } from '@ant-design/icons';
import { hasRole } from '@/permission/Permissions';
import { FaTrashAlt } from 'react-icons/fa';
import ConfirmModal from '@/components/ConfirmModal';
import UpdateSlotModal from './_components/update';
import CreateSlotModal from './_components/addSlot/inde';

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

const ScheduleClass: React.FC = () => {
  const [activeDate, setActiveDate] = useState<Date>(new Date());
  const [openAddListModal, setOpenAddListModal] = useState<boolean>(false);

  const [updateSlotModal, setUpdateSlotModal] = useState<boolean>(false);
  const [slotDetailSelected, setSlotDetailSelected] = useState<any>('');

  const [openAddSlotModal, setOpenAddSlotModal] = useState<boolean>(false);
  const [scheduleDetailSelected, setScheduleDetailSelected] = useState<any>();

  const [confirmOpen, setConfirmOpen] = useState<boolean>(false);

  // Xử lý khi user đổi tuần/ngày/tháng
  const handleNavigate = (newDate: Date) => {
    setActiveDate(newDate);
  };

  const { grades, academics } = AcademicHooks();

  const [filters, setFilters] = useState({
    gradeId: null as string | null,
    academicYearId: null as string | null,
    classId: null as string | null
  });

  const [scheduleSelected, setScheduleSelected] = useState<string>();
  const [weeklySchedule, setWeeklySchedule] = useState<
    {
      title: string;
      start: any;
      end: any;
      teacherName?: string;
    }[]
  >();

  const { getSchoolInfo, getRole, allInfo } = useGetInfo();
  const { student } =
    getRole() === 'ATTENDANCE_STUDENT' || getRole() === 'NORMAL_STUDENT'
      ? useGetStudent(allInfo()?.accountId ?? '')
      : { student: null };
  const { classes, error } = useGetClasses(
    getSchoolInfo()?.schoolId,
    filters.academicYearId,
    filters.gradeId,
    1,
    100
  );

  const role = getRole();

  const { scheduleList, refetch: refetchScheduleList } = useGetScheduleListHook(
    role === 'ATTENDANCE_STUDENT' || role === 'NORMAL_STUDENT'
      ? (student?.classId ?? '')
      : (filters.classId as string)
  );

  const { scheduleDetail, refetch: refetchScheduleDetail } = useGetScheduleDetailHook({
    ScheduleId: scheduleSelected as string,
    CurrentDate: activeDate.toISOString()
  });

  console.log(scheduleDetail);

  useEffect(() => {
    setScheduleDetailSelected(scheduleDetail);
  }, [scheduleDetail]);

  // useEffect(() => {
  //   if (filters.classId && filters.gradeId && filters.academicYearId) {
  //     refetchScheduleList();
  //   }
  // }, [filters.classId, refetchScheduleList]);

  useEffect(() => {
    if (scheduleSelected) {
      refetchScheduleDetail();
    }
  }, [scheduleSelected, refetchScheduleDetail]);

  useEffect(() => {
    if (grades?.length && !filters.gradeId) {
      setFilters(prev => ({ ...prev, gradeId: grades[0].gradeId }));
    }
    if (academics?.length && !filters.academicYearId) {
      setFilters(prev => ({ ...prev, academicYearId: academics[0].academicYearID }));
    }
    if (classes?.length && !filters.classId) {
      setFilters(prev => ({ ...prev, classId: classes[0].classId }));
    }
    if (scheduleList?.length && !scheduleSelected) {
      setScheduleSelected(scheduleList[0].scheduleId);
    }
  }, [grades, academics, classes, scheduleList]);

  useEffect(() => {
    if (scheduleDetail) {
      setWeeklySchedule(
        scheduleDetail.slots.map((item: SlotDetailResponse) => ({
          slotDetailID: item?.slotDetailID,
          teacherCode: item?.teacherCode,
          start: moment(item.slotStart).toDate(),
          end: moment(item.slotEnd).toDate(),
          title: item.subjectName,
          teacherName: item.teacherCode
        }))
      );
    }
  }, [scheduleDetail]);

  // Import Schedule
  const { sessions, refetch: refetchSessions } = useGetAllSessionHook();
  const { slots, refetch: refetchSlots } = useGetAllSlotHook();
  const { subjects, refetch: refetchSubject } = useGetSubjects({
    schoolId: getSchoolInfo()?.schoolId
  });

  const formatData = (selectedClassId: string, extractedData: string[][][]): void => {
    const schoolId = getSchoolInfo()?.schoolId;
    if (!schoolId || !subjects) {
      console.error('Không tìm thấy schoolId hoặc subjects');
      return;
    }

    const now = new Date();

    // // Tạo ánh xạ subjectCode -> subjectId
    // const subjectMap = new Map(
    //   subjects.map(subject => [subject.subjectCode, subject.subjectId])
    // );

    // Tạo ánh xạ subjectCode -> subjectId từ subjects API
    const subjectMap = new Map<string, string>();
    subjects.forEach(({ subjectId, subjectCode }) => {
      subjectCode.forEach((code: string) => {
        subjectMap.set(code, subjectId);
      });
    });

    // Nhóm sessions theo ngày và buổi (sáng/chiều)
    const groupedSessions: Record<string, any[]> = sessions?.reduce(
      (acc: any, session: any) => {
        const key = `${session.dayOfWeek}-${session.periodName}`;
        acc[key] = acc[key] || [];
        acc[key].push(session);
        return acc;
      },
      {}
    );

    // Phân loại slots theo buổi (API đã sắp xếp sẵn)
    const morningSlots =
      slots?.filter((slot: any) => slot.slotIndex >= 1 && slot.slotIndex <= 5) || [];
    const afternoonSlots =
      slots?.filter((slot: any) => slot.slotIndex >= 6 && slot.slotIndex <= 9) || [];

    // Tạo danh sách sessions trong CreateScheduleRequest
    const scheduleDetails: CreateScheduleDetailRequest[] = Object.entries(
      groupedSessions
    ).map(([_, sessionGroup], dayIndex) => {
      const { periodName, id: sessionId } = sessionGroup[0];
      const relevantSlots = periodName === 'Sáng' ? morningSlots : afternoonSlots;

      return {
        classId: selectedClassId,
        sessionId,
        slotDetails: relevantSlots.map((slot: any, slotIndex: number) => {
          const subjectCode = extractedData[0]?.[dayIndex]?.[slotIndex] || '';
          console.log('subjectCode: ', subjectCode);
          console.log('session: ', sessionId);
          return {
            slotID: slot.slotId, // Đảm bảo slotID là chuỗi
            subjectId: subjectMap.get(subjectCode) || '', // Mapping subjectCode -> subjectId
            teacherCode: undefined
          };
        }),
        sessions: [] // Add an empty array for sessions if needed
      };
    });

    // const scheduleRequest: CreateScheduleRequest = {
    //   time: now.toISOString(),
    //   classId: selectedClassId,
    //   schoolId,
    //   sessions: scheduleDetails
    // };

    // console.log('CreateScheduleRequest:', scheduleRequest);
  };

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

  const handleEvent = (data: any) => {
    if (filters.classId && data) {
      formatData(filters.classId, data);
    }
    // if (subjects) {
    //   const subjectMap = new Map(
    //     subjects.map(subject => [subject.subjectCode, subject.subjectId])
    //   );

    //   // Kiểm tra subjectMap có đúng không
    //   console.log('subjectMap:', subjectMap);
    // }
  };

  const handleRefetchData = () => {
    refetchScheduleDetail();
  };

  const deleteSchedule = useDeleteScheduleHook();

  const handleDeleteSchedule = async () => {
    setConfirmOpen(false);
    const isSuccess = await deleteSchedule(scheduleDetail?.scheduleId ?? '');
    if (isSuccess) {
      refetchScheduleDetail();
    }
  };

  const isSchoolAdmin = hasRole('SCHOOL_ADMIN');

  return (
    <>
      {!isMobile && (
        <Row>
          <div>
            <Space className='mb-2 d-flex justify-content-between'>
              <div>
                {!(role === 'ATTENDANCE_STUDENT' || role === 'NORMAL_STUDENT') && (
                  <Select
                    options={
                      grades?.map((grade: Grade) => ({
                        value: grade.gradeId,
                        label: grade.gradeName
                      })) || []
                    }
                    placeholder='Chọn Khối'
                    value={filters.gradeId}
                    onChange={value => setFilters({ ...filters, gradeId: value })}
                    style={{ width: 150, marginRight: 10 }}
                    allowClear
                  />
                )}
                {!(role === 'ATTENDANCE_STUDENT' || role === 'NORMAL_STUDENT') && (
                  <Select
                    options={
                      academics?.map((academic: AcademicYears) => ({
                        value: academic.academicYearID,
                        label: academic.academicYearName
                      })) || []
                    }
                    placeholder='Chọn Năm học'
                    value={filters.academicYearId}
                    onChange={value => setFilters({ ...filters, academicYearId: value })}
                    style={{ width: 150, marginRight: 10 }}
                    allowClear
                  />
                )}
                {!(role === 'ATTENDANCE_STUDENT' || role === 'NORMAL_STUDENT') && (
                  <Select
                    options={
                      Array.isArray(classes)
                        ? classes.map((classItem: any) => ({
                            value: classItem.classId,
                            label: classItem.className
                          })) || []
                        : []
                    }
                    placeholder='Chọn Lớp'
                    value={filters.classId}
                    onChange={value => {
                      setFilters({ ...filters, classId: value });
                    }}
                    style={{ width: 150, marginRight: 10 }}
                  />
                )}
                <Select
                  options={
                    Array.isArray(scheduleList)
                      ? scheduleList.map((schedule: ScheduleResponse) => ({
                          value: schedule.scheduleId,
                          label: `Từ ngày ${Dayjs(schedule.time).format('DD-MM-YYYY')}`
                        }))
                      : []
                  }
                  placeholder='Chọn thời khóa biểu'
                  value={scheduleSelected}
                  onChange={value => {
                    setScheduleSelected(value);
                  }}
                  style={{ width: 200, marginRight: 10 }}
                />

                {scheduleSelected && (
                  <Button
                    onClick={() => setOpenAddSlotModal(true)}
                    type='primary'
                    icon={<PlusOutlined />}
                    style={{ marginRight: 10 }}
                  >
                    Tạo tiết học
                  </Button>
                )}

                {scheduleSelected && (
                  <Button
                    onClick={() => setConfirmOpen(true)}
                    style={{ backgroundColor: ' red', color: 'white' }}
                    icon={<FaTrashAlt />}
                  >
                    Xóa thời khóa biểu
                  </Button>
                )}
              </div>

              <div>
                {isSchoolAdmin && (
                  <Button
                    onClick={() => setOpenAddListModal(true)}
                    type='primary'
                    icon={<PlusOutlined />}
                  >
                    Tạo thời khoá biểu
                  </Button>
                )}
              </div>
            </Space>
          </div>
          <div className={styles.container}>
            <h1 className={styles.title}>Thời Khóa Biểu</h1>
            <Calendar
              localizer={localizer}
              events={weeklySchedule}
              style={{ height: 500 }}
              min={moment('2025-01-22T07:00:00').toDate()}
              max={moment('2025-01-22T18:00:00').toDate()}
              startAccessor={'start'}
              endAccessor={'end'}
              defaultView={'week'}
              views={['week']}
              step={45}
              timeslots={1}
              onNavigate={handleNavigate}
              onDoubleClickEvent={e => {
                setUpdateSlotModal(true);
                setSlotDetailSelected(e);
              }}
              // onSelectSlot={e => console.log(e)}
              // onSelecting={() => console.log('a')}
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
                // timeGutterHeader: () => <div>Tiết học</div>,
                event: ({ event }) => (
                  <div className={cx('slotDetailItem')}>
                    <div className={cx('subjectName', 'w-100')}>{event.title}</div>
                    <div className={cx('teacherName')}>{event.teacherName}</div>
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
        </Row>
      )}

      {isMobile && (
        <>
          <Row className='mb-2 w-100'>
            {!(role === 'ATTENDANCE_STUDENT' || role === 'NORMAL_STUDENT') && (
              <Select
                className='w-100 mb-2'
                options={
                  grades?.map((grade: Grade) => ({
                    value: grade.gradeId,
                    label: grade.gradeName
                  })) || []
                }
                placeholder='Chọn Khối'
                value={filters.gradeId}
                onChange={value => setFilters({ ...filters, gradeId: value })}
                style={{ width: 150, marginRight: 10 }}
                allowClear
              />
            )}
            {!(role === 'ATTENDANCE_STUDENT' || role === 'NORMAL_STUDENT') && (
              <Select
                className='w-100 mb-2'
                options={
                  academics?.map((academic: AcademicYears) => ({
                    value: academic.academicYearID,
                    label: academic.academicYearName
                  })) || []
                }
                placeholder='Chọn Năm học'
                value={filters.academicYearId}
                onChange={value => setFilters({ ...filters, academicYearId: value })}
                style={{ width: 150 }}
                allowClear
              />
            )}
            {!(role === 'ATTENDANCE_STUDENT' || role === 'NORMAL_STUDENT') && (
              <Select
                className='w-100 mb-2'
                options={
                  Array.isArray(classes)
                    ? classes.map((classItem: any) => ({
                        value: classItem.classId,
                        label: classItem.className
                      })) || []
                    : []
                }
                placeholder='Chọn Lớp'
                value={filters.classId}
                onChange={value => setFilters({ ...filters, classId: value })}
                style={{ width: 150 }}
              />
            )}
            <Select
              className='w-100 mb-2'
              options={
                Array.isArray(scheduleList)
                  ? scheduleList.map((schedule: ScheduleResponse) => ({
                      value: schedule.scheduleId,
                      label: `Từ ngày ${Dayjs(schedule.time).format('DD-MM-YYYY')}`
                    }))
                  : []
              }
              placeholder='Chọn thời khóa biểu'
              value={scheduleSelected}
              onChange={value => setScheduleSelected(value)}
              style={{ width: 200 }}
            />
          </Row>
          <Row>
            <div className={styles.container}>
              <h1 className={styles.title}>Thời Khóa Biểu</h1>
              <Calendar
                localizer={localizer}
                events={weeklySchedule}
                style={{ height: 500 }}
                min={moment('2025-01-22T07:00:00').toDate()}
                max={moment('2025-01-22T18:00:00').toDate()}
                startAccessor={'start'}
                endAccessor={'end'}
                defaultView={'day'}
                views={['day']}
                step={45}
                timeslots={1}
                onNavigate={handleNavigate}
                onDoubleClickEvent={e => {
                  setUpdateSlotModal(true);
                  setSlotDetailSelected(e);
                }}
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
                  // timeGutterHeader: () => <div>Tiết học</div>,
                  event: ({ event }) => (
                    <div className={cx('slotDetailItem')}>
                      <div className={cx('subjectName', 'w-100')}>{event.title}</div>
                      <div className={cx('teacherName')}>{event.teacherName}</div>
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
                  previous: 'Hôm Trước',
                  next: 'Hôm Sau',
                  today: 'Hôm nay'
                }}
              />
            </div>
          </Row>
        </>
      )}

      <UploadSchedule
        open={openAddListModal}
        onClose={() => setOpenAddListModal(false)}
        onUpload={() => {}}
      />

      <CreateSlotModal
        open={openAddSlotModal}
        onClose={() => setOpenAddSlotModal(false)}
        onReload={handleRefetchData}
        scheduleDetailSelected={scheduleDetailSelected}
      />

      <UpdateSlotModal
        open={updateSlotModal}
        onClose={() => setUpdateSlotModal(false)}
        onReload={handleRefetchData}
        slotDetailSelected={slotDetailSelected}
      />

      <ConfirmModal
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleDeleteSchedule}
        title={'Xác nhận xóa'}
        message={'Bạn có chắc chắn muốn xóa thời khóa biểu này không?'}
        type='error'
      />
    </>
  );
};

export default ScheduleClass;
