import { useState } from 'react';
import { useMediData } from './data';
import { Icon, Button } from './components/ui';
import { Dashboard, Patients, Doctors, Appointments, Reports, LoadingState, ErrorState } from './components/views';

const pages = ['Dashboard', 'Patients', 'Doctors', 'Appointments', 'Reports'] as const;
export type Page = typeof pages[number];

export default function App() {
  const data = useMediData();
  const [page, setPage] = useState<Page>('Dashboard');
  const [search, setSearch] = useState('');
  const [notifications, setNotifications] = useState(false);
  const [noticeRead, setNoticeRead] = useState(false);
  const [menu, setMenu] = useState(false);
  const navigate = (next: Page) => { setPage(next); setMenu(false); };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f6f8fa] font-sans text-slate-800">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[238px] flex-col border-r border-slate-200/80 bg-white lg:flex">
        <a href="#" onClick={e => { e.preventDefault(); navigate('Dashboard'); }} className="flex h-[89px] items-center gap-3 px-7 focus-visible:ring-2 focus-visible:ring-teal-700">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-700 text-white"><Icon name="pulse" className="h-7 w-7" /></span>
          <span className="text-[24px] font-bold tracking-[-1px]">Medi<span className="text-teal-700">Track</span><span className="mt-0.5 block text-[10px] font-semibold tracking-[2.5px] text-slate-600">HOSPITAL MANAGEMENT</span></span>
        </a>
        <div className="px-7 pb-3 pt-7 text-xs font-semibold tracking-[1.6px] text-slate-600">WORKSPACE</div>
        <nav className="space-y-2 px-4" aria-label="Main navigation">
          {pages.map(p => <button key={p} onClick={() => navigate(p)} aria-current={page === p ? 'page' : undefined} className={`flex min-h-12 w-full items-center gap-3 rounded-lg px-4 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-teal-700 ${page === p ? 'bg-teal-700 text-white shadow-md shadow-teal-900/10' : 'text-slate-600 hover:bg-slate-50 hover:text-teal-800'}`}>
            <Icon name={p.toLowerCase()} /><span>{p}</span>{page === p && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-white" />}
          </button>)}
        </nav>
        <div className="mt-auto p-4">
          <div className="rounded-xl border border-teal-100 bg-[#f0f8f6] p-4">
            <span className="flex items-center gap-2 text-sm font-semibold text-teal-900"><span className="h-2 w-2 rounded-full bg-teal-600" /> A little care, a big difference.</span>
            <p className="mt-2 text-xs leading-5 text-slate-600">Keeping your hospital connected, one patient at a time.</p>
            <div className="mt-4 flex items-center gap-2 border-t border-teal-100 pt-3 text-xs font-medium text-teal-800"><Icon name="shield" className="h-4 w-4" /> Live database workspace</div>
          </div>
          <div className="mt-4 flex items-center gap-3 border-t border-slate-100 px-2 pt-5 pb-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e9e3dc] text-sm font-semibold text-stone-700">JD</div>
            <div><p className="text-sm font-semibold">Jamie Davis</p><p className="mt-0.5 text-xs text-slate-600">Hospital administrator</p></div>
          </div>
        </div>
      </aside>

      <div className="lg:pl-[238px]">
        <header className="relative z-20 flex min-h-[80px] items-center justify-between gap-4 border-b border-slate-200/80 bg-white px-5 md:px-8">
          <div className="flex items-center gap-3">
            <button aria-label="Toggle navigation" aria-expanded={menu} onClick={() => setMenu(!menu)} className="min-h-11 min-w-11 rounded-lg text-teal-800 hover:bg-teal-50 focus-visible:ring-2 lg:hidden"><Icon name="menu" className="mx-auto h-6 w-6" /></button>
            <div className="hidden items-center gap-2 text-sm text-slate-600 md:flex"><Icon name="home" className="h-4 w-4" /><span className="text-slate-300">/</span><span className="font-medium text-slate-800">{page}</span></div>
            <span className="font-bold text-teal-800 md:hidden">MediTrack</span>
          </div>
          <div className="flex items-center gap-3 md:gap-5">
            <label className="hidden items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 md:flex">
              <Icon name="search" className="h-4 w-4 text-slate-600" /><input aria-label="Search patients" placeholder="Search patients..." value={search} onChange={e => { setSearch(e.target.value); setPage('Patients'); }} className="min-h-10 w-40 bg-transparent text-sm outline-none focus-visible:ring-2 focus-visible:ring-teal-700 xl:w-48" /><kbd className="rounded border border-slate-200 bg-white px-1.5 text-xs text-slate-600">⌕</kbd>
            </label>
            <div className="relative">
              <button onClick={() => { setNotifications(!notifications); setNoticeRead(true); }} aria-label="Notifications" aria-expanded={notifications} className="relative flex min-h-11 min-w-11 items-center justify-center rounded-lg hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-teal-700"><Icon name="bell" />{!noticeRead && <span className="absolute right-3 top-2.5 h-1.5 w-1.5 rounded-full bg-orange-500 ring-2 ring-white" />}</button>
              {notifications && <div className="absolute right-0 top-14 w-72 rounded-xl border border-slate-200 bg-white p-5 shadow-lg"><p className="font-semibold">You’re all caught up</p><p className="mt-2 text-sm leading-6 text-slate-600">Dashboard figures and reports refresh automatically after every change you make.</p></div>}
            </div>
            <span className="h-7 w-px bg-slate-200" />
            <div className="flex items-center gap-2 text-sm"><span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-50 text-teal-800"><Icon name="hospital" className="h-4 w-4" /></span><span className="hidden font-medium sm:block">Greenfield Hospital</span><span className="rounded bg-slate-100 px-1.5 py-1 text-xs font-medium text-slate-600">Live</span></div>
          </div>
        </header>
        {menu && <nav aria-label="Mobile navigation" className="border-b border-slate-200 bg-white p-3 lg:hidden"><div className="flex flex-wrap gap-1">{pages.map(p => <button key={p} onClick={() => navigate(p)} className={`min-h-11 rounded-lg px-3 text-sm font-medium focus-visible:ring-2 ${page === p ? 'bg-teal-700 text-white' : 'text-slate-600'}`}>{p}</button>)}</div></nav>}
        <main className="mx-auto max-w-[1600px] p-5 md:p-8">
          {data.loading ? <LoadingState /> : !data.loaded ? <ErrorState message={data.error} onRetry={() => { void data.reload(); }} busy={data.refreshing} /> : <>
            {data.error && <div role="alert" className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-rose-100 bg-rose-50 p-4 text-sm text-rose-800"><span>{data.error}</span><Button secondary onClick={() => { void data.reload(); }} disabled={data.refreshing} className="disabled:opacity-60">{data.refreshing ? 'Retrying…' : 'Retry'}</Button></div>}
            {page === 'Dashboard' && <Dashboard data={data} navigate={navigate} />}
            {page === 'Patients' && <Patients data={data} search={search} setSearch={setSearch} />}
            {page === 'Doctors' && <Doctors data={data} />}
            {page === 'Appointments' && <Appointments data={data} />}
            {page === 'Reports' && <Reports data={data} />}
          </>}
          <footer className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-5 text-xs text-slate-600"><span>© {new Date().getFullYear()} MediTrack. Better care, better connected.</span><span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-teal-600" /> Connected to MySQL database</span></footer>
        </main>
      </div>
    </div>
  );
}