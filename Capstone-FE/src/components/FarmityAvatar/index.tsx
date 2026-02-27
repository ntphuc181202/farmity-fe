import classNames from 'classnames/bind';
import { IoIosCamera } from 'react-icons/io';
import {
  DropdownItem,
  DropdownMenu,
  DropdownToggle,
  UncontrolledDropdown
} from 'reactstrap';
import { useEffect, useRef, useState } from 'react';
import { BsCamera } from 'react-icons/bs';
import { useGetInfo } from '@/hooks/info/useGetInfo';
import { useUploadAvatar, useDeleteAvatar } from '@/hooks/profile';

import styles from './FarmityAvatar.module.scss';
import AvatarDefault from '@/assets/images/admin/avatar-default.jpg';
import { toast } from 'react-toastify';
import { UpdateImageType } from '@/common/type';
import { RiDeleteBin6Line } from 'react-icons/ri';
import { useAuth } from '@/hooks/auth/useAuth';
import { ImageUrl } from '@/utils/imageWithoutFallback';

const cx = classNames.bind(styles);

interface AvatarProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  isUploadAvatar: boolean;
  onHandleChangeImage?: (file: any, fileObject: UpdateImageType) => void;
}

const FarmityAvatar: React.FC<AvatarProps> = ({
  isUploadAvatar,
  onHandleChangeImage,
  ...props
}) => {
  const inputRef = useRef(null);
  const [image, setImage] = useState(AvatarDefault);
  const [loadImageSuccess, setLoadImageSuccess] = useState<boolean>(true);
  const { allInfo } = useGetInfo();
  const uploadAvatar = useUploadAvatar();
  const deleteAvatar = useDeleteAvatar();
  const { useResetAuth } = useAuth();

  useEffect(() => {
    const user = allInfo();
    if (user?.image && user.image !== AvatarDefault) {
      setImage(user.image);
    }
  }, [allInfo]);

  const handleImageChange = async (e: any) => {
    const file = e.target.files[0];

    if (!file.type.startsWith('image/')) {
      toast.error('Tệp tin không phải là hình ảnh!');
      return;
    }

    file.preview = URL.createObjectURL(file);
    setImage(file.preview);

    const user = allInfo();
    const payload = {
      ...e,
      accountID: user.accountId,
      file: file
    };
    const isSuccess = await uploadAvatar(payload);
    if (isSuccess) {
      useResetAuth();
      setImage(file.preview);
      console.log('Upload thành công');
    }

    console.log('Ảnh đã chọn xong:', file);
  };

  // useEffect(() => {
  //   if (image && image !== AvatarDefault) {
  //     console.log('Ảnh mới đã được chọn:', image);
  //   }
  // }, [image]);

  useEffect(() => {
    if (!loadImageSuccess && image !== AvatarDefault) {
      setImage(AvatarDefault);
      console.log(image);
    }
  }, [loadImageSuccess]);

  const handleImageDelete = async (e: any) => {
    const user = allInfo();
    if (!user) {
      console.error('Không tìm thấy thông tin tài khoản!');
      return;
    }

    const payload = {
      accountID: user.accountId ?? ''
    };
    const isSuccess = await deleteAvatar(payload);

    if (isSuccess) {
      useResetAuth();
      setImage('');
      setTimeout(() => {
        setImage(AvatarDefault);
      }, 100);
    }
    if (onHandleChangeImage) {
      onHandleChangeImage(AvatarDefault, {
        additionalFile: [],
        fileDeleteUrls: [AvatarDefault]
      });
    }
  };

  return (
    <div className={cx('avatar-user-wrapper')}>
      <img
        className={cx('avatar-user', `${props.className}`)}
        src={ImageUrl({
          src: image,
          alt: props.alt ? props.alt : 'avatar-user',
          fallbackSrc: AvatarDefault
        })}
        onLoad={() => setLoadImageSuccess(true)}
        onError={() => setLoadImageSuccess(false)}
        alt={props.alt ? props.alt : 'avatar-user'}
        {...props}
      />

      <UncontrolledDropdown>
        <DropdownToggle className={cx('icon-upload-avatar-wrapper')}>
          <IoIosCamera className={cx('icon-upload')} />
        </DropdownToggle>

        <DropdownMenu className={cx('dropdown-menu')}>
          <DropdownItem
            className={cx('dropdown-item')}
            onClick={() => {
              if (inputRef.current) {
                (inputRef.current as any).click();
              }
            }}
          >
            <div className={cx('dropdown-item-btn')}>
              <BsCamera className={cx('dropdown-item-btn')} /> <p>Chọn ảnh đại diện</p>
            </div>
            <input
              type='file'
              ref={inputRef}
              className='d-none'
              accept='image/*'
              onChange={handleImageChange}
            />
          </DropdownItem>
          <DropdownItem
            className={cx('dropdown-item')}
            color='primary'
            onClick={handleImageDelete}
          >
            <div className={cx('dropdown-item-btn')}>
              <RiDeleteBin6Line className={cx('dropdown-item-btn')} />
              <p>Xóa ảnh đại diện</p>
            </div>
          </DropdownItem>
        </DropdownMenu>
      </UncontrolledDropdown>
    </div>
  );
};

export default FarmityAvatar;
