import { LoadingOutlined } from '@ant-design/icons';
import { Spin, type SpinProps } from 'antd';

/** The app's one loading spinner, as props for components that take a `loading` config. */
export const LOADING_SPIN_PROPS: SpinProps = {
  indicator: <LoadingOutlined />,
  size: 'large',
};

/** The app's one loading spinner. */
export const Loading = () => <Spin indicator={<LoadingOutlined />} size="large" />;
