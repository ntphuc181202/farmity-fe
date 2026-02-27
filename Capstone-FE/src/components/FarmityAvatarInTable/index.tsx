import { Avatar } from 'antd';
import React, { useState } from 'react';
import defaultAvatar from '@/assets/images/admin/avatar-default.jpg';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  fallbackSrc?: string;
}

const FarmityAvatarInTable: React.FC<ImageWithFallbackProps> = ({
  src,
  alt,
  fallbackSrc = defaultAvatar
}) => {
  const [imgSrc, setImgSrc] = useState(src);

  const handleError = () => {
    setImgSrc(fallbackSrc);
    return false;
  };

  return (
    <Avatar
      src={imgSrc}
      alt={alt}
      onError={handleError}
      size='large'
    />
  );
};

export default FarmityAvatarInTable;
