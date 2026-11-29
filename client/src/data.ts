import { useMemo, useState } from 'react';

export type Patient = { patient_id: number; full_name: string; gender: string; age: number; phone: string; city: string; blood_group: string };
export type Doctor = { doctor_id: number; doctor_name: string; specialization: string; phone: string; consultation_fee: number; dept_name: string };
export type Status = 'Scheduled' | 'Completed' | 'Cancelled' | 'No-Show';
export type Appointment = { appointment_id: number; patient: string; doctor: string; dept_name: string; appointment_date: string; appointment_time: string; status: Status; reason: string; total_amount: number; payment_status: string };
const patientNames = ['Olivia Rhye', 'Phoenix Baker', 'Lana Steiner', 'Demi Wilkinson', 'Drew Cano', 'Natali Craig', 'Orlando Diggs', 'Andi Lane', 'Kate Morrison', 'Alex Morgan', 'Priya Patel', 'James Wilson', 'Sofia Chen', 'Noah Williams', 'Maya Johnson'];
const patients: Patient[] = patientNames.map((full_name, i) => ({
  patient_id: i + 1, full_name, gender: i % 3 === 0 ? 'M' : 'F', age: [28, 35, 42, 26, 54, 31, 67, 19, 46, 38, 24, 72, 12, 8, 59][i],
  phone: `202555${String(1000 + i)}`, city: ['New York', 'Brooklyn', 'Queens', 'New York', 'Jersey City'][i % 5], blood_group: ['O+', 'A+', 'B+', 'AB+', 'O−'][i % 5],
}));
const doctorRecords = [
  ['Sarah Mitchell', 'Cardiologist', 'Cardiology', 180],
  ['James Anderson', 'Neurologist', 'Neurology', 200],
  ['Emily Carter', 'Pediatrician', 'Pediatrics', 120],
  ['Michael Chen', 'Orthopedic surgeon', 'Orthopedics', 160],
  ['Rachel Green', 'Dermatologist', 'Dermatology', 140],
  ['David Thompson', 'General physician', 'General Medicine', 100],
  ['Amelia Brooks', 'Cardiologist', 'Cardiology', 170],
  ['Daniel Lee', 'Pediatrician', 'Pediatrics', 110],
] as const;
const doctors: Doctor[] = doctorRecords.map(([doctor_name, specialization, dept_name, consultation_fee], i) => ({ doctor_id: i + 1, doctor_name: `Dr. ${doctor_name}`, specialization, dept_name, consultation_fee, phone: `202555${2000 + i}` }));
const statuses: Status[] = ['Completed', 'Completed', 'Scheduled', 'Completed', 'Cancelled', 'Scheduled', 'Completed', 'No-Show', 'Completed', 'Scheduled'];
const appointments: Appointment[] = Array.from({ length: 30 }, (_, i) => {
  const doctor = doctors[i % 8];
  const status = statuses[i % 10];
  return { appointment_id: i + 1, patient: patients[i % 15].full_name, doctor: doctor.doctor_name, dept_name: doctor.dept_name, appointment_date: `2025-06-${String(18 - Math.floor(i / 5)).padStart(2, '0')}`, appointment_time: `${String(9 + Math.floor(i % 8)).padStart(2, '0')}:${i % 2 ? '30' : '00'}`, status, reason: ['Routine checkup', 'Follow-up consultation', 'Initial consultation'][i % 3], total_amount: doctor.consultation_fee, payment_status: status === 'Completed' ? 'Paid' : status === 'Cancelled' ? 'Refunded' : 'Pending' };
});
export const monthData = [
  { month: 'Jan', total: 18, completed: 12, cancelled: 2, no_show: 1 },
  { month: 'Feb', total: 24, completed: 17, cancelled: 3, no_show: 1 },
  { month: 'Mar', total: 21, completed: 14, cancelled: 2, no_show: 2 },
  { month: 'Apr', total: 28, completed: 20, cancelled: 3, no_show: 1 },
  { month: 'May', total: 25, completed: 18, cancelled: 2, no_show: 2 },
];
export const money = (n: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);
export const dateLabel = (s: string) => new Date(`${s}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
export const initials = (name: string) => name.replace('Dr. ', '').split(' ').map(s => s[0]).slice(0, 2).join('');
export function exportCSV(name: string, rows: object[]) {
  if (!rows.length) return;
  const keys = Object.keys(rows[0]);
  const csv = [keys, ...rows.map(row => keys.map(k => String((row as Record<string, unknown>)[k] ?? '')))].map(row => row.map(v => `"${v.replace(/"/g, '""')}"`).join(',')).join('\n');
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
  const a = document.createElement('a'); a.href = url; a.download = `meditrack-${name}.csv`; a.click(); URL.revokeObjectURL(url);
}

