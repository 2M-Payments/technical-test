import { Alert, Button, Form, Input } from 'antd';

import { useSignInForm } from '~/hooks/auth/useSignInForm';
import type { SignInInput } from '~/types/auth';

export const SignInForm = () => {
  const { error, isSubmitting, handleFinish } = useSignInForm();

  return (
    <Form<SignInInput> name="sign-in" layout="vertical" requiredMark={false} onFinish={handleFinish}>
      {error ? <Alert className="mb-4" type="error" showIcon title={error} /> : null}
      <Form.Item
        label="E-mail"
        name="email"
        rules={[
          { required: true, message: 'Informe o e-mail.' },
          { type: 'email', message: 'Informe um e-mail válido.' },
        ]}
      >
        <Input type="email" autoComplete="email" autoFocus />
      </Form.Item>
      <Form.Item
        label="Senha"
        name="password"
        rules={[{ required: true, message: 'Informe a senha.' }]}
      >
        <Input.Password autoComplete="current-password" />
      </Form.Item>
      <br />
      <Button type="primary" htmlType="submit" block loading={isSubmitting}>
        Continuar
      </Button>
    </Form>
  );
};
