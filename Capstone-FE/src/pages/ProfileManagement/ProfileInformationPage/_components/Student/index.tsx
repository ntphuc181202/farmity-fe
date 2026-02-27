import { Col, Label, Row } from 'reactstrap';
import classNames from 'classnames/bind';
import styles from './ProfileInformationPage.module.scss';
import { useForm, Controller } from 'react-hook-form';
import { useEffect } from 'react';
import FarmityInput from '@/components/FarmityInput';
import FarmityButton from '@/components/FarmityButton';
import { IoIosSend } from 'react-icons/io';
import { useGetInfo } from '@/hooks/info/useGetInfo';
import { yupResolver } from '@hookform/resolvers/yup';
import { useGetStudent, useUpdateStudent } from '@/hooks/account';
import { useAuth } from '@/hooks/auth/useAuth';
import { updateStudentAccountSchema } from '@/pages/AccountManagement/_components/accountForm';
import { StudentOneReq } from '@/services/account';

const cx = classNames.bind(styles);

const StudentProfileManagement = () => {
  const { allInfo } = useGetInfo();
  const { student } = useGetStudent(allInfo()?.accountId ?? '');
  const updateStudent = useUpdateStudent();
  const { useResetAuth } = useAuth();
  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm<StudentOneReq>({
    resolver: yupResolver(updateStudentAccountSchema as any)
  });

  useEffect(() => {
    if (student) {
      setValue('fullName', student.fullName ?? '');
      setValue('citizenID', student.citizenID ?? '');
      setValue('address', student.address ?? '');
      setValue('hometown', student.hometown ?? '');
      setValue('presidentPlace', student.presidentPlace ?? '');
      setValue('dob', student.dob ?? '');
      setValue('unionJoinDate', student.unionJoinDate ?? '');
      setValue('email', student.email ?? '');
      setValue('phone', student.phone ?? '');
      setValue('parentPhone', student.parentPhone ?? '');
    }
  }, [student, setValue]);

  const handleSubmitUpdateStudent = async (data: any) => {
    try {
      const user = allInfo();
      if (!user) {
        console.error('Không tìm thấy thông tin tài khoản!');
        return;
      }

      const payload = {
        ...data,
        accountID: user.accountId,
      };
      const isSuccess = await updateStudent(payload);
      if (isSuccess) {
        useResetAuth();
        // setValue('fullName', student?.fullName ?? '');
        // setValue('citizenID', student?.citizenID ?? '');
        // setValue('address', student?.address ?? '');
        // setValue('hometown', student?.hometown ?? '');
        // setValue('presidentPlace', student?.presidentPlace ?? '');
        // setValue('dob', student?.dob ?? '');
        // setValue('unionJoinDate', student?.unionJoinDate ?? '');
        // setValue('email', student?.email ?? '');
        // setValue('phone', student?.phone ?? '');
        // setValue('parentPhone', student?.parentPhone ?? '');
        // setValue('publicStudentID', student?.publicStudentID ?? '');
      }
    } catch (error) {
      console.error('Lỗi khi cập nhật:', error);
    }
  };
  console.log(errors);
  return (
    <form onSubmit={handleSubmit(handleSubmitUpdateStudent)}>
      <Row>
        <Col
          md={6}
          className={cx('px-5 pt-5')}
        >
          {/* ------------------------------Name-------------------------------  */}
          <div style={{ marginBottom: '3rem' }}>
            <Label
              style={{
                fontWeight: '600',
                fontSize: '1.8rem',
                textAlign: 'left',
                color: 'rgb(18 88 157)',
                width: '100%'
              }}
              className={cx('mb-2')}
            >
              Họ và Tên:
            </Label>

            <Controller
              name='fullName'
              control={control}
              render={({ field }) => (
                <FarmityInput
                  {...field}
                  name='fullName'
                  placeholder='Họ và Tên'
                  style={{ padding: '1.6rem 1.2rem' }}
                />
              )}
            />
          </div>
          {errors.fullName && (
            <span className='error-message'>{errors.fullName?.message}</span>
          )}
          
          {/* ------------------------------CCCD-------------------------------  */}
          <div style={{ marginBottom: '3rem' }}>
            <Label
              style={{
                fontWeight: '600',
                fontSize: '1.8rem',
                textAlign: 'left',
                color: 'rgb(18 88 157)',
                width: '100%'
              }}
              className={cx('mb-2')}
            >
              Căn cước công dân:
            </Label>
            <Controller
              name='citizenID'
              control={control}
              render={({ field }) => (
                <FarmityInput
                  {...field}
                  name='citizenID'
                  placeholder='CCCD'
                  style={{ padding: '1.6rem 1.2rem' }}
                  maxLength={12}
                />
              )}
            />
            {errors.citizenID && (
            <span className='error-message'>{errors.citizenID?.message}</span>
          )}
          </div>

          {/* ------------------------------Address-------------------------------  */}
          <div style={{ marginBottom: '3rem' }}>
            <Label
              style={{
                fontWeight: '600',
                fontSize: '1.8rem',
                textAlign: 'left',
                color: 'rgb(18 88 157)',
                width: '100%'
              }}
              className={cx('mb-2')}
            >
              Địa chỉ:
            </Label>
            <Controller
              name='address'
              control={control}
              render={({ field }) => (
                <FarmityInput
                  {...field}
                  name='address'
                  placeholder='Địa chỉ'
                  style={{ padding: '1.6rem 1.2rem' }}
                />
              )}
            />
            {errors.address && (
            <span className='error-message'>{errors.address?.message}</span>
          )}
          </div>

          {/* ------------------------------Address-------------------------------  */}
          <div style={{ marginBottom: '3rem' }}>
            <Label
              style={{
                fontWeight: '600',
                fontSize: '1.8rem',
                textAlign: 'left',
                color: 'rgb(18 88 157)',
                width: '100%'
              }}
              className={cx('mb-2')}
            >
              Địa chỉ thường trú:
            </Label>
            <Controller
              name='presidentPlace'
              control={control}
              render={({ field }) => (
                <FarmityInput
                  {...field}
                  name='presidentPlace'
                  placeholder='Địa chỉ thường trú'
                  style={{ padding: '1.6rem 1.2rem' }}
                />
              )}
            />
            {errors.presidentPlace && (
            <span className='error-message'>{errors.presidentPlace?.message}</span>
          )}
          </div>

          {/* ------------------------------union-------------------------------  */}
          <div style={{ marginBottom: '3rem' }}>
            <Label
              style={{
                fontWeight: '600',
                fontSize: '1.8rem',
                textAlign: 'left',
                color: 'rgb(18 88 157)',
                width: '100%'
              }}
              className={cx('mb-2')}
            >
              Ngày vào Đoàn:
            </Label>
            <Controller
              name='unionJoinDate'
              control={control}
              render={({ field }) => (
                <FarmityInput
                  {...field}
                  type='date'
                  name='unionJoinDate'
                  placeholder='Ngày vào Đoàn'
                  style={{ padding: '1.6rem 1.2rem' }}
                  max={new Date().toISOString().split('T')[0]}
                />
              )}
            />
            {errors.unionJoinDate && (
            <span className='error-message'>{errors.unionJoinDate?.message}</span>
          )}
          </div>
        </Col>

        <Col
          md={6}
          className={cx('px-5 pt-5')}
        >
          {/* ------------------------------Dob-------------------------------  */}
          <div style={{ marginBottom: '3rem' }}>
            <Label
              style={{
                fontWeight: '600',
                fontSize: '1.8rem',
                textAlign: 'left',
                color: 'rgb(18 88 157)',
                width: '100%'
              }}
              className={cx('mb-2')}
            >
              Ngày sinh:
            </Label>
            <Controller
              name='dob'
              control={control}
              render={({ field }) => (
                <FarmityInput
                  {...field}
                  type='date'
                  name='dob'
                  placeholder='Ngày sinh'
                  style={{ padding: '1.6rem 1.2rem' }}
                  max={new Date().toISOString().split('T')[0]}
                />
              )}
            />
            {errors.dob && (
            <span className='error-message'>{errors.dob?.message}</span>
          )}
          </div>

          {/* ------------------------------Phone number-------------------------------  */}
          <div style={{ marginBottom: '3rem' }}>
            <Label
              style={{
                fontWeight: '600',
                fontSize: '1.8rem',
                textAlign: 'left',
                color: 'rgb(18 88 157)',
                width: '100%'
              }}
              className={cx('mb-2')}
            >
              Số điện thoại:
            </Label>
            <Controller
              name='phone'
              control={control}
              render={({ field }) => (
                <FarmityInput
                  {...field}
                  name='phone'
                  placeholder='Số điện thoại'
                  style={{ padding: '1.6rem 1.2rem' }}
                  maxLength={10}
                />
              )}
            />
            {errors.phone && (
            <span className='error-message'>{errors.phone?.message}</span>
          )}
          </div>

          {/* ------------------------------Parent Phone number-------------------------------  */}
          <div style={{ marginBottom: '3rem' }}>
            <Label
              style={{
                fontWeight: '600',
                fontSize: '1.8rem',
                textAlign: 'left',
                color: 'rgb(18 88 157)',
                width: '100%'
              }}
              className={cx('mb-2')}
            >
              Số điện thoại phụ huynh:
            </Label>
            <Controller
              name='parentPhone'
              control={control}
              render={({ field }) => (
                <FarmityInput
                  {...field}
                  name='parentPhone'
                  placeholder='Số điện thoại phụ huynh'
                  style={{ padding: '1.6rem 1.2rem' }}
                  maxLength={10}
                />
              )}
            />
            {errors.parentPhone && (
            <span className='error-message'>{errors.parentPhone?.message}</span>
          )}
          </div>

          

          {/* ------------------------------Hometown-------------------------------  */}
          <div style={{ marginBottom: '3rem' }}>
            <Label
              style={{
                fontWeight: '600',
                fontSize: '1.8rem',
                textAlign: 'left',
                color: 'rgb(18 88 157)',
                width: '100%'
              }}
              className={cx('mb-2')}
            >
              Quê quán:
            </Label>
            <Controller
              name='hometown'
              control={control}
              render={({ field }) => (
                <FarmityInput
                  {...field}
                  name='hometown'
                  placeholder='Quê quán'
                  style={{ padding: '1.6rem 1.2rem' }}
                />
              )}
            />
            {errors.hometown && (
            <span className='error-message'>{errors.hometown?.message}</span>
          )}
          </div>

          {/* ------------------------------Mail-------------------------------  */}
          <div style={{ marginBottom: '3rem' }}>
            <Label
              style={{
                fontWeight: '600',
                fontSize: '1.8rem',
                textAlign: 'left',
                color: 'rgb(18 88 157)',
                width: '100%'
              }}
              className={cx('mb-2')}
            >
              Email:
            </Label>
            <Controller
              name='email'
              control={control}
              render={({ field }) => (
                <FarmityInput
                  {...field}
                  name='email'
                  placeholder='Email'
                  style={{ padding: '1.6rem 1.2rem' }}
                />
              )}
            />
          </div>
          {errors.email && (
            <span className='error-message'>{errors.email?.message}</span>
          )}
        </Col>

        <div
          className={cx(
            'd-flex justify-content-center mt-2 mb-5 pe-5 justify-content-lg-end'
          )}
        >
          <FarmityButton
            leftIcon={
              <IoIosSend
                className={cx('me-2')}
                size={20}
              />
            }
            type='submit'
            style={{ width: '15rem', height: '3.8rem' }}
            title='Cập nhật'
          />
        </div>
      </Row>
    </form>
  );
};

export default StudentProfileManagement;
