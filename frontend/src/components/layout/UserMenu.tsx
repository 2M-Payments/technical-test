import { LogoutOutlined, UserOutlined } from '@ant-design/icons';
import { Avatar, Button, Typography } from 'antd';

import { useAuth } from '~/hooks/auth/useAuth';
import { useSignOut } from '~/hooks/auth/useSignOut';

/** Signed-in user and the sign-out button, at the bottom of the side menu. */
export const UserMenu = () => {
  const { user } = useAuth();
  const { isSigningOut, handleSignOut } = useSignOut();

  return (
    <div className="flex flex-col gap-3 border-t border-gray-100 p-4">
      <div className="flex items-center gap-3">
        <Avatar icon={<UserOutlined />} />
        <div className="min-w-0">
          <Typography.Text strong ellipsis className="block">
            {user?.name}
          </Typography.Text>
          <Typography.Text type="secondary" ellipsis className="block text-xs">
            {user?.email}
          </Typography.Text>
        </div>
      </div>
      <Button icon={<LogoutOutlined />} loading={isSigningOut} onClick={handleSignOut}>
        Sair
      </Button>
    </div>
  );
};
