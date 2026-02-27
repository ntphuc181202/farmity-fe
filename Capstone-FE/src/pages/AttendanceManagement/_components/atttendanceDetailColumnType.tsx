import {
  Button,
  Dropdown,
  Input,
  MenuProps,
  Radio,
  Select,
  Space,
  TableColumnsType
} from 'antd';
import { EllipsisOutlined } from '@ant-design/icons';
import { GrUpdate } from 'react-icons/gr';
import { StudentInClassResponse } from '@/services/class';
import { Controller } from 'react-hook-form';
import {
  AbsentReason,
  AttendanceStatus,
  StudentAttendanceReportResponse
} from '@/services/attendance';

export type StudentInClassColumnsType = {
  onView: (accountId: string) => void;
} & StudentInClassResponse;

export const StudentInClassColumns = ({
  isTeacher,
  control,
  setValue,
  watch,
  attendanceStatuses,
  absentReasons
}: any) => [
  {
    title: 'STT',
    dataIndex: '',
    key: 'STT',
    render: (_: any, __: any, index: number) => <span>{index + 1}</span>
  },
  {
    title: 'Mã định danh học sinh',
    dataIndex: 'publicStudentID',
    width: 200
  },
  {
    title: 'Họ và tên',
    dataIndex: 'fullName'
  },

  {
    title: 'Trạng thái',
    dataIndex: 'statusID',
    width: 200,

    render: (_: any, record: StudentInClassResponse) =>
      isTeacher ? (
        <Controller
          name={`attendanceData.${record.studentID}.statusID`}
          control={control}
          defaultValue={
            attendanceStatuses.find(
              (item: AttendanceStatus) => item.attendanceStatusCode == 'CO_MAT'
            ).attendanceStatusId
          }
          render={({ field }) => (
            <Radio.Group
              {...field}
              onChange={e =>
                setValue(`attendanceData.${record.studentID}.statusID`, e.target.value)
              }
            >
              {attendanceStatuses.map((status: AttendanceStatus) => (
                <Radio
                  key={status.attendanceStatusId}
                  value={status.attendanceStatusId}
                >
                  {status.attendanceStatusName}
                </Radio>
              ))}
            </Radio.Group>
          )}
        />
      ) : (
        <>
          <Controller
            name={`attendanceData.${record.studentID}.statusID`}
            control={control}
            defaultValue={
              attendanceStatuses.find(
                (item: AttendanceStatus) => item.attendanceStatusCode == 'CO_MAT'
              ).attendanceStatusId
            }
            render={({ field }) => (
              <Radio.Group
                {...field}
                onChange={e =>
                  setValue(`attendanceData.${record.studentID}.statusID`, e.target.value)
                }
              >
                {attendanceStatuses
                  .filter(
                    (status: AttendanceStatus) =>
                      status.attendanceStatusCode != 'VANG_CO_PHEP'
                  )
                  .map((status: AttendanceStatus) => (
                    <Radio
                      key={status.attendanceStatusId}
                      value={status.attendanceStatusId}
                    >
                      {status.attendanceStatusName}
                    </Radio>
                  ))}
              </Radio.Group>
            )}
          />
        </>
      )
  },
  isTeacher && {
    title: 'Lý do',
    dataIndex: 'reasonID',
    width: 200,

    render: (_: any, record: StudentInClassResponse) => {
      const statusID = watch(`attendanceData.${record.studentID}.statusID`);
      const isDisabled =
        statusID !==
        attendanceStatuses.find(
          (item: AttendanceStatus) => item.attendanceStatusCode == 'VANG_CO_PHEP'
        ).attendanceStatusId;
      return (
        <Controller
          name={`attendanceData.${record.studentID}.reasonID`}
          control={control}
          render={({ field }) => (
            <Select
              {...field}
              onChange={value =>
                setValue(`attendanceData.${record.studentID}.reasonID`, value)
              }
              disabled={isDisabled}
              placeholder='Chọn lý do'
              style={{ width: '100%' }}
            >
              {absentReasons.map((reason: AbsentReason) => (
                <Select.Option
                  key={reason.reasonId}
                  value={reason.reasonId}
                >
                  {reason.reasonName}
                </Select.Option>
              ))}
            </Select>
          )}
        />
      );
    }
  },
  isTeacher && {
    title: 'Mô tả',
    dataIndex: 'description',
    width: 200,

    render: (_: any, record: StudentInClassResponse) => {
      const statusID = watch(`attendanceData.${record.studentID}.statusID`);
      const isDisabled =
        statusID !==
        attendanceStatuses.find(
          (item: AttendanceStatus) => item.attendanceStatusCode == 'VANG_CO_PHEP'
        ).attendanceStatusId;
      return (
        <Controller
          name={`attendanceData.${record.studentID}.description`}
          control={control}
          defaultValue={null}
          render={({ field }) => (
            <Input
              {...field}
              placeholder='Nhập mô tả'
              onChange={(e: any) =>
                setValue(`attendanceData.${record.studentID}.description`, e.target.value)
              }
              disabled={isDisabled}
            />
          )}
        />
      );
    }
  }
];

