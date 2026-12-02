import { Typography } from 'antd';
import type { ReactNode } from 'react';

type PageLayoutProps = {
  title: string;
  /** Short line under the title, such as a count. */
  description?: ReactNode;
  /** Primary page actions, aligned with the title. */
  actions?: ReactNode;
  /** Controls under the title row, such as search or bulk actions. */
  toolbar?: ReactNode;
  children: ReactNode;
};

/** Standard page frame: title row, optional toolbar, then the content. */
export const PageLayout = ({
  title,
  description,
  actions,
  toolbar,
  children,
}: PageLayoutProps) => (
  <section className="flex flex-col gap-4 p-6">
    <header className="flex flex-wrap items-start justify-between gap-3">
      <div>
        <Typography.Title level={3} className="!mb-1">
          {title}
        </Typography.Title>
        {description ? (
          <Typography.Text type="secondary">{description}</Typography.Text>
        ) : null}
      </div>
      {actions ? <div className="flex flex-wrap gap-2">{actions}</div> : null}
    </header>
    {toolbar}
    {children}
  </section>
);
