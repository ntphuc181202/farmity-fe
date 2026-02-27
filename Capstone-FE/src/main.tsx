import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import App from './App.tsx';
import ReduxProvider from './components/ReduxProvider/index.tsx';
import { ToastProvider } from './components/Toast/index.tsx';

import GlobalStyles from '@/components/GlobalStyles/index.tsx';
import { ConfigProvider } from 'antd';
import ConfigProviderAntd from './components/ConfigProviderAntd/index.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ReduxProvider>
      <ToastProvider>
        <GlobalStyles>
          <ConfigProviderAntd>
            <App />
          </ConfigProviderAntd>
        </GlobalStyles>
      </ToastProvider>
    </ReduxProvider>
  </StrictMode>
);
