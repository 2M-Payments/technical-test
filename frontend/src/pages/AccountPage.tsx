import { ProfileCard } from '~/components/account/ProfileCard';
import { PageLayout } from '~/components/layout/PageLayout';

export const AccountPage = () => (
  <PageLayout title="Minha conta">
    <div className="max-w-3xl">
      <ProfileCard />
    </div>
  </PageLayout>
);
