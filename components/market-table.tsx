import Link from "next/link";
import { marketSnapshot } from "@/lib/market";

const money = (value: number) => `$${value.toLocaleString("en-CA")}`;

export function MarketTable({
  title = "Calgary benchmark prices",
  linkLabel = "What this means for you",
}: {
  title?: string;
  linkLabel?: string;
}) {
  const top = Math.max(...marketSnapshot.benchmarks.map((row) => row.price));

  return (
    <div className="border border-ink bg-white">
      <div className="flex items-baseline justify-between gap-3 border-b border-ink bg-paper px-5 py-4">
        <h2 className="text-sm font-semibold">{title}</h2>
        <span className="font-mono text-xs text-ash-ink">{marketSnapshot.month}</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="text-left text-[11px] uppercase tracking-[0.08em] text-ash-ink">
              <th className="px-5 pb-2 pt-3 font-medium">Type</th>
              <th className="px-2 pb-2 pt-3 font-medium">Benchmark</th>
              <th className="px-5 pb-2 pt-3 text-right font-medium sm:px-2 sm:text-left">vs. 2025</th>
              <th className="hidden px-5 pb-2 pt-3 text-right font-medium sm:table-cell">Supply</th>
            </tr>
          </thead>
          <tbody className="font-mono">
            {marketSnapshot.benchmarks.map((row) => (
              <tr key={row.type} className="border-t border-rule">
                <td className="px-5 py-3 font-sans">
                  {row.type}
                  <div
                    className="mt-1.5 h-1.5 bg-ash"
                    style={{ width: `${Math.round((row.price / top) * 100)}%` }}
                    aria-hidden="true"
                  />
                </td>
                <td className="px-2 py-3">{money(row.price)}</td>
                <td className="px-5 py-3 text-right sm:px-2 sm:text-left">{row.change}</td>
                <td className="hidden px-5 py-3 text-right text-ink-soft sm:table-cell">
                  {row.supply ?? "Steady"}
                </td>
              </tr>
            ))}
            <tr className="border-t border-ink font-medium">
              <td className="px-5 py-3 font-sans">All homes</td>
              <td className="px-2 py-3">{money(marketSnapshot.all.price)}</td>
              <td className="px-5 py-3 text-right sm:px-2 sm:text-left">{marketSnapshot.all.change}</td>
              <td className="hidden px-5 py-3 text-right text-ink-soft sm:table-cell">3.9 months</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="flex justify-between gap-3 border-t border-rule px-5 py-3 text-xs text-ash-ink">
        <a href={marketSnapshot.sourceHref} target="_blank" rel="noreferrer" className="hover:text-ink">
          Source: CREB
        </a>
        <Link href={marketSnapshot.postHref} className="text-ink underline underline-offset-4">
          {linkLabel}
        </Link>
      </div>
    </div>
  );
}
