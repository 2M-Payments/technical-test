import { render } from '@testing-library/react';
import { App as AntApp, ConfigProvider } from 'antd';
import ptBR from 'antd/locale/pt_BR';
import type { ReactNode } from 'react';
import { MemoryRouter } from 'react-router-dom';

/** Wraps the providers every Ant Design component and hook expects. */
export const Providers = ({ children }: { children: ReactNode }) => (
  <ConfigProvider locale={ptBR}>
    <AntApp>
      <MemoryRouter>{children}</MemoryRouter>
    </AntApp>
  </ConfigProvider>
);

export const renderWithProviders = (ui: ReactNode) => render(ui, { wrapper: Providers });
