import { useMemo, useState } from 'react';
import { Modal, Button, Upload, Select, DatePicker } from 'antd';
import { InboxOutlined, DownloadOutlined, UploadOutlined } from '@ant-design/icons';
import * as XLSX from 'xlsx';
import ExcelJS from 'exceljs';
import {
  useCreateScheduleHook,
  useGetAllSessionHook,
  useGetAllSlotHook
} from '@/hooks/schedule';
import { generateScheduleForClass } from '@/utils/generated';
import { AcademicHooks } from '@/hooks/academic';
import { useGetAllClasses, useGetSubjects } from '@/hooks/class';
import { useGetInfo } from '@/hooks/info/useGetInfo';
import stringSimilarity from 'string-similarity';
import { CreateScheduleRequest } from '@/services/schedule';
import Dayjs from 'dayjs';

interface UploadScheduleModalProps {
  open: boolean;
  onClose: () => void;
  onUpload: (data: any[]) => void;
}

const textMorning = 'Sáng';
const textAfternoon = 'Chiều';

const UploadSchedule: React.FC<UploadScheduleModalProps> = ({
  open,
  onClose,
  onUpload
}) => {
  const [fileList, setFileList] = useState<any[]>([]);
  const [fileData, setFileData] = useState<any[]>([]);

  const [importObj, setImportObj] = useState<CreateScheduleRequest>();

  const [selectedClasses, setSelectedClasses] = useState<
    {
      classId: string;
      className: string;
    }[]
  >([]);

  const { academics } = AcademicHooks();
  const [selectedAcademic, setSelectedAcademic] = useState<string>('');
  const [seletedDate, setSeletedDate] = useState<string>('');

  const { sessions } = useGetAllSessionHook();
  const { slots } = useGetAllSlotHook();

  const { getSchoolInfo } = useGetInfo();

  const { classes, error } = useGetAllClasses(
    getSchoolInfo()?.schoolId,
    selectedAcademic
  );

  const createSchedule = useCreateScheduleHook();

  const { subjects } = useGetSubjects({
    schoolId: getSchoolInfo()?.schoolId
  });

  const subjectMap = useMemo(() => {
    return subjects?.reduce(
      (acc, subject) => {
        (subject.subjectCode || []).forEach(code => {
          acc[code.trim().toLocaleLowerCase()] = subject.subjectId;
        });
        return acc;
      },
      {} as Record<string, any>
    );
  }, [subjects]);

  const separator = (str: string) => {
    const regex = /^(.*?)\s*-\s*(.*?)$/;
    const match = str.match(regex);

    return match ? [match[1], match[2]] : [str, ''];
  };

  // const findClosestSubject = (subjectId: string) => {
  //   const keys = Object.keys(subjectMap || {});
  //   const bestMatch = stringSimilarity.findBestMatch(subjectId, keys);
  //   return subjectMap?.[bestMatch.bestMatch.target] || null;
  // };

  const handleUpload = (file: Blob) => {
    const reader = new FileReader();
    reader.onload = e => {
      const binaryStr = e.target?.result;
      const workbook = XLSX.read(binaryStr, { type: 'binary' });
      const sheet = workbook.Sheets[workbook.SheetNames[0]];

      const numberOfClass = selectedClasses.length;

      const readRangeByColumn = (
        sheet: XLSX.WorkSheet,
        start: { col: string; row: number },
        end: { col: string; row: number }
      ) => {
        const result: {
          classId: string;
          sessions: {
            sessionId: string;
            slotDetails: {
              slotID: string;
              subjectId: string;
              teacherCode: string;
            }[];
          }[];
        }[] = [];

        const className = sheet[`A${start.row - 2}`]?.v;
        const classId = selectedClasses.find(function (classItem) {
          return classItem.className === className;
        })?.classId;

        let sessionIndex = 1;
        const sessionList: {
          sessionId: string;
          slotDetails: {
            slotID: string;
            subjectId: string;
            teacherCode: string;
          }[];
        }[] = [];
        for (
          let colCode = start.col.charCodeAt(0);
          colCode <= end.col.charCodeAt(0);
          colCode++
        ) {
          let index = 1;
          const rowDataMorning: {
            slotID: string;
            subjectId: string;
            teacherCode: string;
          }[] = [];
          for (
            let row = start.row;
            row < Math.floor((end.row - start.row + 1) / 2) + start.row;
            row++
          ) {
            const cellAddress = String.fromCharCode(colCode) + row;
            const [subjectName, teacherCode] = separator(sheet[cellAddress]?.v ?? '');

            const getSubjectId = subjectMap?.[subjectName.trim().toLocaleLowerCase()];
            if (getSubjectId) {
              rowDataMorning.push({
                slotID: slots?.find(_slot => _slot.slotIndex === index)?.slotId || '',
                // subjectId: findClosestSubject(subjectId),
                subjectId: getSubjectId,
                teacherCode
              });
            }
            index++;
          }

          sessionList.push({
            sessionId:
              sessions?.find(
                _session =>
                  _session.dayOfWeek === sessionIndex &&
                  _session.periodName === textMorning
              )?.id || '',
            slotDetails: rowDataMorning
          });

          const rowDataAfternoon: {
            slotID: string;
            subjectId: string;
            teacherCode: string;
          }[] = [];
          for (
            let row = Math.floor((end.row - start.row + 1) / 2) + start.row + 1;
            row <= end.row;
            row++
          ) {
            const cellAddress = String.fromCharCode(colCode) + row;
            const [subjectName, teacherCode] = separator(sheet[cellAddress]?.v ?? '');

            const getSubjectId = subjectMap?.[subjectName.trim().toLocaleLowerCase()];
            if (getSubjectId) {
              rowDataAfternoon.push({
                slotID: slots?.find(_slot => _slot.slotIndex === index)?.slotId || '',
                subjectId: getSubjectId,
                teacherCode
              });
            }
            index++;
          }

          sessionList.push({
            sessionId:
              sessions?.find(
                _session =>
                  _session.dayOfWeek === sessionIndex &&
                  _session.periodName === textAfternoon
              )?.id || '',
            slotDetails: rowDataAfternoon
          });

          sessionIndex++;

          // resultSub.push(rowDataMorning);
          // resultSub.push(rowDataAfternoon);
        }

        const resultSession = sessionList
          .filter(sessionItem => sessionItem.slotDetails.length > 0)
          .map(session => {
            return {
              sessionId: session.sessionId,
              slotDetails: session.slotDetails
            };
          });

        result.push({
          classId: classId || '',
          sessions: resultSession
        });

        return result;
        // return resultSub;
      };

      const ranges = [];
      for (let i = 1; i <= numberOfClass; i++) {
        ranges.push({
          start: { col: 'C', row: 4 + (i - 1) * 14 + (i - 1) },
          end: { col: 'H', row: 14 + (i - 1) * 14 + (i - 1) }
        });
        // ranges.push({
        //   start: { col: 'D', row: 10 + (i - 1) * 14 },
        //   end: { col: 'I', row: 14 + (i - 1) * 14 }
        // });
      }

      const extractedData = ranges.map(range =>
        readRangeByColumn(sheet, range.start, range.end)
      );

      const importObj: CreateScheduleRequest = {
        schoolId: getSchoolInfo()?.schoolId,
        time: Dayjs(seletedDate, 'DD-MM-YYYY').toISOString(),
        schedules: extractedData.flat()
      };

      console.log(importObj);
      setImportObj(importObj);
    };
    reader.readAsBinaryString(file);
    return false;
  };

  // Gọi hàm khi cần tải file
  // createTimetableExcel();

  const handleSubmit = async () => {
    if (importObj) {
      const isSuccess = await createSchedule(importObj);
      if (isSuccess) {
        onUpload(fileData);
        onClose();
      }
    } else {
      console.error('Import object is undefined');
    }
  };

  const customSort = (a: string, b: string) => {
    const regex = /(\d+)([A-Z]+)(\d*)/;
    const [_, numA, letterA, subA] = a.match(regex) || [];
    const [__, numB, letterB, subB] = b.match(regex) || [];

    if (numA !== numB) {
      return parseInt(numA) - parseInt(numB);
    }

    if (letterA !== letterB) {
      return letterA.localeCompare(letterB);
    }

    return parseInt(subA || '0') - parseInt(subB || '0');
  };

  return (
    <Modal
      title='Nhập thời khóa biểu'
      open={open}
      onCancel={onClose}
      footer={null}
      width={1200}
    >
      <div
        style={{ marginBottom: 20 }}
        className='d-flex justify-content-start gap-4'
      >
        <div className='d-flex flex-column'>
          <p
            className={`${!(selectedAcademic || selectedAcademic !== '') && 'text-danger'}`}
          >
            Chọn năm học
          </p>
          <Select
            value={selectedAcademic}
            placeholder='Chọn năm học'
            options={academics.map(academic => ({
              value: academic.academicYearID,
              label: academic.academicYearName
            }))}
            onChange={value => {
              setSelectedAcademic(value);
            }}
            style={{ width: 120 }}
            allowClear={false}
          />
        </div>

        <div className='d-flex flex-column'>
          <p className={`${!(seletedDate || seletedDate !== '') && 'text-danger'}`}>
            Chọn ngày bắt đầu
          </p>
          <DatePicker
            onChange={(date, dateString: string | string[]) =>
              setSeletedDate(
                Array.isArray(dateString) ? dateString.join(', ') : dateString
              )
            }
            placeholder='Chọn ngày'
            format='DD-MM-YYYY'
            allowClear={false}
          />
        </div>
      </div>
      {selectedAcademic && (
        <div className='pb-3'>
          <p>Chọn lớp</p>
          <div className='d-flex gap-3'>
            <Select
              value={selectedClasses.map(classItem => classItem.classId)}
              mode='multiple'
              placeholder='Chọn lớp'
              options={classes
                ?.map(classItem => ({
                  label: classItem.className,
                  value: classItem.classId
                }))
                .sort((a, b) => customSort(a.label, b.label))}
              onChange={(values, option) => {
                setSelectedClasses(
                  option && Array.isArray(option)
                    ? option.map(opt => ({ classId: opt.value, className: opt.label }))
                    : []
                );
              }}
              style={{ width: '100%' }}
            />

            <Button
              type={'primary'}
              style={{
                backgroundColor: '#4CAF50',
                borderRadius: 8,
                fontWeight: 'bold'
              }}
              onClick={() => {
                setSelectedClasses(
                  classes?.map(classItem => ({
                    classId: classItem.classId,
                    className: classItem.className
                  })) || []
                );
              }}
            >
              Chọn tất cả
            </Button>
          </div>

          <Button
            type='primary'
            style={{
              backgroundColor: '#4CAF50',
              borderRadius: 8,
              fontWeight: 'bold',
              marginBottom: 10,
              width: '100%'
            }}
            className='my-4'
            icon={<DownloadOutlined />}
            // onClick={handleDownloadSample}
            onClick={() =>
              generateScheduleForClass({
                classIds: selectedClasses
                  .map(classItem => classItem.className)
                  .sort(customSort),
                date: seletedDate
              })
            }
            disabled={selectedClasses.length === 0}
          >
            Tải file thời khoá biểu
          </Button>
        </div>
      )}
      <Upload.Dragger
        accept='.xlsx,.xls'
        beforeUpload={handleUpload}
        fileList={fileList}
        onRemove={() => setFileList([])}
      >
        <p className='ant-upload-drag-icon'>
          <InboxOutlined />
        </p>
        <p className='ant-upload-text'>Nhấn và kéo thả file vào đây</p>
        <Button icon={<UploadOutlined />}>Chọn file Excel</Button>
      </Upload.Dragger>
      <div style={{ marginTop: 20 }}>
        <Button
          type='primary'
          onClick={handleSubmit}
          style={{
            width: '100%',
            backgroundColor: '#4CAF50',
            borderRadius: 8,
            fontWeight: 'bold'
          }}
        >
          Nhập thời khóa biểu
        </Button>
      </div>
    </Modal>
  );
};

export default UploadSchedule;
