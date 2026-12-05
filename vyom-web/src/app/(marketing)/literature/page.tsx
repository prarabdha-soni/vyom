import type { Metadata } from 'next';
import { siteConfig } from '~/site.config';
import { literatureMeta, literaturePage as page } from '@/content/literature';
import { ArrowRightIcon, CheckIcon } from '@/components/icons';
import { DemoForm } from '@/components/contact/DemoForm';
import { EmailFallback } from '@/components/contact/EmailFallback';
import { FaqList } from '@/components/site';
import { ButtonLink, Eyebrow, PageHero, Section, SectionHeading } from '@/components/ui';

export const metadata: Metadata = {
  title: literatureMeta.title,
  description: literatureMeta.description,
  openGraph: {
    type: 'website',
    siteName: siteConfig.name,
    locale: 'en_IN',
    url: '/literature/',
    title: `${literatureMeta.title} — Vyom`,
    description: literatureMeta.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${literatureMeta.title} — Vyom`,
    description: literatureMeta.description,
  },
};

export default function LiteraturePage() {
  return (
    <>
      <PageHero eyebrow={page.hero.eyebrow} heading={page.hero.heading} lead={page.hero.lead}>
        <div className="flex flex-wrap gap-3 pt-2">
          <ButtonLink href={page.hero.primary.href} size="lg">
            {page.hero.primary.label}
            <ArrowRightIcon />
          </ButtonLink>
          <ButtonLink href={page.hero.secondary.href} size="lg" variant="secondary">
            {page.hero.secondary.label}
          </ButtonLink>
        </div>
        <p className="m-0 font-mono text-[12.5px] leading-[1.6] tracking-[0.04em] text-meta">
          {page.hero.note}
        </p>
      </PageHero>

      {/* The five deliverables */}
      <Section id="deliverables" alt className="scroll-mt-20">
        <div className="flex flex-col gap-12">
          <SectionHeading
            eyebrow={page.deliverables.eyebrow}
            heading={page.deliverables.heading}
            lead={page.deliverables.lead}
          />
          <ol className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-4 p-0">
            {page.deliverables.items.map((item, index) => (
              <li
                key={item.title}
                data-reveal
                className="flex flex-col gap-3 rounded-card border border-line bg-surface p-6 sm:p-7"
              >
                <span className="font-mono text-[12px] tracking-[0.1em] text-meta">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="m-0 text-[19px] leading-[1.3] font-semibold tracking-[-0.01em] text-primary">
                  {item.title}
                </h3>
                <p className="m-0 text-[15.5px] leading-[1.6] text-muted">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* Three steps */}
      <Section>
        <div className="flex flex-col gap-12">
          <SectionHeading eyebrow={page.steps.eyebrow} heading={page.steps.heading} />
          <ol className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-x-10 gap-y-8 p-0">
            {page.steps.items.map((step, index) => (
              <li key={step.title} data-reveal className="flex flex-col gap-3 border-t border-strong pt-5">
                <span className="text-[44px] leading-none font-semibold tracking-[-0.03em] text-primary">
                  {index + 1}
                </span>
                <h3 className="m-0 text-[21px] leading-[1.25] font-semibold tracking-[-0.01em] text-primary">
                  {step.title}
                </h3>
                <p className="m-0 text-[15.5px] leading-[1.6] text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* The pilot, and who it is for */}
      <Section alt>
        <div className="flex flex-wrap gap-x-16 gap-y-12">
          <div data-reveal className="flex min-w-0 flex-[1.3_1_420px] flex-col gap-6 rounded-panel border border-strong bg-surface p-7 sm:p-10">
            <Eyebrow>{page.pilot.eyebrow}</Eyebrow>
            <h2 className="m-0 text-[clamp(28px,3vw,40px)] leading-[1.1] font-semibold tracking-[-0.025em] text-balance text-primary">
              {page.pilot.heading}
            </h2>
            <ul className="m-0 flex list-none flex-col gap-3.5 p-0">
              {page.pilot.points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-[16px] leading-[1.6] text-secondary">
                  <span className="mt-1 flex shrink-0 text-green">
                    <CheckIcon />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal className="flex min-w-0 flex-[1_1_320px] flex-col gap-6">
            <Eyebrow>{page.builtFor.eyebrow}</Eyebrow>
            <ul className="m-0 flex list-none flex-col gap-4 p-0">
              {page.builtFor.items.map((item) => (
                <li key={item} className="border-t border-line pt-4 text-[17px] leading-[1.55] text-secondary">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section>
        <div className="flex flex-col gap-10">
          <SectionHeading eyebrow={page.faq.eyebrow} heading={page.faq.heading} />
          <FaqList items={page.faq.items} />
        </div>
      </Section>

      {/* Start: the shared form, preselected to literature screening */}
      <Section id="start" alt flush className="scroll-mt-20">
        <div className="flex flex-col gap-10">
          <SectionHeading heading={page.start.heading} />
          <div className="flex max-w-[860px] min-w-0 flex-col gap-4">
            <DemoForm defaultInterest="literature" />
            <EmailFallback />
          </div>
        </div>
      </Section>
    </>
  );
}
