import { useState } from 'react';
import { Card } from './ui';
import { money } from '../data';

export const chartColors = ['#0f766e', '#5da99b', '#a9d9cb', '#edba75', '#8aa8b9'];
const axisMoney = (n: number) => (n >= 1000 ? `₹${+(n / 1000).toFixed(1)}k` : `₹${Math.round(n)}`);
export function BarChart({ rows, currency = false }: { rows: { label: string; value: number }[]; currency?: boolean }) {
  const [active, setActive] = useState<number | null>(null);
  const peak = Math.max(0, ...rows.map(r => r.value));
  const unit = 10 ** Math.floor(Math.log10(Math.max(peak, 1))) * 0.4;
  const max = currency ? (peak > 0 ? Math.ceil(peak / unit) * unit : 4) : Math.max(5, Math.ceil(peak / 5) * 5);
  const w = 620, h = 245, bottom = 209, top = 20, left = 43, inner = w - left - 12, step = inner / Math.max(rows.length, 1);
  return <svg viewBox={`0 0 ${w} ${h}`} className="w-full" role="img" aria-label={rows.map(r => `${r.label}: ${currency ? money(r.value) : r.value}`).join('; ')}>
    {[0, 1, 2, 3, 4].map(i => { const y = bottom - (bottom - top) * i / 4; return <g key={i}><line x1={left} y1={y} x2={w - 8} y2={y} stroke="#e9edf1" strokeDasharray={i === 0 ? undefined : '3 4'} /><text x={left - 12} y={y + 4} textAnchor="end" fontSize="12" fill="#64748b">{currency ? axisMoney(max * i / 4) : Math.round(max * i / 4)}</text></g>; })}
    {rows.map((r, i) => {
      const bh = (bottom - top) * r.value / max, x = left + step * i + step * .24, y = bottom - bh;
      return <g key={r.label} onMouseEnter={() => setActive(i)} onMouseLeave={() => setActive(null)} onFocus={() => setActive(i)} onBlur={() => setActive(null)} tabIndex={0} aria-label={`${r.label}: ${r.value}`} className="outline-none">
        <rect x={x} y={top} width={step * .52} height={bottom - top} rx="5" fill="#f5f8f8" />
        <rect x={x} y={y} width={step * .52} height={bh} rx="5" fill={active === i || i === rows.length - 1 ? '#0f766e' : '#83bdb0'} />
        <text x={x + step * .26} y={bottom + 25} textAnchor="middle" fontSize="12" fill="#64748b">{r.label}</text>
        {active === i && <g><rect x={x + step * .26 - 34} y={Math.max(0, y - 29)} width="68" height="24" rx="5" fill="#134e4a" /><text x={x + step * .26} y={Math.max(0, y - 29) + 16} textAnchor="middle" fill="white" fontSize="12">{currency ? money(r.value) : r.value}</text></g>}
      </g>;
    })}
  </svg>;
}
export function DonutChart({ rows, label = 'Appointments', pie = false }: { rows: { label: string; value: number; color?: string }[]; label?: string; pie?: boolean }) {
  const total = rows.reduce((s, r) => s + r.value, 0);
  let offset = 0;
  return <div className="flex h-full flex-col justify-center">
    <div className="relative mx-auto w-[196px] py-1">
      <svg viewBox="0 0 200 200" className="w-full -rotate-90" role="img" aria-label={rows.map(r => `${r.label}: ${r.value}, ${total ? Math.round(r.value / total * 100) : 0}%`).join('; ')}>
        <circle cx="100" cy="100" r={pie ? 48 : 76} fill="none" stroke="#f1f5f9" strokeWidth={pie ? 96 : 23} />
        {rows.map((r, i) => { const length = total ? r.value / total * 100 : 0; const start = offset; offset += length; return <circle key={r.label} cx="100" cy="100" r={pie ? 48 : 76} fill="none" stroke={r.color || chartColors[i]} strokeWidth={pie ? 96 : 23} pathLength="100" strokeDasharray={`${Math.max(0, length - (pie ? .4 : 1.3))} ${100 - Math.max(0, length - (pie ? .4 : 1.3))}`} strokeDashoffset={-start} />; })}
      </svg>
      {!pie && <div className="absolute inset-0 flex flex-col items-center justify-center"><span className="text-[33px] font-semibold tracking-tight text-slate-900">{total}</span><span className="mt-0.5 text-xs text-slate-600">{label}</span></div>}
    </div>
    <div className={`mt-5 grid gap-x-5 gap-y-3 ${rows.length <= 4 ? 'grid-cols-2' : 'grid-cols-1 sm:grid-cols-2'}`}>
      {rows.map((r, i) => <div key={r.label} className="flex items-center gap-2 text-xs"><span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: r.color || chartColors[i] }} /><span className="text-slate-600">{r.label}</span><span className="ml-auto font-semibold">{r.value} <span className="ml-0.5 font-normal text-slate-600">({total ? Math.round(r.value / total * 100) : 0}%)</span></span></div>)}
    </div>
  </div>;
}
export function ChartCard({ title, subtitle, children, action }: { title: string; subtitle: string; children: React.ReactNode; action?: React.ReactNode }) {
  return <Card className="flex flex-col"><div className="flex flex-wrap items-start justify-between gap-3 px-5 pt-5"><div><h2 className="text-base font-semibold tracking-[-0.3px]">{title}</h2><p className="mt-1 text-xs text-slate-600">{subtitle}</p></div>{action}</div><div className="flex-1 px-5 pb-5 pt-6">{children}</div></Card>;
}
export function LineChart({ rows }: { rows: { month: string; total: number; completed: number; cancelled: number; no_show: number }[] }) {
  const peak = Math.max(0, ...rows.map(r => r.total));
  const max = Math.max(4, Math.ceil(peak / 4) * 4);
  const xAt = (i: number) => (rows.length > 1 ? 50 + i * 660 / (rows.length - 1) : 380);
  const series = [{ key: 'total', label: 'All appointments', color: '#0f766e' }, { key: 'completed', label: 'Completed', color: '#5da99b' }, { key: 'cancelled', label: 'Cancelled', color: '#e6a15c' }, { key: 'no_show', label: 'No-Show', color: '#8aa8b9' }] as const;
  return <><svg viewBox="0 0 760 280" role="img" aria-label={rows.map(r => `${r.month}: ${r.total} total, ${r.completed} completed, ${r.cancelled} cancelled, ${r.no_show} no-show`).join('; ')} className="w-full">{[0, 1, 2, 3, 4].map(i => <g key={i}><line x1="40" y1={240 - i * 55} x2="730" y2={240 - i * 55} stroke="#e2e8f0" strokeDasharray="4 4" /><text x="28" y={244 - i * 55} textAnchor="end" fill="#64748b" fontSize="12">{max * i / 4}</text></g>)}{rows.map((r, i) => <text key={r.month} x={xAt(i)} y="270" fill="#64748b" fontSize="12" textAnchor="middle">{r.month}</text>)}{series.map(s => <g key={s.key}><polyline fill="none" stroke={s.color} strokeWidth="3" strokeLinejoin="round" points={rows.map((r, i) => `${xAt(i)},${240 - r[s.key] / max * 220}`).join(' ')} />{rows.map((r, i) => <circle key={r.month} cx={xAt(i)} cy={240 - r[s.key] / max * 220} r="4" fill="white" stroke={s.color} strokeWidth="2" />)}</g>)}</svg><div className="mt-5 flex flex-wrap justify-center gap-6">{series.map(s => <span key={s.key} className="flex items-center gap-2 text-xs text-slate-600"><span className="h-2 w-2 rounded-full" style={{ backgroundColor: s.color }} />{s.label}</span>)}</div></>;
}