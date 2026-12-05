import type { Metadata } from 'next';
import { alerts, alertsMeta, alertsPage } from '@/content/alerts';
import { AlertTable } from '@/components/alerts/AlertTable';
import { Chip, Container, PageHero } from '@/components/ui';

export const metadata: Metadata = {
  title: alertsMeta.title,
  description: alertsMeta.description,
};

export default function AlertsPage() {
  return (
    <>
      <PageHero eyebrow={alertsPage.eyebrow} heading={alertsPage.heading} lead={alertsPage.lead} />

      <section className="border-b border-hairline bg-alt">
        <Container className="flex flex-col gap-6 py-12 sm:py-16">
          <div className="flex flex-wrap items-center gap-3">
            <Chip tone="default" size="sm" className="text-primary">
              {alertsPage.chip}
            </Chip>
            <p className="m-0 text-[14px] leading-[1.5] text-muted">{alertsPage.note}</p>
          </div>
          <AlertTable alerts={alerts} />
        </Container>
      </section>
    </>
  );
}
