import { PlusIcon } from '@/components/icons';

/** Question-and-answer accordion. Native details/summary: keyboard-operable with no JavaScript. */
export function FaqList({
  items,
}: {
  readonly items: readonly { readonly question: string; readonly answer: string }[];
}) {
  return (
    <ul data-reveal className="m-0 flex max-w-[860px] list-none flex-col gap-3 p-0">
      {items.map((item) => (
        <li key={item.question}>
          <details className="group rounded-card border border-line bg-surface open:border-strong">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-[17px] font-semibold text-primary [&::-webkit-details-marker]:hidden">
              {item.question}
              <span
                aria-hidden="true"
                className="flex size-6 shrink-0 items-center justify-center text-primary transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none"
              >
                <PlusIcon />
              </span>
            </summary>
            <p className="m-0 max-w-[720px] px-6 pb-6 text-[16px] leading-[1.65] text-muted">
              {item.answer}
            </p>
          </details>
        </li>
      ))}
    </ul>
  );
}
