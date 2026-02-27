import { TiDeleteOutline } from 'react-icons/ti';
import { IModalProps } from '@/types/components/modal';
import { yupResolver } from '@hookform/resolvers/yup';
import {
  Modal,
  Input,
  Button,
  DatePicker,
  Select,
  Switch,
  Typography,
  Space,
  Divider,
  InputRef,
  Checkbox
} from 'antd';
import { useForm, Controller, useFieldArray, set } from 'react-hook-form';
// import { createTeacherSchema } from '../../../accountForm';
import { SystemHooks } from '@/hooks/system';
import { useGetInfo } from '@/hooks/info/useGetInfo';
import { MinusCircleOutlined, PlusOutlined, SmileOutlined } from '@ant-design/icons';
import { useCreateSubject } from '@/hooks/class';
import { useEffect, useRef, useState } from 'react';
import { FaRegSquareMinus } from 'react-icons/fa6';
import { createSubjectSchema } from '../../../subjectForm';
import { onChange } from 'node_modules/react-toastify/dist/core/store';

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

const { Title, Text } = Typography;

const CreateSubjectModal = (props: IModalProps) => {
  const { open, onClose, onReload } = props;

  const { getSchoolInfo } = useGetInfo();

  const { examList } = SystemHooks();

  const createSubject = useCreateSubject();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    getValues,
    setValue,
    watch
  } = useForm<SubjectData>({
    resolver: yupResolver(createSubjectSchema as any),
    defaultValues: {
      schoolId: getSchoolInfo().schoolId,
      examComponentData: examList.map(exam => ({
        isSelected: false,
        examId: exam.examID,
        quantity: ''
      }))
    }
  });

  const handleSubmitCreate = async (data: SubjectData) => {
    const filteredExamData = data.examComponentData
      ?.filter(item => item.isSelected)
      .map(item => ({
        examId: item.examId,
        quantity: parseInt(item.quantity ?? '0').toString()
      }));

    const payload = {
      ...data,
      examComponentData:
        filteredExamData?.length && haveMark ? filteredExamData : undefined
    };

    const isSuccess = await createSubject(payload);
    if (isSuccess) {
      handleResetForm();
      onReload();
      onClose();
      reset();
    }
  };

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

  // const removeItem = (index: number) => {
  //   setItems(prevItems => prevItems.filter((_, i) => i !== index));
  // };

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

  const haveMark = watch('haveMark', false);

  return (
    <Modal
      open={open}
      onCancel={onClose}
      footer={null}
      width={800}
    >
      <h2 className='text-center p-3'>Tạo môn học mới</h2>
      <form
        onSubmit={handleSubmit(handleSubmitCreate)}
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
                      className='w-100 d-flex justify-content-between align-items-center'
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

        <Controller
          name='schoolId'
          control={control}
          defaultValue={getSchoolInfo().schoolId}
          render={({ field }) => (
            <input
              type='hidden'
              {...field}
            />
          )}
        />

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
            {isSubmitting ? 'Đang tạo môn học...' : 'Tạo môn học'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default CreateSubjectModal;
