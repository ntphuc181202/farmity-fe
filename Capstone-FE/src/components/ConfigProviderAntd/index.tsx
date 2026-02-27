import {
  FileTextOutlined,
  FrownOutlined,
  SearchOutlined,
  SmileOutlined
} from '@ant-design/icons';
import { ConfigProvider } from 'antd';
import { ReactNode } from 'react';

interface ConfigProviderAntdProps {
  children: ReactNode;
}

const customizeRenderEmpty = () => (
  <div
    style={{
      textAlign: 'center',
      padding: '16px 0',
      borderRadius: '8px'
    }}
  >
    <FileTextOutlined
      style={{
        fontSize: '40px',
        color: '#1890ff',
        marginBottom: '10px'
      }}
    />
    <p
      style={{
        fontSize: '16px',
        color: '#666',
        fontWeight: '500',
        margin: '0'
      }}
    >
      Không có dữ liệu
    </p>
  </div>
);

const ConfigProviderAntd: React.FC<ConfigProviderAntdProps> = ({ children }) => {
  return <ConfigProvider renderEmpty={customizeRenderEmpty}>{children}</ConfigProvider>;
};

export default ConfigProviderAntd;
