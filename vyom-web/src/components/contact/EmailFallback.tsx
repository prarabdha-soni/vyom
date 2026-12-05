'use client';

import { useState } from 'react';
import { siteConfig } from '~/site.config';
import { contactPage } from '@/content/contact';

const copy = contactPage.emailFallback;

/** The contact address as plain text, with a copy button, for when mailto: does nothing. */
export function EmailFallback() {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setState('copied');
    } catch {
      setState('failed');
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-card border border-line bg-surface px-5 py-3.5">
      <p className="m-0 min-w-0 flex-[1_1_260px] text-[14.5px] leading-[1.5] text-secondary">
        {copy.before}
        <a href={`mailto:${siteConfig.email}`} className="font-medium whitespace-nowrap text-primary underline decoration-strong underline-offset-4">
          {siteConfig.email}
        </a>
        {copy.after}
      </p>
      <button
        type="button"
        onClick={onCopy}
        className="inline-flex min-h-[44px] cursor-pointer items-center rounded-control border border-button bg-surface px-4 text-[14px] font-medium text-primary hover:bg-raised"
      >
        {state === 'copied' ? copy.copied : copy.copy}
      </button>
      <span role="status" className="sr-only">
        {state === 'copied' ? copy.copied : state === 'failed' ? copy.copyFailed : ''}
      </span>
      {state === 'failed' ? <p className="m-0 w-full text-[13px] text-meta">{copy.copyFailed}</p> : null}
    </div>
  );
}