// All mock loading and mutations are centralized here. Replace this hook with API queries later.
export function useMediData() {
  const [patientData, setPatients] = useState(patients);
  const [appointmentData, setAppointments] = useState(appointments);
  const reports = useMemo(() => {
    const doctorPerformance = doctors.map(d => {
      const rows = appointmentData.filter(a => a.doctor === d.doctor_name);
      return { doctor_name: d.doctor_name, dept_name: d.dept_name, total_appointments: rows.length, completed: rows.filter(a => a.status === 'Completed').length, revenue: rows.filter(a => a.payment_status === 'Paid').reduce((s, a) => s + a.total_amount, 0) };
    });
    return {
      doctorPerformance,
      revenueByDepartment: [...new Set(doctors.map(d => d.dept_name))].map(dept_name => {
        const rows = appointmentData.filter(a => a.dept_name === dept_name && a.payment_status === 'Paid');
        return { dept_name, billed_appointments: rows.length, revenue: rows.reduce((s, a) => s + a.total_amount, 0) };
      }),
      monthlyTrend: [...monthData, { month: 'Jun', total: appointmentData.length, completed: appointmentData.filter(a => a.status === 'Completed').length, cancelled: appointmentData.filter(a => a.status === 'Cancelled').length, no_show: appointmentData.filter(a => a.status === 'No-Show').length }],
      pendingPayments: appointmentData.filter(a => a.payment_status === 'Pending').map(a => ({ full_name: a.patient, phone: patientData.find(p => p.full_name === a.patient)?.phone ?? '', doctor_name: a.doctor, appointment_date: a.appointment_date, total_amount: a.total_amount })),
      ageGroups: [{ age_group: 'Under 18', min: 0, max: 17 }, { age_group: '18–30', min: 18, max: 30 }, { age_group: '31–45', min: 31, max: 45 }, { age_group: '46–60', min: 46, max: 60 }, { age_group: '60+', min: 61, max: 150 }].map(g => ({ age_group: g.age_group, appointments: appointmentData.filter(a => { const p = patientData.find(p => p.full_name === a.patient); return p && p.age >= g.min && p.age <= g.max; }).length })),
      cancellationRate: doctors.map(d => {
        const rows = appointmentData.filter(a => a.doctor === d.doctor_name);
        const lost = rows.filter(a => a.status === 'Cancelled' || a.status === 'No-Show').length;
        return { doctor_name: d.doctor_name, total: rows.length, lost, lost_pct: rows.length ? Math.round(lost / rows.length * 100) : 0 };
      }),
      doctorRank: doctorPerformance.map(d => ({ dept_name: d.dept_name, doctor_name: d.doctor_name, revenue: d.revenue, rank_in_dept: 1 + doctorPerformance.filter(o => o.dept_name === d.dept_name && o.revenue > d.revenue).length })).sort((a, b) => a.dept_name.localeCompare(b.dept_name) || a.rank_in_dept - b.rank_in_dept),
    };
  }, [patientData, appointmentData]);
  return {
    patients: patientData, doctors, appointments: appointmentData, reports,
    stats: { patients: patientData.length, doctors: doctors.length, appointments: appointmentData.length, revenue_collected: appointmentData.filter(a => a.payment_status === 'Paid').reduce((s, a) => s + a.total_amount, 0), revenue_pending: appointmentData.filter(a => a.payment_status === 'Pending').reduce((s, a) => s + a.total_amount, 0) },
    addPatient: (p: Omit<Patient, 'patient_id'>) => setPatients(prev => [...prev, { ...p, patient_id: Math.max(...prev.map(p => p.patient_id)) + 1 }]),
    addAppointment: (a: Omit<Appointment, 'appointment_id'>) => setAppointments(prev => [{ ...a, appointment_id: Math.max(...prev.map(a => a.appointment_id)) + 1 }, ...prev]),
    changeStatus: (id: number, status: Status) => setAppointments(prev => prev.map(a => a.appointment_id === id ? { ...a, status } : a)),
  };
}
export type MediData = ReturnType<typeof useMediData>;
