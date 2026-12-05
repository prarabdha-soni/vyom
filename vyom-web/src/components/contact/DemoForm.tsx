'use client';

import { useId, useState, useSyncExternalStore } from 'react';
import { siteConfig } from '~/site.config';
import { contactPage } from '@/content/contact';
import {
  parseInterest,
  submitDemoRequest,
  type DemoRequest,
  type Interest,
  type Market,
  type ScreeningToday,
} from '@/lib/api';
import { ArrowRightIcon, CheckIcon } from '@/components/icons';
import { Button } from '@/components/ui';
import { cn } from '@/lib/cn';

const { form } = contactPage;

type TextField = 'name' | 'email' | 'company' | 'role' | 'molecules' | 'message';
type Errors = Partial<Record<'name' | 'email' | 'company' | 'molecules', string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const EMPTY: Record<TextField, string> = {
  name: '',
  email: '',
  company: '',
  role: '',
  molecules: '',
  message: '',
};

const subscribeToNothing = () => () => {};
const readInterestFromUrl = () => parseInterest(new URLSearchParams(window.location.search).get('interest'));

const labelClass = 'flex flex-wrap items-center gap-2 text-[14px] font-medium text-secondary';
const controlClass = 'rounded-button border bg-surface px-3.5 text-[15px] text-primary placeholder:text-meta';

function Optional() {
  return (
    <span className="font-mono text-[11px] tracking-[0.08em] text-meta">
      {form.optional.toUpperCase()}
    </span>
  );
}

/**
 * The one demo / pilot form, used on /book-demo, /contact and /literature.
 *
 * The interest is preselected from `?interest=literature|verify|dossier`
 * (anything else is ignored), else from `defaultInterest`. Submitting hands
 * the request to submitDemoRequest(); today that builds a mailto: link, so
 * nothing is sent anywhere and nothing is stored.
 */
