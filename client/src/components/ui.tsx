import { useEffect, useRef, type ReactNode, type ButtonHTMLAttributes } from 'react';
import type { Status } from '../data';

const paths: Record<string, ReactNode> = {
  dashboard: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></>,
  patients: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /><circle cx="9" cy="7" r="4" /></>,
  doctors: <><path d="M6 3v6a5 5 0 0 0 10 0V3M4 3h4m6 0h4M11 14v3a4 4 0 0 0 8 0v-2" /><circle cx="19" cy="12" r="3" /></>,
  appointments: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 11h18m-13 5h2m4 0h2" /></>,
  reports: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 17v-3m4 3v-6m4 6v-4" /></>,
  pulse: <path d="M2 12h5l3-8 4 16 3-8h5" />,
  search: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 5 5" /></>,
  bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" /></>,
  hospital: <><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M10 21v-5h4v5m-2-15v6m-3-3h6" /></>,
  home: <><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" /></>,
  shield: <><path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6z" /><path d="m8 12 3 3 5-6" /></>,
  chevron: <path d="m9 5 7 7-7 7" />,
  down: <path d="m6 9 6 6 6-6" />,
  plus: <path d="M12 5v14M5 12h14" />,
  download: <><path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5" /></>,
  arrow: <><path d="M5 12h14m-5-5 5 5-5 5" /></>,
  trend: <path d="m3 17 6-6 4 4 8-10m-6 0h6v6" />,
  wallet: <><rect x="3" y="5" width="18" height="15" rx="2" /><path d="M3 8V5a2 2 0 0 1 2-2h12m0 8h4v5h-4a2.5 2.5 0 0 1 0-5Z" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  close: <path d="m6 6 12 12M6 18 18 6" />,
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  check: <path d="m5 12 4 4L19 6" />,
  more: <><circle cx="5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /></>,
};
export function Icon({ name, className = 'h-5 w-5' }: { name: string; className?: string }) {
  return <svg className={`${className} shrink-0`} aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">{paths[name] || paths.appointments}</svg>;
}
export function Button({ children, secondary, className = '', ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { secondary?: boolean }) {
  return <button {...props} className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 ${secondary ? 'border border-slate-200 bg-white text-slate-700 shadow-sm hover:bg-slate-50' : 'bg-teal-700 text-white shadow-sm hover:bg-teal-800'} ${className}`}>{children}</button>;
}
export function SectionHeading({ title, description, children }: { title: string; description: string; children?: ReactNode }) {
  return <div className="mb-7 flex flex-wrap items-center justify-between gap-4"><div><h1 className="text-[27px] font-semibold tracking-[-0.8px] text-slate-900">{title}</h1><p className="mt-1.5 text-sm text-slate-600">{description}</p></div><div className="flex flex-wrap gap-3">{children}</div></div>;
}
export const inputClass = 'min-h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-800 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20';
export function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">{label}{children}</label>;
}
export const statusColors: Record<Status, string> = {
  Scheduled: 'border-blue-100 bg-blue-50 text-blue-800', Completed: 'border-teal-100 bg-teal-50 text-teal-800', Cancelled: 'border-rose-100 bg-rose-50 text-rose-800', 'No-Show': 'border-amber-100 bg-amber-50 text-amber-800',
};
export function Badge({ status }: { status: Status }) {
  return <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-xs font-medium ${statusColors[status]}`}><span className="h-1.5 w-1.5 rounded-full bg-current" />{status}</span>;
}
export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <section className={`min-w-0 rounded-xl border border-slate-200/80 bg-white shadow-[0_2px_5px_0_#152d4603] ${className}`}>{children}</section>;
}
export function Modal({ title, children, close }: { title: string; children: ReactNode; close: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const closeRef = useRef(close); closeRef.current = close;
  useEffect(() => {
    const previous = document.activeElement as HTMLElement;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const el = ref.current!;
    const focusable = () => Array.from(el.querySelectorAll<HTMLElement>('button, input, select, textarea, [tabindex="0"]')).filter(e => !e.hasAttribute('disabled'));
    focusable()[0]?.focus();
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeRef.current();
      if (e.key === 'Tab') {
        const all = focusable(), first = all[0], last = all[all.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', handler);
    return () => { document.body.style.overflow = oldOverflow; document.removeEventListener('keydown', handler); previous?.focus(); };
  }, []);
  return <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/40 p-4 backdrop-blur-[2px]" onMouseDown={e => { if (e.target === e.currentTarget) close(); }}><div ref={ref} role="dialog" aria-modal="true" aria-labelledby="modal-title" className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl"><div className="mb-5 flex items-center justify-between"><h2 id="modal-title" className="text-xl font-semibold">{title}</h2><button aria-label="Close dialog" onClick={close} className="flex min-h-11 min-w-11 items-center justify-center rounded-lg hover:bg-slate-100 focus-visible:ring-2"><Icon name="close" /></button></div>{children}</div></div>;
}
export function DataTable({ headings, children, empty }: { headings: string[]; children: ReactNode; empty?: boolean }) {
  return <div className="overflow-x-auto"><table className="w-full whitespace-nowrap text-left text-sm"><thead className="border-y border-slate-200/80 bg-slate-50/70"><tr>{headings.map(h => <th className="px-5 py-3.5 text-xs font-medium text-slate-600" key={h}>{h}</th>)}</tr></thead><tbody className="[&_td]:px-5 [&_td]:py-4 [&_tr]:border-b [&_tr]:border-slate-100 [&_tr:last-child]:border-0 [&_tr:hover]:bg-slate-50/60">{children}</tbody></table>{empty && <p className="p-12 text-center text-sm text-slate-600">No records found. Try a different search or filter.</p>}</div>;
}
