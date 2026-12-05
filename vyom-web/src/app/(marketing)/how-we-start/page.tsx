import type { Metadata } from 'next';
import { howWeStartPage } from '@/content/howWeStart';
import { ArrowRightIcon } from '@/components/icons';
import { FaqList } from '@/components/site';
import { ButtonLink, PageHero, Section, SectionHeading } from '@/components/ui';
import { cn } from '@/lib/cn';

export const metadata: Metadata = {
  title: 'How we start',
  description:
    `A free literature screening pilot alongside your current process, then paid screening per molecule per month, then more modules as design-partner programmes open.`,
};

export default function HowWeStartPage() {
  return (
    <>
      <PageHero
        eyebrow={howWeStartPage.eyebrow}
        heading={howWeStartPage.heading}
        lead={howWeStartPage.lead}
      >
        <div className="flex flex-wrap gap-3 pt-2">
          <ButtonLink href={howWeStartPage.cta.href} size="lg">
            {howWeStartPage.cta.label}
            <ArrowRightIcon />
          </ButtonLink>
        </div>
      </PageHero>

      {/* The three stages, in depth */}
      <Section alt>
        <div className="flex flex-col gap-12">
          <SectionHeading heading={howWeStartPage.stagesHeading} />

          <ol className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-4 p-0">
            {howWeStartPage.stages.map((stage) => (
              <li
                key={stage.number}
                data-reveal
                className={cn(
                  'flex flex-col gap-4 rounded-panel border bg-surface p-7 sm:p-8',
                  stage.tone === 'accent' ? 'border-strong' : 'border-line',
                )}
              >
                <span className="text-[44px] leading-none font-semibold tracking-[-0.03em] text-primary">
                  {stage.number}
                </span>
                <h3 className="m-0 text-[24px] leading-[1.2] font-semibold tracking-[-0.015em] text-balance text-primary">
                  {stage.title}
                </h3>
                <p className="m-0 text-[16px] leading-[1.6] text-muted">{stage.summary}</p>
              </li>
            ))}
          </ol>

          <p data-reveal className="m-0 max-w-[720px] text-[16px] leading-[1.65] text-secondary">
            {howWeStartPage.lookBack}
          </p>
        </div>
      </Section>

      {/* FAQ */}
      <Section>
        <div className="flex flex-col gap-10">
          <SectionHeading
            eyebrow={howWeStartPage.faq.eyebrow}
            heading={howWeStartPage.faq.heading}
          />
          <FaqList items={howWeStartPage.faq.items} />
        </div>
      </Section>
    </>
  );
}
