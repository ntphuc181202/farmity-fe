import React, { useEffect, useState } from 'react';
import { Table } from 'antd';
import { useNavigate, useLocation } from 'react-router-dom';

type TableProps<T> = {
  // currentPage: number;
  pageSize: number;
  pageNumber: number;
  totalSize: number;
  columns: any[];
  dataSource: T[];
  onChangePage?: (page: number, pageSize: number) => void;
};

const FarmityTable = <T extends object>({
  // currentPage = 1,
  pageSize = 10,
  pageNumber = 1,
  totalSize = 0,
  columns,
  dataSource,
  onChangePage
}: TableProps<T>) => {
  const navigate = useNavigate();
  const location = useLocation();

  const queryParams = new URLSearchParams(location.search);
  const initialPage = parseInt(queryParams.get('page') || pageNumber.toString(), 10);
  const initialPageSize = parseInt(
    queryParams.get('pageSize') || pageSize.toString(),
    10
  );

  const [pagination, setPagination] = useState({
    currentPage: initialPage,
    pageNumber: initialPage,
    pageSize: initialPageSize,
    total: totalSize
  });

  useEffect(() => {
    setPagination(prev => ({
      ...prev,
      currentPage: initialPage,
      pageNumber: initialPage,
      pageSize: initialPageSize,
      total: totalSize
    }));
  }, [pageSize, pageNumber, totalSize]);

  const handleTableChange = (page: number, pageSize: number) => {
    const params = new URLSearchParams(location.search);

    params.set('page', page.toString());
    params.set('pageSize', pageSize.toString());

    navigate(`?${params.toString()}`);
    setPagination({ currentPage: page, pageNumber, pageSize, total: totalSize });
    onChangePage?.(page, pageSize);
  };

  return (
    <Table
      columns={columns}
      dataSource={dataSource}
      pagination={{
        current: pagination.currentPage,
        pageSize: pagination.pageSize,
        total: pagination.total,
        showSizeChanger: true,
        onChange: handleTableChange
      }}
      rowKey={(record: any) => record.key || JSON.stringify(record)}
    />
  );
};

export default FarmityTable;
