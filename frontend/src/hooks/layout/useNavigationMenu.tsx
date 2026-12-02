import type { MenuProps } from 'antd';
import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';

/** Sections of the app; each feature adds its own entry. */
const NAV_ITEMS: { path: string; label: string; icon: ReactNode }[] = [];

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
