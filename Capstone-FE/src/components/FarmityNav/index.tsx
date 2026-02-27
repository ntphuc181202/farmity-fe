import classNames from 'classnames/bind';
import { Nav, NavItem, NavLink } from 'reactstrap';
import { ReactElement, useState } from 'react';

import styles from './FarmityNav.module.scss';

const cx = classNames.bind(styles);

type TabData = {
  tabId: number;
  tabName: string;
};

type FarmityNavProps = {
  tabData: TabData[];
  handleChangeTab: (tabId: number) => void;
  isCapitalizeTitle?: boolean;
  children?: ReactElement;
};

const FarmityNav = ({
  tabData,
  handleChangeTab,
  isCapitalizeTitle = true,
  children
}: FarmityNavProps) => {
  const [activeTab, setActiveTab] = useState<number>(1);

  return (
    <>
      <Nav tabs>
        {tabData.map(data => (
          <NavItem key={data.tabId}>
            <NavLink
              className={cx('fw-medium', {
                active: activeTab === data.tabId,
                NavTitle: isCapitalizeTitle
              })}
              onClick={() => {
                setActiveTab(data.tabId);
                handleChangeTab(data.tabId);
              }}
            >
              {data.tabName}
            </NavLink>
          </NavItem>
        ))}
      </Nav>
      {children}
    </>
  );
};

export default FarmityNav;
