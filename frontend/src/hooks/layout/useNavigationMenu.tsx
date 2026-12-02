import { EnvironmentOutlined, ShoppingOutlined } from '@ant-design/icons';
import type { MenuProps } from 'antd';
import { Link, useLocation } from 'react-router-dom';

import { ROUTES } from '~/routes';

const NAV_ITEMS = [
  { path: ROUTES.products, label: 'Produtos', icon: <ShoppingOutlined /> },
  { path: ROUTES.localities, label: 'Localidades', icon: <EnvironmentOutlined /> },
];

/** Side menu entries plus the one matching the current URL. */
export const useNavigationMenu = () => {
  const { pathname } = useLocation();

  const items: MenuProps['items'] = NAV_ITEMS.map(({ path, label, icon }) => ({
    key: path,
    icon,
    label: <Link to={path}>{label}</Link>,
  }));

  const selectedKeys = NAV_ITEMS.filter(({ path }) => pathname.startsWith(path)).map(
    ({ path }) => path,
  );

  return { items, selectedKeys };
};
