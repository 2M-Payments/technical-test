import { Alert, Button, Form, Input } from 'antd';

import { MIN_PASSWORD_LENGTH, useSignUpForm } from '~/hooks/auth/useSignUpForm';
import type { SignUpInput } from '~/types/auth';

export const SignUpForm = () => {
  const { error, isSubmitting, handleFinish } = useSignUpForm();

  return (
    <Form<SignUpInput> name="sign-up" layout="vertical" requiredMark={false} onFinish={handleFinish}>
      {error ? <Alert className="mb-4" type="error" showIcon title={error} /> : null}
      <Form.Item
        label="Nome"
        name="name"
        rules={[{ required: true, whitespace: true, message: 'Informe o nome.' }]}
      >
        <Input autoComplete="name" autoFocus />
      </Form.Item>
      <Form.Item
        label="E-mail"
        name="email"
        rules={[
          { required: true, message: 'Informe o e-mail.' },
          { type: 'email', message: 'Informe um e-mail válido.' },
        ]}
      >
        <Input type="email" autoComplete="email" />
      </Form.Item>
      <Form.Item
        label="Senha"
        name="password"
        rules={[
          { required: true, message: 'Informe a senha.' },
          { min: MIN_PASSWORD_LENGTH, message: `Use pelo menos ${MIN_PASSWORD_LENGTH} caracteres.` },
        ]}
      >
        <Input.Password autoComplete="new-password" />
      </Form.Item>
      <br />
      <Button type="primary" htmlType="submit" block loading={isSubmitting}>
        Continuar
      </Button>
    </Form>
  );
};
