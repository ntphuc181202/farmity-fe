import React from 'react';
import { Tabs, TabsProps } from 'antd';
import { useLocation, useNavigate } from 'react-router-dom';

export type Tab = {
  key: string;
  label: React.ReactNode;
  children: React.ReactNode;
};

interface URLSyncTabsProps extends TabsProps {
  queryParam?: string;
  items: Tab[];
}

const FarmityTabs: React.FC<URLSyncTabsProps> = ({
  queryParam = 'tab',
  items,
  ...props
}) => {
  const location = useLocation();
  const navigate = useNavigate();

  const searchParams = new URLSearchParams(location.search);
  const activeTab = searchParams.get(queryParam) || items[0].key;

  const handleTabChange = (key: string) => {
    searchParams.set(queryParam, key);
    navigate(`${location.pathname}?${searchParams.toString()}`);
    props.onChange?.(key);
  };

  return (
    <Tabs
      {...props}
      activeKey={activeTab}
      onChange={handleTabChange}
      items={items}
    />
  );
};

export default FarmityTabs;
