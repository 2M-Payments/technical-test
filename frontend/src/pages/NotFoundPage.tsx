import { Button, Result } from 'antd';
import { Link } from 'react-router-dom';

import { ROUTES } from '~/routes';

export const NotFoundPage = () => (
  <main className="flex min-h-dvh items-center justify-center">
    <Result
      status="404"
      title="Página não encontrada"
      subTitle="O endereço acessado não existe."
      extra={
        <Link to={ROUTES.products}>
          <Button type="primary">Ir para produtos</Button>
        </Link>
      }
    />
  </main>
);
