import { Button, Card, Form, Input, Select } from "antd";

import {
  PROFILE_FORM_RULES,
  PROFILE_NAME_MAX_LENGTH,
  type ProfileFormValues,
} from "~/components/account/profileForm";
import { ErrorState } from "~/components/feedback/ErrorState";
import { Loading } from "~/components/feedback/Loading";
import { useProfileForm } from "~/hooks/account/useProfileForm";

/** Name, read-only email and localities of the signed-in user. */
export const ProfileCard = () => {
  const {
    form,
    email,
    initialValues,
    localityOptions,
    hasLocalities,
    hasChanges,
    isLoading,
    isSubmitting,
    error,
    retry,
    handleFinish,
    handleReset,
  } = useProfileForm();

  const renderContent = () => {
    if (error) return <ErrorState message={error} onRetry={retry} />;
    if (isLoading) {
      return (
        <div className="flex justify-center py-12">
          <Loading />
        </div>
      );
    }

    return (
      <Form<ProfileFormValues>
        name="profile"
        form={form}
        layout="vertical"
        initialValues={initialValues}
        onFinish={handleFinish}
      >
        <Form.Item label="Nome" name="name" rules={PROFILE_FORM_RULES.name}>
          <Input maxLength={PROFILE_NAME_MAX_LENGTH} autoComplete="name" />
        </Form.Item>
        <Form.Item
          label="E-mail"
          htmlFor="profile-email"
          extra="O e-mail não pode ser alterado por aqui."
        >
          <Input id="profile-email" value={email} disabled />
        </Form.Item>
        <Form.Item label="Localidades" name="localityIds">
          <Select<number[]>
            mode="multiple"
            placeholder="Selecione as localidades"
            options={localityOptions}
            optionFilterProp="label"
            disabled={!hasLocalities}
            allowClear
          />
        </Form.Item>
        <div className="flex justify-end gap-2">
          <Button onClick={handleReset} disabled={!hasChanges || isSubmitting}>
            Descartar
          </Button>
          <Button
            type="primary"
            htmlType="submit"
            loading={isSubmitting}
            disabled={!hasChanges}
          >
            Salvar dados
          </Button>
        </div>
      </Form>
    );
  };

  return <Card>{renderContent()}</Card>;
};
