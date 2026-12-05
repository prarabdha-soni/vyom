import { alertsPage, formatAlertDate, issuerName, type OfficialAlert } from '@/content/alerts';
import { ScrollableTable } from '@/components/ui';

const th = 'border-b border-line px-4 py-3 font-mono text-[11px] font-normal tracking-[0.1em] text-meta uppercase';
const td = 'border-b border-hairline px-4 py-3.5 text-[14px] leading-[1.45] text-secondary';

/** One row per official alert. The original document is the record; nothing below alert level is shown. */
export function AlertTable({ alerts }: { readonly alerts: readonly OfficialAlert[] }) {
  return (
    <ScrollableTable label={alertsPage.tableLabel} className="rounded-panel border border-line bg-surface">
      <table className="w-full min-w-[880px] border-collapse text-left">
        <thead>
          <tr>
            {alertsPage.headers.map((header) => (
              <th key={header} scope="col" className={th}>
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {alerts.map((alert) => (
            <tr key={alert.id} id={alert.id} className="scroll-mt-24 align-top">
              <td className={`${td} font-mono text-[12.5px] tracking-[0.06em] whitespace-nowrap text-primary`}>
                {issuerName[alert.issuer]}
              </td>
              <th scope="row" className={`${td} max-w-[420px] font-medium text-primary`}>
                {alert.title}
              </th>
              <td className={`${td} whitespace-nowrap`}>{alert.covers}</td>
              <td className={`${td} font-mono text-[12.5px] whitespace-nowrap`}>{formatAlertDate(alert.releasedOn)}</td>
              <td className={`${td} font-mono text-[12.5px]`}>{alert.entries}</td>
              <td className={`${td} py-1.5`}>
                <a
                  href={alert.documentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center whitespace-nowrap text-primary underline decoration-strong underline-offset-4 hover:decoration-secondary"
                >
                  {alertsPage.open}
                  <span className="sr-only"> {alertsPage.opensInNewTab}</span>
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </ScrollableTable>
  );
}
