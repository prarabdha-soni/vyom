import { cn } from '@/lib/cn';

/**
 * A sourced market fact: big value, plain-language label, and the source in
 * small mono text pinned to the bottom. The source is not optional.
 */
export function StatCard({
  value,
  label,
  source,
  sourceHref,
  className,
}: {
  readonly value: string;
  readonly label: string;
  readonly source: string;
  /** The page or document the figure comes from. */
  readonly sourceHref?: string;
  readonly className?: string;
}) {
  return (
    <div
      className={cn(
        'flex flex-col gap-2.5 rounded-card border border-line bg-surface p-[26px]',
        className,
      )}
    >
      <span className="text-[48px] leading-none font-semibold tracking-[-0.03em] text-primary">
        {value}
      </span>
      <span className="text-[16px] leading-[1.5] text-muted">{label}</span>
      {sourceHref ? (
        <a
          href={sourceHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex min-h-[44px] items-end pt-2.5 font-mono text-[11.5px] tracking-[0.08em] text-meta underline decoration-strong underline-offset-4 hover:text-secondary"
        >
          {source}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      ) : (
        <span className="mt-auto pt-2.5 font-mono text-[11.5px] tracking-[0.08em] text-meta">{source}</span>
      )}
    </div>
  );
}
