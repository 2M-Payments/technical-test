import { Layout, Menu } from 'antd';
import { Link, Outlet } from 'react-router-dom';

import { AppLogo } from '~/components/layout/AppLogo';
import { UserMenu } from '~/components/layout/UserMenu';
import { useNavigationMenu } from '~/hooks/layout/useNavigationMenu';
import { ROUTES } from '~/routes';

/** Shell for signed-in pages: side navigation plus the routed page. */
export const AppLayout = () => {
  const { items, selectedKeys } = useNavigationMenu();

  return (
    <Layout className="min-h-dvh">
      <Layout.Sider
        theme="light"
        width={240}
        breakpoint="lg"
        collapsedWidth={0}
        className="sticky top-0 h-dvh"
      >
        <div className="flex h-full flex-col border-r border-gray-100">
          <Link
            to={ROUTES.products}
            aria-label="Ir para produtos"
            className="flex justify-start px-6 py-4"
          >
            <AppLogo size={64} />
          </Link>
          <Menu
            mode="inline"
            items={items}
            selectedKeys={selectedKeys}
            className="flex-1 !border-e-0"
          />
          <UserMenu />
        </div>
      </Layout.Sider>
      <Layout.Content className="bg-white">
        <Outlet />
      </Layout.Content>
    </Layout>
  );
};
