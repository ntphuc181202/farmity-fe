import { Avatar } from 'antd';
import React, { useEffect, useState } from 'react';
import defaultAvatar from '@/assets/images/admin/avatar-default.jpg';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  fallbackSrc?: string;
}

export const ImageUrl = ({
  src,
  fallbackSrc = defaultAvatar
}: ImageWithFallbackProps) => {
  const [imgUrl, setImgUrl] = useState(src);

  useEffect(() => {
    const img = new Image();
    img.src = src;
    img.onload = () => setImgUrl(src);
    img.onerror = () => setImgUrl(fallbackSrc);
  }, [src, fallbackSrc]);

  return imgUrl;
};
