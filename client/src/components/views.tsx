import { useState } from 'react';
import { type MediData, type Status, type Appointment, exportCSV, money, initials, dateLabel } from '../data';
import { Icon, Button, Badge, Card, SectionHeading, DataTable, Modal, Field, inputClass } from './ui';
import { ChartCard, BarChart, DonutChart, LineChart } from './charts';
import type { Page } from '../App';

const avatarColors = ['bg-[#e8edf9] text-[#566c9a]', 'bg-[#f5e8de] text-[#986b49]', 'bg-[#ece8f5] text-[#7c5e9b]', 'bg-[#e4eeeb] text-[#567f6b]', 'bg-[#f8e7ec] text-[#9b5d73]'];
function Person({ name, index = 0, sub }: { name: string; index?: number; sub?: string }) {
  return <div className="flex items-center gap-3"><div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${avatarColors[index % avatarColors.length]}`}>{initials(name)}</div><div><div className="font-medium text-slate-800">{name}</div>{sub && <div className="mt-0.5 text-xs text-slate-600">{sub}</div>}</div></div>;
}
function AppointmentRows({ rows, data, compact = false }: { rows: Appointment[]; data: MediData; compact?: boolean }) {
  return <>{rows.map((a, i) => <tr key={a.appointment_id}>
    <td><Person name={a.patient} index={i} sub={`PT-${String(data.patients.find(p => p.full_name === a.patient)?.patient_id ?? 0).padStart(4, '0')}`} /></td>
    <td><span className="text-slate-700">{a.doctor}</span>{compact && <div className="mt-1 text-xs text-slate-600">{a.dept_name}</div>}</td>
    {!compact && <td className="text-slate-600">{a.dept_name}</td>}
    <td><span className="text-slate-700">{dateLabel(a.appointment_date)}</span>{compact && <div className="mt-1 text-xs text-slate-600">{a.appointment_time}</div>}</td>
    {!compact && <td>{a.appointment_time}</td>}
    <td>{compact ? <Badge status={a.status} /> : <select aria-label={`Status for ${a.patient}, appointment ${a.appointment_id}`} value={a.status} onChange={e => data.changeStatus(a.appointment_id, e.target.value as Status)} className={`${inputClass} min-w-32 !text-xs !font-medium ${a.status === 'Completed' ? '!bg-teal-50 !text-teal-800' : a.status === 'Cancelled' ? '!bg-rose-50 !text-rose-800' : a.status === 'No-Show' ? '!bg-amber-50 !text-amber-800' : '!bg-blue-50 !text-blue-800'}`}>{(['Scheduled', 'Completed', 'Cancelled', 'No-Show'] as Status[]).map(s => <option key={s}>{s}</option>)}</select>}</td>
    <td className="font-medium">{money(a.total_amount)}</td>
    {!compact && <td><span className={`rounded-full px-2.5 py-1 text-xs font-medium ${a.payment_status === 'Paid' ? 'bg-teal-50 text-teal-800' : a.payment_status === 'Refunded' ? 'bg-slate-100 text-slate-700' : 'bg-amber-50 text-amber-800'}`}>{a.payment_status}</span></td>}
  </tr>)}</>;
}

export function Dashboard({ data, navigate }: { data: MediData; navigate: (p: Page) => void }) {
  const [period, setPeriod] = useState('6');
  const { stats } = data;
  const cards = [
    { title: 'Total patients', value: stats.patients, icon: 'patients', note: 'Registered in your hospital', color: 'bg-teal-50 text-teal-700', tag: 'All patients' },
    { title: 'Active doctors', value: stats.doctors, icon: 'doctors', note: 'Across 6 departments', color: 'bg-blue-50 text-blue-700', tag: 'Care team' },
    { title: 'Appointments', value: stats.appointments, icon: 'appointments', note: 'This month', color: 'bg-violet-50 text-violet-700', tag: 'June 2025' },
    { title: 'Revenue collected', value: money(stats.revenue_collected), icon: 'wallet', note: 'Successfully collected', color: 'bg-teal-50 text-teal-700', tag: 'Paid invoices' },
    { title: 'Revenue pending', value: money(stats.revenue_pending), icon: 'clock', note: `${data.reports.pendingPayments.length} payments awaiting collection`, color: 'bg-orange-50 text-orange-700', tag: 'To collect' },
  ];
  const statusRows = [
    { label: 'Completed', value: data.appointments.filter(a => a.status === 'Completed').length, color: '#0f766e' },
    { label: 'Scheduled', value: data.appointments.filter(a => a.status === 'Scheduled').length, color: '#88bdb0' },
    { label: 'Cancelled', value: data.appointments.filter(a => a.status === 'Cancelled').length, color: '#edb37d' },
    { label: 'No-Show', value: data.appointments.filter(a => a.status === 'No-Show').length, color: '#c8d5df' },
  ];
  return <>
    <SectionHeading title="Dashboard overview" description="Welcome back, Jamie. Here’s what’s happening at your hospital today.">
      <span className="flex min-h-11 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-600"><Icon name="appointments" className="h-4 w-4" /> Jun 18, 2025</span>
      <Button secondary onClick={() => exportCSV('overview', [stats])}><Icon name="download" className="h-4 w-4" /> Export report</Button>
    </SectionHeading>
    <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
      {cards.map((c, i) => <Card key={c.title} className="p-[18px]"><div className="mb-4 flex items-center justify-between gap-2"><span className="text-xs font-medium text-slate-600">{c.title}</span><span className={`flex h-9 w-9 items-center justify-center rounded-lg ${c.color}`}><Icon name={c.icon} className="h-[18px] w-[18px]" /></span></div><div className="text-[30px] font-semibold leading-9 tracking-[-1px] text-slate-900">{c.value}</div><p className="mt-2 text-xs leading-5 text-slate-600">{c.note}</p><div className="mt-4 flex items-center gap-1.5 border-t border-slate-100 pt-3 text-xs font-medium text-slate-600"><span className={`h-1.5 w-1.5 rounded-full ${i === 4 ? 'bg-orange-500' : 'bg-teal-600'}`} />{c.tag}</div></Card>)}
    </div>
    <div className="mb-6 grid gap-6 xl:grid-cols-[1.65fr_1fr]">
      <ChartCard title="Appointment analytics" subtitle="A month-by-month look at patient appointments" action={<select aria-label="Chart time range" value={period} onChange={e => setPeriod(e.target.value)} className="min-h-11 rounded-lg border border-slate-200 px-3 text-xs font-medium text-slate-600 focus-visible:ring-2 focus-visible:ring-teal-700"><option value="6">Last 6 months</option><option value="3">Last 3 months</option></select>}>
        <div className="mb-4 flex items-baseline gap-2"><span className="text-2xl font-semibold tracking-tight">{data.reports.monthlyTrend.slice(-Number(period)).reduce((s, r) => s + r.total, 0)}</span><span className="text-xs text-slate-600">total appointments</span><span className="ml-auto flex items-center gap-1.5 text-xs text-slate-600"><span className="h-2 w-2 rounded-full bg-teal-700" />Appointments</span></div>
        <BarChart rows={data.reports.monthlyTrend.slice(-Number(period)).map(r => ({ label: r.month, value: r.total }))} />
      </ChartCard>
      <ChartCard title="Appointment status" subtitle="How this month’s appointments are shaping up" action={<span className="flex min-h-11 items-center rounded-lg border border-slate-200 px-3 text-xs text-slate-600">This month</span>}>
        <DonutChart rows={statusRows} label="Total appointments" />
      </ChartCard>
    </div>
    <Card>
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4"><div className="flex items-center gap-3"><h2 className="text-base font-semibold tracking-[-0.3px]">Recent appointments</h2><span className="rounded-full border border-teal-100 bg-teal-50 px-2 py-0.5 text-xs font-medium text-teal-800">Latest 5</span></div><button onClick={() => navigate('Appointments')} className="flex min-h-11 items-center gap-2 text-sm font-medium text-teal-700 focus-visible:ring-2">View all appointments<Icon name="arrow" className="h-4 w-4" /></button></div>
      <DataTable headings={['Patient', 'Doctor', 'Date & time', 'Status', 'Bill amount']}><AppointmentRows rows={data.appointments.slice(0, 5)} data={data} compact /></DataTable>
      <div className="flex items-center gap-2 px-5 py-3.5 text-xs text-slate-600"><Icon name="clock" className="h-3.5 w-3.5" />Showing the 5 most recent appointments in your hospital.</div>
    </Card>
  </>;
}

export function Patients({ data, search, setSearch }: { data: MediData; search: string; setSearch: (s: string) => void }) {
  const [adding, setAdding] = useState(false);
  const [success, setSuccess] = useState('');
  const rows = data.patients.filter(p => `${p.full_name} ${p.city} ${p.phone}`.toLowerCase().includes(search.toLowerCase()));
  return <>
    <SectionHeading title="Patients" description="Every patient, in one place. Manage your hospital’s patient directory."><Button onClick={() => setAdding(true)}><Icon name="plus" className="h-4 w-4" />Add patient</Button></SectionHeading>
    {success && <p role="status" className="mb-4 rounded-lg bg-teal-50 p-4 text-sm text-teal-800">{success}</p>}
    <Card><div className="flex flex-wrap items-center justify-between gap-4 p-5"><h2 className="font-semibold">All patients <span className="ml-2 rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-600">{data.patients.length}</span></h2><label className="flex items-center gap-2 rounded-lg border border-slate-200 px-3"><Icon name="search" className="h-4 w-4 text-slate-600" /><input aria-label="Search patient directory" placeholder="Search name, phone or city..." value={search} onChange={e => setSearch(e.target.value)} className="min-h-11 w-56 bg-transparent text-sm outline-none focus-visible:ring-2 focus-visible:ring-teal-700" /></label></div>
      <DataTable headings={['Name', 'Gender', 'Age', 'Phone', 'City', 'Blood group']} empty={!rows.length}>{rows.map((p, i) => <tr key={p.patient_id}><td><Person name={p.full_name} index={i} sub={`PT-${String(p.patient_id).padStart(4, '0')}`} /></td><td>{({ M: 'Male', F: 'Female', O: 'Other' } as Record<string, string>)[p.gender]}</td><td>{p.age} years</td><td className="text-slate-600">{p.phone}</td><td className="text-slate-600">{p.city}</td><td><span className="rounded-md bg-rose-50 px-2 py-1 text-xs font-medium text-rose-800">{p.blood_group}</span></td></tr>)}</DataTable><p className="px-5 py-4 text-xs text-slate-600">Showing {rows.length} of {data.patients.length} patients</p>
    </Card>
    {adding && <Modal title="Add a patient" close={() => setAdding(false)}><p className="mb-5 text-sm text-slate-600">Create a patient record in this preview session.</p><form onSubmit={e => {
      e.preventDefault(); const f = new FormData(e.currentTarget); const dob = new Date(String(f.get('dob'))); const now = new Date(); let age = now.getFullYear() - dob.getFullYear(); if (now.getMonth() < dob.getMonth() || (now.getMonth() === dob.getMonth() && now.getDate() < dob.getDate())) age--;
      const name = String(f.get('full_name')).trim();
      data.addPatient({ full_name: name, gender: String(f.get('gender')), age, phone: String(f.get('phone')), city: String(f.get('city')).trim(), blood_group: String(f.get('blood_group')) }); setAdding(false); setSearch(''); setSuccess(`${name} was added. Changes last for this preview session.`);
    }} className="space-y-4">
      <Field label="Full name"><input autoComplete="name" name="full_name" className={inputClass} placeholder="e.g. Olivia Rhye" required pattern=".*\S.*" /></Field>
      <div className="grid grid-cols-2 gap-4"><Field label="Gender"><select name="gender" className={inputClass} required><option value="">Select gender</option><option value="M">Male (M)</option><option value="F">Female (F)</option><option value="O">Other (O)</option></select></Field><Field label="Date of birth"><input name="dob" type="date" required max={new Date().toISOString().slice(0, 10)} min="1900-01-01" className={inputClass} /></Field></div>
      <Field label="Phone number"><input name="phone" type="tel" inputMode="numeric" pattern="[0-9]{10}" title="Enter exactly 10 digits" placeholder="10-digit phone number" required className={inputClass} /></Field>
      <div className="grid grid-cols-2 gap-4"><Field label="City"><input name="city" required pattern=".*\S.*" className={inputClass} placeholder="e.g. New York" /></Field><Field label="Blood group"><select name="blood_group" required className={inputClass}><option value="">Select group</option>{['A+', 'A−', 'B+', 'B−', 'AB+', 'AB−', 'O+', 'O−'].map(b => <option key={b}>{b}</option>)}</select></Field></div>
      <div className="flex justify-end gap-3 border-t border-slate-100 pt-5"><Button type="button" secondary onClick={() => setAdding(false)}>Cancel</Button><Button type="submit"><Icon name="plus" className="h-4 w-4" />Add patient</Button></div>
    </form></Modal>}
  </>;
}

export function Doctors({ data }: { data: MediData }) {
  const [dept, setDept] = useState('All departments');
  const rows = data.doctors.filter(d => dept === 'All departments' || d.dept_name === dept);
  return <>
    <SectionHeading title="Our doctors" description="Meet the specialists behind exceptional patient care."><select aria-label="Filter doctors by department" value={dept} onChange={e => setDept(e.target.value)} className={inputClass}><option>All departments</option>{[...new Set(data.doctors.map(d => d.dept_name))].map(d => <option key={d}>{d}</option>)}</select></SectionHeading>
    <div className="mb-5 text-sm text-slate-600">Showing <span className="font-semibold text-slate-800">{rows.length}</span> doctors</div>
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{rows.map((d, i) => <Card key={d.doctor_id} className="p-6"><div className="mb-5 flex items-start justify-between"><div className={`flex h-16 w-16 items-center justify-center rounded-2xl text-xl font-semibold ${avatarColors[i % avatarColors.length]}`}>{initials(d.doctor_name)}</div><span className="rounded-full bg-teal-50 px-2.5 py-1 text-xs font-medium text-teal-800">Care team</span></div><h2 className="text-lg font-semibold">{d.doctor_name}</h2><p className="mt-1 text-sm text-slate-600">{d.specialization}</p><div className="mt-5 flex items-center gap-2 text-sm text-teal-800"><Icon name="hospital" className="h-4 w-4" />{d.dept_name}</div><div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4"><span className="text-xs text-slate-600">Consultation fee</span><span className="text-lg font-semibold">{money(d.consultation_fee)}<span className="ml-1 text-xs font-normal text-slate-600">/ visit</span></span></div></Card>)}</div>
  </>;
}

export function Appointments({ data }: { data: MediData }) {
  const [status, setStatus] = useState('All statuses');
  const [adding, setAdding] = useState(false);
  const [doctorId, setDoctorId] = useState(String(data.doctors[0].doctor_id));
  const [success, setSuccess] = useState('');
  const rows = data.appointments.filter(a => status === 'All statuses' || a.status === status);
  const doctor = data.doctors.find(d => String(d.doctor_id) === doctorId)!;
  return <>
    <SectionHeading title="Appointments" description="Keep every visit on track, from booking to follow-up."><Button onClick={() => setAdding(true)}><Icon name="plus" className="h-4 w-4" />Book appointment</Button></SectionHeading>
    {success && <p role="status" className="mb-4 rounded-lg bg-teal-50 p-4 text-sm text-teal-800">{success}</p>}
    <Card><div className="flex flex-wrap items-center justify-between gap-4 p-5"><h2 className="font-semibold">All appointments <span className="ml-2 rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-600">{data.appointments.length}</span></h2><select aria-label="Filter by appointment status" value={status} onChange={e => setStatus(e.target.value)} className={`${inputClass} !w-auto`}><option>All statuses</option>{['Scheduled', 'Completed', 'Cancelled', 'No-Show'].map(s => <option key={s}>{s}</option>)}</select></div>
      <DataTable headings={['Patient', 'Doctor', 'Department', 'Date', 'Time', 'Status', 'Bill amount', 'Payment status']} empty={!rows.length}><AppointmentRows rows={rows} data={data} /></DataTable><p className="px-5 py-4 text-xs text-slate-600">Showing {rows.length} of {data.appointments.length} appointments · Status changes are session-only. Payment records remain unchanged.</p>
    </Card>
    {adding && <Modal title="Book an appointment" close={() => setAdding(false)}><form className="space-y-4" onSubmit={e => {
      e.preventDefault(); const f = new FormData(e.currentTarget);
      const date = String(f.get('date')), time = String(f.get('time'));
      if (data.appointments.some(a => a.doctor === doctor.doctor_name && a.appointment_date === date && a.appointment_time === time && a.status !== 'Cancelled')) { setSuccess(''); const el = e.currentTarget.elements.namedItem('time') as HTMLInputElement; el.setCustomValidity('This doctor already has an appointment at this time. Choose another time.'); el.reportValidity(); return; }
      data.addAppointment({ patient: String(f.get('patient')), doctor: doctor.doctor_name, dept_name: doctor.dept_name, appointment_date: date, appointment_time: time, status: 'Scheduled', reason: String(f.get('reason')).trim(), total_amount: doctor.consultation_fee, payment_status: 'Pending' }); setAdding(false); setStatus('All statuses'); setSuccess('Appointment booked for this preview session. No real notifications have been sent.');
    }}>
      <p className="text-sm text-slate-600">Schedule a visit with one of your hospital’s specialists.</p>
      <Field label="Patient"><select name="patient" required className={inputClass}><option value="">Select a patient</option>{data.patients.map(p => <option key={p.patient_id}>{p.full_name}</option>)}</select></Field>
      <Field label="Doctor"><select aria-label="Doctor" value={doctorId} onChange={e => setDoctorId(e.target.value)} className={inputClass}>{data.doctors.map(d => <option value={d.doctor_id} key={d.doctor_id}>{d.doctor_name} · {d.dept_name}</option>)}</select></Field>
      <div className="grid grid-cols-2 gap-4"><Field label="Date"><input name="date" type="date" required min={new Date().toISOString().slice(0, 10)} className={inputClass} /></Field><Field label="Time"><input name="time" type="time" required className={inputClass} onChange={e => e.target.setCustomValidity('')} /></Field></div>
      <Field label="Reason for visit"><textarea name="reason" required minLength={3} className={`${inputClass} min-h-24 py-3`} placeholder="Describe the reason for this appointment..." /></Field>
      <div className="flex items-center justify-between rounded-lg bg-teal-50 p-4 text-sm text-teal-900"><span>Consultation fee</span><span className="font-semibold">{money(doctor.consultation_fee)}</span></div>
      <div className="flex justify-end gap-3 border-t border-slate-100 pt-5"><Button type="button" secondary onClick={() => setAdding(false)}>Cancel</Button><Button type="submit">Book appointment</Button></div>
    </form></Modal>}
  </>;
}

const reportTabs = ['Doctor performance', 'Revenue by department', 'Monthly trend', 'Pending payments', 'Patient age groups', 'Cancellation rate per doctor', 'Doctor ranking inside department'];
export function Reports({ data }: { data: MediData }) {
  const [tab, setTab] = useState(0);
  const r = data.reports;
  const datasets: object[][] = [r.doctorPerformance, r.revenueByDepartment, r.monthlyTrend, r.pendingPayments, r.ageGroups, r.cancellationRate, r.doctorRank];
  return <>
    <SectionHeading title="Reports & insights" description="Turn everyday hospital activity into actionable insights."><Button secondary onClick={() => exportCSV(reportTabs[tab].toLowerCase().replace(/ /g, '-'), datasets[tab])}><Icon name="download" className="h-4 w-4" />Export report</Button></SectionHeading>
    <div role="tablist" aria-label="Report type" className="mb-6 flex flex-wrap gap-2">{reportTabs.map((label, i) => <button role="tab" id={`tab-${i}`} aria-controls={`report-${i}`} aria-selected={tab === i} key={label} onClick={() => setTab(i)} className={`min-h-11 rounded-lg border px-4 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-teal-700 ${tab === i ? 'border-teal-700 bg-teal-700 text-white' : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'}`}>{label}</button>)}</div>
    <div role="tabpanel" id={`report-${tab}`} aria-labelledby={`tab-${tab}`}>
      <Card><div className="p-5"><h2 className="text-lg font-semibold">{reportTabs[tab]}</h2><p className="mt-1 text-sm text-slate-600">{tab === 2 ? 'January – June 2025 · Historical mock activity and current June records' : 'Based on all appointment records in this mock workspace'}</p></div>
        {tab === 0 && <DataTable headings={['Doctor', 'Department', 'Appointments', 'Completed', 'Revenue collected']}>{r.doctorPerformance.map((d, i) => <tr key={d.doctor_name}><td><Person name={d.doctor_name} index={i} /></td><td>{d.dept_name}</td><td>{d.total_appointments}</td><td>{d.completed}</td><td className="font-semibold text-teal-800">{money(d.revenue)}</td></tr>)}</DataTable>}
        {tab === 1 && <div className="mx-auto max-w-4xl px-6 pb-7"><BarChart rows={r.revenueByDepartment.map(d => ({ label: d.dept_name === 'General Medicine' ? 'General Med.' : d.dept_name, value: d.revenue }))} currency /><p className="mt-4 text-center text-sm text-slate-600">Collected revenue · {r.revenueByDepartment.reduce((s, d) => s + d.billed_appointments, 0)} paid appointments</p></div>}
        {tab === 2 && <div className="mx-auto max-w-4xl p-6 pt-2"><LineChart rows={r.monthlyTrend} /></div>}
        {tab === 3 && <><div className="mx-5 mb-5 rounded-lg bg-amber-50 p-4 text-sm text-amber-900">{money(data.stats.revenue_pending)} outstanding across {r.pendingPayments.length} appointments.</div><DataTable headings={['Patient', 'Phone', 'Doctor', 'Appointment date', 'Amount pending']} empty={!r.pendingPayments.length}>{r.pendingPayments.map((p, i) => <tr key={i}><td><Person name={p.full_name} index={i} /></td><td>{p.phone}</td><td>{p.doctor_name}</td><td>{dateLabel(p.appointment_date)}</td><td className="font-semibold">{money(p.total_amount)}</td></tr>)}</DataTable></>}
        {tab === 4 && <div className="mx-auto max-w-md px-8 pb-8"><DonutChart rows={r.ageGroups.map(a => ({ label: a.age_group, value: a.appointments }))} pie /><p className="mt-6 text-center text-sm text-slate-600">Appointment distribution by patient age.</p></div>}
        {tab === 5 && <><p className="px-5 pb-5 text-sm text-slate-600">Lost appointments include cancellations and no-shows.</p><DataTable headings={['Doctor', 'Total appointments', 'Lost appointments', 'Lost rate']}>{r.cancellationRate.map((d, i) => <tr key={d.doctor_name}><td><Person name={d.doctor_name} index={i} /></td><td>{d.total}</td><td>{d.lost}</td><td><span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${d.lost_pct > 25 ? 'bg-rose-50 text-rose-800' : 'bg-teal-50 text-teal-800'}`}>{d.lost_pct}%</span></td></tr>)}</DataTable></>}
        {tab === 6 && <DataTable headings={['Department', 'Doctor', 'Revenue collected', 'Department rank']}>{r.doctorRank.map(d => <tr key={d.doctor_name}><td className="text-slate-600">{d.dept_name}</td><td className="font-medium">{d.doctor_name}</td><td>{money(d.revenue)}</td><td><span className="rounded-md bg-teal-50 px-3 py-1 text-sm font-semibold text-teal-800">#{d.rank_in_dept}</span></td></tr>)}</DataTable>}
      </Card>
    </div>
  </>;
}
