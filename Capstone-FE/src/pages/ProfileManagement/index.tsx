import classNames from 'classnames/bind';
import { lazy, Suspense, useEffect, useState } from 'react';

import styles from './ProfileManagement.module.scss';
import FarmityAvatar from '@/components/FarmityAvatar';
import FarmityNav from '@/components/FarmityNav';
import { TabContent, TabPane } from 'reactstrap';
import FarmityLoader from '@/components/FarmityLoader';
import { useGetInfo } from '@/hooks/info/useGetInfo';
import { UpdateImageType } from '@/common/type';

const ProfileInformationPage = lazy(() => import('./ProfileInformationPage'));
const SecurityPage = lazy(() => import('./SecurityPage'));

const cx = classNames.bind(styles);

const ProfileManagement = () => {
  const { allInfo } = useGetInfo();
  const user = allInfo();
  // Variables --------------------------------------------------------------------------------
  const tabData = [
    {
      tabId: 1,
      tabName: 'Thông tin'
    },
    {
      tabId: 2,
      tabName: 'Bảo mật'
    }
  ];

  // UseState --------------------------------------------------------------------------------
  // Change tab
  const [loadedTabs, setLoadedTabs] = useState<number[]>([1]);
  const [activeTabId, setActiveTabId] = useState(1);

  // useEffect -------------------------------------------------------------------------------------------------
  // Tab Grade
  useEffect(() => {
    handleTabChange(activeTabId);
  }, [activeTabId]);

  // Event -------------------------------------------------------------------------------------------------
  // Change Tab Grade
  const handleTabChange = (tabId: number) => {
    setActiveTabId(tabId);
    if (!loadedTabs.includes(tabId)) {
      setLoadedTabs([...loadedTabs, tabId]);
    }
  };

  const handleChangeImage = (filePreview: string, fileObject: UpdateImageType) => {
    console.log('Ảnh mới:', filePreview);
  };

  return (
    <div className={cx('card')}>
      {/* Background avatar  */}
      <div className={cx('background-avt')}>
        <div className={cx('avatar-profile-wrapper')}>
          {/* Avatar  */}
          <FarmityAvatar
            isUploadAvatar={true}
            onHandleChangeImage={handleChangeImage}
          />

          {/* Name and role  */}
          <div className={cx('user-name-wrapper')}>
            <h2 className={cx('user-name', 'title')}>{user.fullName}</h2>
            <div className={cx('role')}>
              {user.roles.map(role => {
                return (
                  <>
                    <span className={cx('user-role')}>{role}</span>
                  </>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Tab  */}
      <div className={cx('tab-wrapper')}>
        <FarmityNav
          tabData={tabData}
          handleChangeTab={tabID => setActiveTabId(tabID)}
        >
          <TabContent activeTab={activeTabId}>
            <TabPane tabId={1}>
              {loadedTabs.includes(1) && (
                <Suspense fallback={<FarmityLoader />}>
                  <ProfileInformationPage />
                </Suspense>
              )}
            </TabPane>

            <TabPane tabId={2}>
              {loadedTabs.includes(2) && (
                <Suspense fallback={<FarmityLoader />}>
                  <SecurityPage />
                </Suspense>
              )}
            </TabPane>
          </TabContent>
        </FarmityNav>
      </div>
    </div>
  );
};

export default ProfileManagement;