export function DemoForm({ defaultInterest = 'literature' }: { readonly defaultInterest?: Interest }) {
  const id = useId();
  const [values, setValues] = useState(EMPTY);
  // ?interest= is read on the client only, so the pages stay static.
  const fromQuery = useSyncExternalStore(subscribeToNothing, readInterestFromUrl, () => null);
  const [chosen, setInterest] = useState<Interest | null>(null);
  const interest: Interest = chosen ?? fromQuery ?? defaultInterest;
  const [markets, setMarkets] = useState<readonly Market[]>([]);
  const [screening, setScreening] = useState<ScreeningToday | ''>('');
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [mailto, setMailto] = useState<string | null>(null);
  const [failure, setFailure] = useState<string | null>(null);

  const moleculesRequired = interest === 'literature';

  function validate(): Errors {
    const next: Errors = {};
    if (!values.name.trim()) next.name = form.errors.name;
    if (!values.email.trim()) next.email = form.errors.email;
    else if (!EMAIL.test(values.email.trim())) next.email = form.errors.emailFormat;
    if (!values.company.trim()) next.company = form.errors.company;
    if (moleculesRequired && !values.molecules.trim()) next.molecules = form.errors.molecules;
    return next;
  }

  function set(field: TextField, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function toggleMarket(market: Market, checked: boolean) {
    setMarkets((current) =>
      form.marketOptions.filter((m) => (m === market ? checked : current.includes(m))),
    );
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validate();
    setErrors(found);

    if (Object.keys(found).length > 0) {
      const first = (['name', 'email', 'company', 'molecules'] as const).find((key) => found[key]);
      if (first) document.getElementById(`${id}-${first}`)?.focus();
      return;
    }

    const request: DemoRequest = {
      name: values.name.trim(),
      email: values.email.trim(),
      company: values.company.trim(),
      interest,
      ...(values.role.trim() ? { role: values.role.trim() } : {}),
      ...(values.molecules.trim() ? { molecules: values.molecules.trim() } : {}),
      ...(markets.length ? { markets } : {}),
      ...(screening ? { screeningToday: screening } : {}),
      ...(values.message.trim() ? { message: values.message.trim() } : {}),
    };

    const result = await submitDemoRequest(request);

    if (!result.ok) {
      setFailure(result.error);
      return;
    }

    setSubmitted(true);
    if (result.via === 'mailto' && result.mailto) {
      setMailto(result.mailto);
      window.location.href = result.mailto;
    }
  }

  if (submitted) {
    return (
      <div className="flex flex-col gap-4 rounded-panel border border-accent-line bg-surface p-7">
        <span className="flex size-10 items-center justify-center rounded-button border border-accent-line bg-accent-tint text-accent">
          <CheckIcon />
        </span>
        <h3 className="m-0 text-[21px] font-semibold tracking-[-0.01em] text-primary">
          {form.successHeading}
        </h3>
        <p className="m-0 text-[15.5px] leading-[1.6] text-muted">{form.successBody}</p>
        <div className="flex flex-col gap-2 border-t border-line pt-4">
          <span className="font-mono text-[11px] tracking-[0.1em] text-meta">
            {form.fallbackLabel}
          </span>
          <a
            href={mailto ?? `mailto:${siteConfig.email}`}
            className="font-mono text-[13px] tracking-[0.04em] text-accent underline-offset-4 hover:underline"
          >
            {siteConfig.email}
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className="flex flex-col gap-5 rounded-panel border border-strong bg-panel p-5 sm:p-7"
    >
      <h3 className="m-0 text-[21px] font-semibold tracking-[-0.01em] text-primary">
        {form.heading}
      </h3>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-5">
        <Field
          id={`${id}-name`}
          label={form.fields.name.label}
          placeholder={form.fields.name.placeholder}
          value={values.name}
          onChange={(v) => set('name', v)}
          error={errors.name}
          required
          autoComplete="name"
        />
        <Field
          id={`${id}-email`}
          label={form.fields.email.label}
          placeholder={form.fields.email.placeholder}
          value={values.email}
          onChange={(v) => set('email', v)}
          error={errors.email}
          required
          type="email"
          autoComplete="email"
        />
        <Field
          id={`${id}-company`}
          label={form.fields.company.label}
          placeholder={form.fields.company.placeholder}
          value={values.company}
          onChange={(v) => set('company', v)}
          error={errors.company}
          required
          autoComplete="organization"
        />
        <Field
          id={`${id}-role`}
          label={form.fields.role.label}
          placeholder={form.fields.role.placeholder}
          value={values.role}
          onChange={(v) => set('role', v)}
          autoComplete="organization-title"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor={`${id}-interest`} className={labelClass}>
          {form.fields.interest.label}
        </label>
        <select
          id={`${id}-interest`}
          value={interest}
          onChange={(event) => {
            setInterest(event.target.value as Interest);
            setErrors((current) => ({ ...current, molecules: undefined }));
          }}
          className={cn(controlClass, 'min-h-[46px] min-w-0 border-button')}
        >
          {form.interestOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor={`${id}-molecules`} className={labelClass}>
          {form.fields.molecules.label}
          {moleculesRequired ? null : <Optional />}
        </label>
        <p id={`${id}-molecules-hint`} className="m-0 text-[13.5px] leading-[1.5] text-meta">
          {form.fields.molecules.hint}
        </p>
        <textarea
          id={`${id}-molecules`}
          rows={4}
          value={values.molecules}
          required={moleculesRequired}
          aria-invalid={errors.molecules ? true : undefined}
          aria-describedby={cn(`${id}-molecules-hint`, errors.molecules && `${id}-molecules-error`)}
          onChange={(event) => set('molecules', event.target.value)}
          className={cn(controlClass, 'resize-y py-3', errors.molecules ? 'border-amber' : 'border-button')}
        />
        {errors.molecules ? (
          <p id={`${id}-molecules-error`} className="m-0 text-[13.5px] text-amber">
            {errors.molecules}
          </p>
        ) : null}
      </div>

      <fieldset className="m-0 flex min-w-0 flex-col gap-2.5 border-0 p-0">
        <legend className={cn(labelClass, 'mb-2.5 p-0')}>
          {form.fields.markets.label}
          <Optional />
        </legend>
        <div className="flex flex-wrap gap-x-5 gap-y-2.5">
          {form.marketOptions.map((market) => (
            <label key={market} className="flex min-h-[28px] items-center gap-2 text-[15px] text-primary">
              <input
                type="checkbox"
                checked={markets.includes(market)}
                onChange={(event) => toggleMarket(market, event.target.checked)}
                className="size-4 accent-[var(--color-accent)]"
              />
              {market}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="flex flex-col gap-2">
        <label htmlFor={`${id}-screening`} className={labelClass}>
          {form.fields.screeningToday.label}
          <Optional />
        </label>
        <select
          id={`${id}-screening`}
          value={screening}
          onChange={(event) => setScreening(event.target.value as ScreeningToday | '')}
          className={cn(controlClass, 'min-h-[46px] min-w-0 border-button')}
        >
          <option value="">—</option>
          {form.screeningOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor={`${id}-message`} className={labelClass}>
          {form.fields.message.label}
          <Optional />
        </label>
        <textarea
          id={`${id}-message`}
          rows={4}
          value={values.message}
          placeholder={form.fields.message.placeholder}
          onChange={(event) => set('message', event.target.value)}
          className={cn(controlClass, 'resize-y border-button py-3')}
        />
      </div>

      {failure ? (
        <p role="alert" className="m-0 text-[14.5px] text-amber">
          {failure}
        </p>
      ) : null}

      <div className="flex flex-col gap-4 border-t border-line pt-5">
        <Button type="submit" size="lg" className="self-start">
          {form.submit}
          <ArrowRightIcon />
        </Button>
        <p className="m-0 max-w-[560px] text-[13.5px] leading-[1.6] text-meta">
          {form.privacyNote}
        </p>
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  placeholder,
  error,
  required = false,
  type = 'text',
  ...rest
}: {
  readonly id: string;
  readonly label: string;
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly placeholder?: string;
  readonly error?: string | undefined;
  readonly required?: boolean;
  readonly type?: string;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, 'id' | 'value' | 'onChange' | 'type'>) {
  return (
    <div className="flex flex-col justify-end gap-2">
      <label htmlFor={id} className={labelClass}>
        {label}
        {!required ? <Optional /> : null}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        placeholder={placeholder}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(event) => onChange(event.target.value)}
        className={cn(controlClass, 'min-h-[46px]', error ? 'border-amber' : 'border-button')}
        {...rest}
      />
      {error ? (
        <p id={`${id}-error`} className="m-0 text-[13.5px] text-amber">
          {error}
        </p>
      ) : null}
    </div>
  );
}
