import classNames from 'classnames/bind';
import { MdLogout } from 'react-icons/md';
import { Link, useNavigate } from 'react-router-dom';
import { RiMenuFold2Fill, RiMenuFoldFill } from 'react-icons/ri';

import LogoFarmity from '@/assets/images/Layout/Navbar/logo-login.png';
import AvatarDefault from '@/assets/images/admin/avatar-default.jpg';
import NoAvatarImage from '@/assets/images/admin/avatar-default.jpg';
import styles from './Sidebar.module.scss';
import FarmityImage from '@/components/FarmityImage';
import { useAuth } from '@/hooks/auth/useAuth';
import React, { useEffect, useState } from 'react';
import { SiderItem } from '@/constants/SiderController/type';
import getListSlider from '@/constants/SiderController';
import { configRoutes } from '@/constants/routes';
import { useGetInfo } from '@/hooks/info/useGetInfo';

const cx = classNames.bind(styles);

type SidebarSystemProps = {
  isToggleNavbar: boolean;
  setIsToggleNavbar: any;
};

const SidebarSystem = ({ isToggleNavbar, setIsToggleNavbar }: SidebarSystemProps) => {
  const { useLogout } = useAuth();
  const { allInfo } = useGetInfo();
  const pathName = window.location.pathname;
  const navigate = useNavigate();

  /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  // ❌❌ Responsive Only ❌❌//
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

  return (
    <>
      <nav className={cx('navbar', `${isToggleNavbar ? 'toggle' : ''}`)}>
        <div>
          {/* Logo Start */}
          <div className={cx('navbar-logo')}>
            <div className={cx('navbar-item-inner-logo')}>
              <img
                className={cx('navbar-logo-img')}
                src={LogoFarmity}
                alt='logo-farmity-black'
              />
            </div>

            {isToggleNavbar ? (
              <div
                className={cx('icon-menu-wrapper')}
                onClick={() => {
                  setIsToggleNavbar(false);
                }}
              >
                <RiMenuFoldFill
                  size={26}
                  className={cx('icon-menu')}
                />
              </div>
            ) : (
              <div
                className={cx('icon-menu-wrapper')}
                onClick={() => {
                  setIsToggleNavbar(true);
                }}
              >
                <RiMenuFold2Fill
                  size={26}
                  className={cx('icon-menu')}
                />
              </div>
            )}
          </div>
          {/* Logo End */}

          {/* Item Start */}
          <ul className={cx('navbar-items')}>
            {getListSlider()?.map((sidebarItem: SiderItem, index: number) => (
              <li
                key={index}
                className={cx(
                  'navbar-item',
                  sidebarItem.link === pathName ? 'active' : ''
                )}
              >
                <Link
                  className={cx('navbar-item-inner')}
                  to={`${sidebarItem.link}`}
                >
                  <div className={cx('navbar-item-inner-icon-wrapper')}>
                    {React.isValidElement(sidebarItem?.icon) &&
                      React.cloneElement(sidebarItem.icon as React.ReactElement<any>, {
                        className: cx('navbar-item-inner-icon')
                      })}
                  </div>
                  <div className={cx('link-text-wrapper')}>
                    <span className={cx('link-text')}>{sidebarItem?.name}</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          {/* Item End */}
        </div>

        {/* Profile Start */}
        <div className={cx('profile-wrapper')}>
          <div className={cx('profile-item')}>
            {/* Profile */}
            <Link
              className={cx('profile-item-inner')}
              to={configRoutes.profile}
            >
              <div className={cx('profile-item-inner-icon-wrapper')}>
                <div className={cx('avatar-wrapper')}>
                  <FarmityImage
                    src={allInfo()?.image ?? AvatarDefault}
                    alt={'avatar'}
                    className={cx('user-avatar')}
                    fallback={NoAvatarImage}
                  />
                </div>
              </div>
              <div className={cx('link-text-wrapper')}>
                <span className={cx('link-text')}>Hồ sơ cá nhân</span>
              </div>
            </Link>
          </div>

          <div className={cx('profile-item', 'log-out-wrapper')}>
            {/* Log out */}
            <div
              className={cx('profile-item-inner')}
              onClick={useLogout}
            >
              <div className={cx('profile-item-inner-icon-wrapper')}>
                <MdLogout className={cx('profile-item-inner-icon')} />
              </div>
              <div className={cx('link-text-wrapper')}>
                <span className={cx('link-text')}>Đăng xuất</span>
              </div>
            </div>
          </div>
        </div>
        {/* Profile End */}
      </nav>
    </>
  );
};

export default SidebarSystem;
