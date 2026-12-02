import { StyleProvider } from '@ant-design/cssinjs';
import { App as AntApp, ConfigProvider } from 'antd';
import ptBR from 'antd/locale/pt_BR';
import { BrowserRouter } from 'react-router-dom';

import { AppRoutes } from '~/AppRoutes';
import { AuthProvider } from '~/contexts/AuthContext';
import { appTheme } from '~/theme';

const App = () => (
  <StyleProvider layer>
    <ConfigProvider locale={ptBR} theme={appTheme}>
      <AntApp>
        <BrowserRouter>
          <AuthProvider>
            <AppRoutes />
          </AuthProvider>
        </BrowserRouter>
      </AntApp>
    </ConfigProvider>
  </StyleProvider>
);

export default App;
