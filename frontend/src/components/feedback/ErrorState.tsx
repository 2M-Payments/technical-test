import { Alert, Button } from 'antd';

type ErrorStateProps = {
  title?: string;
  message: string;
  onRetry?: () => void;
};

export const ErrorState = ({
  title = 'Não foi possível carregar os dados',
  message,
  onRetry,
}: ErrorStateProps) => (
  <Alert
    type="error"
    showIcon
    title={title}
    description={message}
    action={onRetry ? <Button onClick={onRetry}>Tentar novamente</Button> : undefined}
  />
);
