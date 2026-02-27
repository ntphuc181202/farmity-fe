import classNames from 'classnames/bind';
import { useEffect, useState } from 'react';
import {
  FaPhoneAlt,
  FaTwitter,
  FaFacebookF,
  FaYoutube,
  FaLinkedinIn,
  FaEnvelope
} from 'react-icons/fa';
import { FaLocationDot } from 'react-icons/fa6';
import { Link } from 'react-router-dom';

import GalleryImage1 from '@/assets/images/Layout/Footer/gallery-1.webp';
import GalleryImage2 from '@/assets/images/Layout/Footer/gallery-2.webp';
import GalleryImage3 from '@/assets/images/Layout/Footer/gallery-3.webp';
import GalleryImage4 from '@/assets/images/Layout/Footer/gallery-4.webp';
import GalleryImage5 from '@/assets/images/Layout/Footer/gallery-5.webp';
import GalleryImage6 from '@/assets/images/Layout/Footer/gallery-6.webp';
import styles from './Footer.module.scss';
import FarmityButton from '@/components/FarmityButton';

const cx = classNames.bind(styles);

const FooterSystem = () => {
  // useState -------------------------------------------------------------------------------------------------

  // useEffect -------------------------------------------------------------------------------------------------

  return (
    <>
      {/* Footer Start */}
      <div
        className={cx(
          'container-fluid animate__animated animate__fadeIn',
          'footer-container'
        )}
      >
        <div className='container'>
          <div className={cx('copyright')}>
            <div>
              &copy;{' '}
              <Link
                className='border-bottom'
                to='/'
              >
                FARMITY
              </Link>
              , Bản quyền thuộc về. Thiết kế bởi{' '}
              <Link
                className='border-bottom'
                to='/'
              >
                FARMITY.
              </Link>
            </div>
          </div>
        </div>
      </div>
      {/* Footer End  */}
    </>
  );
};

export default FooterSystem;