export type AttendanceStudentReportColumnsType = {
  onView: (accountId: string) => void;
} & StudentAttendanceReportResponse;

export const AttendanceStudentReportColumns = ({
  isTeacher,
  control,
  setValue,
  watch,
  attendanceStatuses,
  absentReasons
}: any) =>
  [
    {
      title: 'STT',
      dataIndex: '',
      key: 'STT',
      render: (_: any, __: any, index: number) => <span>{index + 1}</span>
    },
    {
      title: 'Mã định danh học sinh',
      dataIndex: 'publicStudentId',
      width: 200
    },
    {
      title: 'Họ và tên',
      dataIndex: 'fullName'
    },
    {
      title: 'Trạng thái',
      dataIndex: 'StatusId',
      width: 200,
      render: (_: any, record: StudentAttendanceReportResponse) => {
        // console.log('record: ', record);

        return (
          <Controller
            name={`attendanceData.${record.studentID}.statusId`}
            control={control}
            defaultValue={
              record.statusId ??
              attendanceStatuses.find(
                (item: AttendanceStatus) => item.attendanceStatusCode == 'CO_MAT'
              )?.attendanceStatusId
            }
            render={({ field }) => (
              <Radio.Group
                {...field}
                onChange={e => {
                  setValue(`attendanceData.${record.studentID}.statusId`, e.target.value);
                }}
              >
                {attendanceStatuses.map((status: AttendanceStatus) => (
                  <Radio
                    key={`${record.studentID}-${status.attendanceStatusId}`}
                    value={status.attendanceStatusId}
                  >
                    {status.attendanceStatusName}
                  </Radio>
                ))}
              </Radio.Group>
            )}
          />
        );
      }
    },
    isTeacher
      ? {
          title: 'Lý do',
          dataIndex: 'ReasonId',
          width: 200,
          render: (_: any, record: StudentAttendanceReportResponse) => {
            const statusID = watch(`attendanceData.${record.studentID}.statusId`);
            const isDisabled =
              statusID !==
                attendanceStatuses.find(
                  (item: AttendanceStatus) => item.attendanceStatusCode == 'VANG_CO_PHEP'
                )?.attendanceStatusId &&
              attendanceStatuses.find(
                (item: AttendanceStatus) => item.attendanceStatusCode == 'VANG_CO_PHEP'
              )?.attendanceStatusId !==
                attendanceStatuses.find(
                  (item: AttendanceStatus) => item.attendanceStatusId === record.statusId
                )?.attendanceStatusId;
            return (
              <Controller
                name={`attendanceData.${record.studentID}.reasonId`}
                control={control}
                defaultValue={record.reasonId ?? ''}
                render={({ field }) => (
                  <Select
                    {...field}
                    onChange={value =>
                      setValue(`attendanceData.${record.studentID}.reasonId`, value)
                    }
                    disabled={isDisabled}
                    placeholder='Chọn lý do'
                    style={{ width: '100%' }}
                  >
                    {absentReasons.map((reason: AbsentReason) => (
                      <Select.Option
                        key={reason.reasonId}
                        value={reason.reasonId}
                      >
                        {reason.reasonName}
                      </Select.Option>
                    ))}
                  </Select>
                )}
              />
            );
          }
        }
      : null,
    isTeacher
      ? {
          title: 'Mô tả',
          dataIndex: 'Description',
          width: 200,
          render: (_: any, record: StudentAttendanceReportResponse) => {
            const statusID = watch(`attendanceData.${record.studentID}.statusId`);
            const isDisabled =
              statusID !==
                attendanceStatuses.find(
                  (item: AttendanceStatus) => item.attendanceStatusCode == 'VANG_CO_PHEP'
                )?.attendanceStatusId &&
              attendanceStatuses.find(
                (item: AttendanceStatus) => item.attendanceStatusCode == 'VANG_CO_PHEP'
              )?.attendanceStatusId !==
                attendanceStatuses.find(
                  (item: AttendanceStatus) => item.attendanceStatusId === record.statusId
                )?.attendanceStatusId;
            return (
              <Controller
                name={`attendanceData.${record.studentID}.description`}
                control={control}
                defaultValue={record.description ?? ''}
                render={({ field }) => (
                  <Input
                    {...field}
                    placeholder='Nhập mô tả'
                    onChange={(e: any) =>
                      setValue(
                        `attendanceData.${record.studentID}.description`,
                        e.target.value
                      )
                    }
                    disabled={isDisabled}
                  />
                )}
              />
            );
          }
        }
      : null
  ].filter(Boolean);
