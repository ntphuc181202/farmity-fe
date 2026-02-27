import { IModalProps } from '@/types/components/modal';
import {
  Modal,
  Input,
  Button,
  DatePicker,
  Select,
  InputRef,
  Divider,
  Space,
  Switch,
  Checkbox,
  Typography
} from 'antd';
import { useForm, Controller } from 'react-hook-form';
import { SystemHooks } from '@/hooks/system';
import { useEffect, useRef, useState } from 'react';
import { useGetInfo } from '@/hooks/info/useGetInfo';
import { MinusCircleOutlined, PlusOutlined } from '@ant-design/icons';
import { useGetSubject, useUpdateSubject } from '@/hooks/class';
import { yupResolver } from '@hookform/resolvers/yup';
import { updateSubjectSchema } from '../../../subjectForm';
import { SubjectReq } from '@/services/class';
import ConfirmModal from '@/components/ConfirmModal';

type SubjectData = {
  subjectName: string;
  subjectCode: string[];
  haveMark: boolean;
  schoolId: string;
  examComponentData?: ExamSubjectData[];
  classroomId?: string[];
};

type ExamSubjectData = {
  isSelected: boolean;
  examId: string;
  quantity?: string | null;
};

const { Text } = Typography;

const UpdateSubjectModal = (
  props: IModalProps & {
    subjectId: string;
  }
) => {
  const { open, onClose, onReload, subjectId } = props;
  const [confirmOpen, setConfirmOpen] = useState<boolean>(false);

  const { examList } = SystemHooks();

  const [roleListSelected, setRoleListSelected] = useState<string[]>([]);

  const { getSchoolInfo } = useGetInfo();

  const updateSubject = useUpdateSubject();

  const { subject, refetch } = useGetSubject(
    subjectId ? { subjectId } : { subjectId: '' }
  );

  useEffect(() => {
    if (open) {
      handleResetForm();
      refetch();
    }
  }, [subjectId]);

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    getValues,
    setValue,
    watch
  } = useForm<SubjectData>({
    resolver: yupResolver(updateSubjectSchema as any)
  });

  const handleResetForm = () => {
    reset({
      examComponentData: examList.map((_, index) => ({
        isSelected: false,
        examId: examList[index].examID,
        quantity: ''
      }))
    });
    setSelectedExams({});
  };

  useEffect(() => {
    if (subject) {
      setValue('subjectName', subject.subjectName || '');

      setValue('subjectCode', subject.subjectCode || []);
      setItems(subject.subjectCode || []);

      setValue('haveMark', subject.subjectType || false);

      // const newSelectedExams: Record<string, boolean> = {};
      subject.examComponentData?.forEach((exam, indexx) => {
        examList.forEach((examItem, index) => {
          if (examItem.examID === exam.examId) {
            // setValue(`examComponentData.${index}.isSelected`, true);
            setSelectedExams(prev => ({
              ...prev,
              [exam.examId]: true
            }));
            setValue(`examComponentData.${index}.isSelected`, true);
            setValue(`examComponentData.${index}.quantity`, exam.quantity ?? '');
          }
        });
      });

      // setSelectedExams(newSelectedExams);

      // subject.examComponentData?.forEach((exam, index) => {
      //   if (exam.examId) {
      //     setValue(`examComponentData.${index}.isSelected`, true);
      //     setValue(`examComponentData.${index}.examId`, exam.examId);
      //     setValue(`examComponentData.${index}.quantity`, exam.quantity);
      //   }
      // });
    }
  }, [subject, setValue]);

  const handleSubmitUpdate = async (data: SubjectData) => {
    console.log(data);
    const filteredExamData = data.examComponentData
      ?.filter(item => item.isSelected)
      .map(item => ({
        examId: item.examId,
        quantity: parseInt(item.quantity ?? '0').toString()
      }));
      setConfirmOpen(false);
    const payload: SubjectReq = {
      ...data,
      examComponentData:
        filteredExamData?.length && haveMark ? filteredExamData : undefined,
      schoolId: getSchoolInfo().schoolId,
      subjectId: subjectId
    };

    const isSuccess = await updateSubject({ ...payload });
    if (isSuccess) {
      onReload();
      onClose();
    }
  };

  const [items, setItems] = useState<string[]>([]);
  const [name, setName] = useState('');
  const inputRef = useRef<InputRef>(null);

  const onNameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setName(event.target.value);
  };

  const addItem = (e: any) => {
    e.preventDefault();

    if (!name.trim()) return;
    setItems(prevItems => [...prevItems, name]);

    const selectedValues = watch('subjectCode') || [];

    setValue('subjectCode', [...selectedValues, name]);
    setName('');

    setTimeout(() => {
      inputRef.current?.focus();
    }, 0);
  };

  useEffect(() => {
    setValue('subjectCode', items);
  }, [items, setValue]);

  const removeAllItems = () => {
    setItems([]);
  };

  const removeSelectedItems = () => {
    setValue('subjectCode', []);
  };

  const selectAllItems = () => {
    setValue('subjectCode', items);
  };

  const [selectedExams, setSelectedExams] = useState<Record<string, boolean>>({});

  const handleCheckboxChange = (examID: string, index: number) => {
    setSelectedExams(prev => {
      const updated = { ...prev, [examID]: !prev[examID] };

      setValue(`examComponentData.${index}`, {
        isSelected: updated[examID],
        examId: examID,
        quantity: updated[examID] ? getValues(`examComponentData.${index}.quantity`) : ''
      });

      return updated;
    });
  };

  // console.log('selectedExams', selectedExams);

  const haveMark = watch('haveMark', false);

  return (
    <Modal
      open={open}
      onCancel={onClose}
      footer={null}
      width={800}
    >
      <h2 className='text-center p-3'>Cập nhật môn học</h2>
      <form
        onSubmit={handleSubmit(() => setConfirmOpen(true))}
        className='subject-form'
      >
        <div className='form-group my-3'>
          <label
            htmlFor='subjectName'
            className='form-label'
          >
            Tên môn học <span className='text-danger'>*</span>
          </label>
          <Controller
            name='subjectName'
            control={control}
            render={({ field }) => (
              <Input
                id='username'
                type='text'
                placeholder='Nhập tên môn học'
                {...field}
                className='form-input'
              />
            )}
          />
          {errors.subjectName && (
            <span className='error-message'>{errors.subjectName.message}</span>
          )}
        </div>

        <div className='form-group d-flex flex-column my-3'>
          <label
            htmlFor='subjectCode'
            className='form-label'
          >
            Mã môn học <span className='text-danger'>*</span>
          </label>
          <Controller
            name='subjectCode'
            control={control}
            render={({ field }) => (
              <Select
                className='w-100'
                placeholder='Chọn mã môn học'
                {...field}
                mode='multiple'
                dropdownRender={menu => (
                  <>
                    {menu}
                    <Divider style={{ margin: '8px 0' }} />
                    <Space
                      style={{ padding: '0 8px 4px' }}
                      className='d-flex justify-content-end'
                    >
                      <Button
                        onClick={removeAllItems}
                        type='primary'
                        danger
                      >
                        <MinusCircleOutlined /> Xoá tất cả
                      </Button>
                      <Button
                        type='text'
                        onClick={removeSelectedItems}
                      >
                        <MinusCircleOutlined /> Bỏ chọn tất cả
                      </Button>
                      <Button
                        type='primary'
                        onClick={selectAllItems}
                      >
                        <PlusOutlined /> Chọn tất cả
                      </Button>
                      <Input
                        placeholder='Nhập mã môn học'
                        ref={inputRef}
                        value={name}
                        onChange={onNameChange}
                        onKeyDown={e => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            addItem(e);
                          }
                          if (e.key === 'Backspace') {
                            e.stopPropagation();
                          }
                        }}
                        id='subjectCode1'
                      />
                      <Button
                        type='text'
                        icon={<PlusOutlined />}
                        onClick={addItem}
                      >
                        Thêm mã
                      </Button>
                    </Space>
                  </>
                )}
                options={items.map(item => ({
                  label: <Space>{item}</Space>,
                  value: item
                }))}
                onKeyDown={e => {
                  if (
                    e.key === 'Backspace' &&
                    (e.target as HTMLElement).tagName !== 'INPUT' &&
                    (!getValues('subjectCode') || getValues('subjectCode').length === 0)
                  ) {
                    e.preventDefault();
                  }
                }}
              />
            )}
          />
          {errors.subjectCode && (
            <span className='error-message'>{errors.subjectCode.message}</span>
          )}
        </div>

        <div className='form-group my-3'>
          <label
            htmlFor='haveMark'
            className='form-label'
          >
            Tính điểm <span className='text-danger'>*</span>
          </label>
          <Controller
            name='haveMark'
            control={control}
            defaultValue={false}
            render={({ field }) => (
              <div className='d-flex justify-content-between align-items-center p-3 bg-light rounded'>
                <Text>{field.value ? '🟢 Được tính điểm' : '🔴 Không tính điểm'}</Text>
                <Switch
                  checked={field.value}
                  onChange={checked => field.onChange(checked)}
                />
              </div>
            )}
          />
        </div>

        {/* <div className='form-group my-2'>
            <label
              htmlFor=''
              className='form-label'
            >
              Chọn loại môn <span className='text-danger'>*</span>
            </label>
  
            <Select
              mode='multiple'
              style={{ width: '100%' }}
              placeholder='Chọn loại môn học'
              onChange={handleExamSelectionChange}
              options={
                examList &&
                examList.map(exam => ({ label: exam.examName, value: exam.examID }))
              }
            />
          </div> */}

        {haveMark &&
          examList.map((item, index) => (
            <div
              key={item.examID}
              className='form-group my-2'
            >
              <div className='d-flex gap-4'>
                <Controller
                  name={`examComponentData.${index}.isSelected`}
                  control={control}
                  render={({ field }) => (
                    <Checkbox
                      {...field}
                      key={item.examID}
                      checked={!!selectedExams[item.examID]}
                      onChange={e => {
                        handleCheckboxChange(item.examID, index);
                        field.onChange(e.target.checked);
                      }}
                    />
                  )}
                />

                <Controller
                  name={`examComponentData.${index}.examId`}
                  control={control}
                  defaultValue={item.examID}
                  render={({ field }) => (
                    <Select
                      {...field}
                      className='w-100'
                      variant='borderless'
                      defaultValue={item.examID}
                      onKeyDown={e => !selectedExams[item.examID] && e.preventDefault()}
                      suffixIcon={<></>}
                      style={{ pointerEvents: 'none' }}
                    >
                      {examList.map(exam => (
                        <Select.Option
                          key={exam.examID}
                          value={exam.examID}
                        >
                          {exam.examName}
                        </Select.Option>
                      ))}
                    </Select>
                  )}
                />
                {/* <div className='d-block'>
                  <p>{item.examName}</p>
                </div> */}

                <Controller
                  name={`examComponentData.${index}.quantity`}
                  control={control}
                  render={({ field }) => (
                    <Input
                      {...field}
                      type='number'
                      placeholder='Nhập số lượng'
                      className='w-25'
                      disabled={!selectedExams[item.examID]}
                      value={field.value ?? ''}
                    />
                  )}
                />
              </div>
              {errors.examComponentData?.[index]?.quantity && (
                <span className='error-message'>
                  {errors.examComponentData?.[index]?.quantity?.message}
                </span>
              )}
            </div>
          ))}

        {/* <Controller
          name='schoolId'
          control={control}
          defaultValue={getSchoolInfo().schoolId}
          render={({ field }) => (
            <input
              type='hidden'
              {...field}
            />
          )}
        /> */}

        {/* <div className='form-group my-2'>
            <label
              htmlFor='subjectCode'
              className='form-label'
            >
               <span className='text-danger'>*</span>
            </label>
            <Controller
              name='subjectCode'
              control={control}
              render={({ field }) => (
                <Input
                  id='subjectCode'
                  type='text'
                  placeholder='Nhập mã môn học'
                  {...field}
                  className='form-input'
                />
              )}
            />
            {errors.subjectCode && (
              <span className='error-message'>{errors.subjectCode.message}</span>
            )}
          </div> */}

        <div className='form-group py-3 d-flex justify-content-end gap-3'>
          <Button
            type='default'
            onClick={onClose}
            className='cancel-button'
          >
            Huỷ
          </Button>

          <Button
            type='primary'
            htmlType='submit'
            className='submit-button'
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Đang cập nhật môn học...' : 'Cập nhật môn học'}
          </Button>
        </div>
      </form>
      <ConfirmModal
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleSubmit(handleSubmitUpdate)}
        title='Xác nhận cập nhật'
        message='Bạn có chắc chắn muốn cập nhật môn học này không?'
        type='error'
      />
    </Modal>
  );
};

export default UpdateSubjectModal;
