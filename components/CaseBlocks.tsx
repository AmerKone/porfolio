import type { ReactNode } from "react";
import { ui, type Lang } from "@/content/site";
import { isTodo, t } from "@/lib/i18n";

/** A value that is not known yet renders as a red stamp, never a number. */
export function Value({ v, lang }: { v: string; lang: Lang }) {
  if (isTodo(v))
    return (
      <span className="todo" data-reveal="press">
        {t(ui.todo, lang)}
      </span>
    );
  return <>{v}</>;
}

/** Evaluation ledger: metric, value, what it measures. */
export function Metrics({ rows, lang, head }: { rows: [string, string, string][]; lang: Lang; head: [string, string, string] }) {
  return (
    <table className="ledger">
      <thead>
        <tr>
          {head.map((h) => (
            <th key={h} scope="col">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(([m, v, note]) => (
          <tr key={m}>
            <td>{m}</td>
            <td className="v">
              <Value v={v} lang={lang} />
            </td>
            <td>{note}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Stack, and why each piece is there. */
export function WhyTable({ items }: { items: [string, ReactNode][] }) {
  return (
    <dl className="why-table">
      {items.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}
