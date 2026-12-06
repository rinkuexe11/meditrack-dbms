import { useCallback, useEffect, useRef, useState } from 'react';
import {
  api,
  type ApiAgeGroup, type ApiAppointment, type ApiCancellation, type ApiDoctor, type ApiDoctorPerformance,
  type ApiDoctorRank, type ApiMonthlyTrend, type ApiPatient, type ApiPendingPayment, type ApiRevenueByDept,
  type ApiStats, type NewAppointmentBody, type NewPatientBody,
} from './api';

/* ---------- Types used by the UI ---------- */
export type Patient = { patient_id: number; full_name: string; gender: string; age: number; phone: string; city: string; blood_group: string };
export type Doctor = { doctor_id: number; doctor_name: string; specialization: string; phone: string; consultation_fee: number; dept_name: string };
export type Status = 'Scheduled' | 'Completed' | 'Cancelled' | 'No-Show';
export type Appointment = {
  appointment_id: number; patient_id: number; doctor_id: number; patient: string; doctor: string; dept_name: string;
  appointment_date: string; appointment_time: string; status: Status; reason: string;
  total_amount: number | null; payment_status: string | null; // null = no bill yet
};
export type Stats = { patients: number; doctors: number; appointments: number; revenue_collected: number; revenue_pending: number };

export type DoctorPerformanceRow = { doctor_name: string; dept_name: string; total_appointments: number; completed: number; revenue: number };
export type RevenueByDepartmentRow = { dept_name: string; billed_appointments: number; revenue: number };
export type MonthlyTrendRow = { month: string; total: number; completed: number; cancelled: number; no_show: number };
export type PendingPaymentRow = { full_name: string; phone: string; doctor_name: string; appointment_date: string; total_amount: number };
export type AgeGroupRow = { age_group: string; appointments: number };
export type CancellationRow = { doctor_name: string; total: number; lost: number; lost_pct: number };
export type DoctorRankRow = { dept_name: string; doctor_name: string; revenue: number; rank_in_dept: number };
export type Reports = {
  doctorPerformance: DoctorPerformanceRow[];
  revenueByDepartment: RevenueByDepartmentRow[];
  monthlyTrend: MonthlyTrendRow[];
  pendingPayments: PendingPaymentRow[];
  ageGroups: AgeGroupRow[];
  cancellationRate: CancellationRow[];
  doctorRank: DoctorRankRow[];
};

/* ---------- Helpers (same exports as before) ---------- */
export const money = (n: number | null | undefined) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n ?? 0);
export const dateLabel = (s: string) =>
  s ? new Date(`${s}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '';
export const initials = (name: string) => name.replace('Dr. ', '').split(' ').map(s => s[0]).slice(0, 2).join('');
export function exportCSV(name: string, rows: object[]) {
  if (!rows.length) return;
  const keys = Object.keys(rows[0]);
  const csv = [keys, ...rows.map(row => keys.map(k => String((row as Record<string, unknown>)[k] ?? '')))].map(row => row.map(v => `"${v.replace(/"/g, '""')}"`).join(',')).join('\n');
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
  const a = document.createElement('a'); a.href = url; a.download = `meditrack-${name}.csv`; a.click(); URL.revokeObjectURL(url);
}

/* ---------- Normalizers: API row -> UI row ---------- */
const num = (v: unknown): number => {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
};
const STATUS_LIST: Status[] = ['Scheduled', 'Completed', 'Cancelled', 'No-Show'];
const toStatus = (s: string): Status => ((STATUS_LIST as string[]).includes(s) ? (s as Status) : 'Scheduled');
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const monthLabel = (ym: string) => {
  const [y, m] = ym.split('-');
  const name = MONTHS[Number(m) - 1];
  return name ? `${name} ${y}` : ym;
};

const toStats = (r: ApiStats): Stats => ({
  patients: num(r.patients), doctors: num(r.doctors), appointments: num(r.appointments),
  revenue_collected: num(r.revenue_collected), revenue_pending: num(r.revenue_pending),
});
const toPatient = (r: ApiPatient): Patient => ({
  patient_id: num(r.patient_id), full_name: r.full_name, gender: r.gender, age: num(r.age),
  phone: r.phone, city: r.city, blood_group: r.blood_group ?? '',
});
const toDoctor = (r: ApiDoctor): Doctor => ({
  doctor_id: num(r.doctor_id), doctor_name: r.doctor_name, specialization: r.specialization,
  phone: r.phone, consultation_fee: num(r.consultation_fee), dept_name: r.dept_name,
});
const toAppointment = (r: ApiAppointment): Appointment => ({
  appointment_id: num(r.appointment_id), patient_id: num(r.patient_id), doctor_id: num(r.doctor_id),
  patient: r.patient, doctor: r.doctor, dept_name: r.dept_name,
  appointment_date: r.appointment_date, appointment_time: String(r.appointment_time ?? '').slice(0, 5), // 10:00:00 -> 10:00
  status: toStatus(r.status), reason: r.reason ?? '',
  total_amount: r.total_amount == null ? null : num(r.total_amount), payment_status: r.payment_status ?? null,
});

const errorText = (e: unknown) => (e instanceof Error ? e.message : 'Something went wrong. Please try again.');

const EMPTY_STATS: Stats = { patients: 0, doctors: 0, appointments: 0, revenue_collected: 0, revenue_pending: 0 };
const EMPTY_REPORTS: Reports = {
  doctorPerformance: [], revenueByDepartment: [], monthlyTrend: [], pendingPayments: [],
  ageGroups: [], cancellationRate: [], doctorRank: [],
};

type ReportKey = keyof Reports;
type Part = 'stats' | 'patients' | 'doctors' | 'appointments' | ReportKey;
const REPORT_PARTS: ReportKey[] = ['doctorPerformance', 'revenueByDepartment', 'monthlyTrend', 'pendingPayments', 'ageGroups', 'cancellationRate', 'doctorRank'];
const ALL_PARTS: Part[] = ['stats', 'patients', 'doctors', 'appointments', ...REPORT_PARTS];
const PATIENT_PARTS: Part[] = ['patients', 'stats', 'ageGroups'];
const APPOINTMENT_PARTS: Part[] = ['appointments', 'stats', ...REPORT_PARTS];

// All loading and mutations are centralized here.
export function useMediData() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [stats, setStats] = useState<Stats>(EMPTY_STATS);
  const [reports, setReports] = useState<Reports>(EMPTY_REPORTS);
  const [refreshing, setRefreshing] = useState(true);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState('');
  const [updatingId, setUpdatingId] = useState<number | null>(null);
  const queue = useRef<Promise<unknown>>(Promise.resolve());

  const fetchPart = useCallback(async (part: Part): Promise<void> => {
    switch (part) {
      case 'stats': setStats(toStats(await api.stats())); return;
      case 'patients': setPatients((await api.patients()).map(toPatient)); return;
      case 'doctors': setDoctors((await api.doctors()).map(toDoctor)); return;
      case 'appointments': setAppointments((await api.appointments()).map(toAppointment)); return;
      case 'doctorPerformance': {
        const rows = await api.report<ApiDoctorPerformance>('doctor-performance');
        setReports(r => ({ ...r, doctorPerformance: rows.map(x => ({ doctor_name: x.doctor_name, dept_name: x.dept_name, total_appointments: num(x.total_appointments), completed: num(x.completed), revenue: num(x.revenue) })) }));
        return;
      }
      case 'revenueByDepartment': {
        const rows = await api.report<ApiRevenueByDept>('revenue-by-department');
        setReports(r => ({ ...r, revenueByDepartment: rows.map(x => ({ dept_name: x.dept_name, billed_appointments: num(x.billed_appointments), revenue: num(x.revenue) })) }));
        return;
      }
      case 'monthlyTrend': {
        const rows = await api.report<ApiMonthlyTrend>('monthly-trend');
        setReports(r => ({ ...r, monthlyTrend: rows.map(x => ({ month: monthLabel(x.month), total: num(x.total), completed: num(x.completed), cancelled: num(x.cancelled), no_show: num(x.no_show) })) }));
        return;
      }
      case 'pendingPayments': {
        const rows = await api.report<ApiPendingPayment>('pending-payments');
        setReports(r => ({ ...r, pendingPayments: rows.map(x => ({ full_name: x.full_name, phone: x.phone, doctor_name: x.doctor_name, appointment_date: x.appointment_date, total_amount: num(x.total_amount) })) }));
        return;
      }
      case 'ageGroups': {
        const rows = await api.report<ApiAgeGroup>('age-groups');
        setReports(r => ({ ...r, ageGroups: rows.map(x => ({ age_group: x.age_group, appointments: num(x.appointments) })) }));
        return;
      }
      case 'cancellationRate': {
        const rows = await api.report<ApiCancellation>('cancellation-rate');
        setReports(r => ({ ...r, cancellationRate: rows.map(x => ({ doctor_name: x.doctor_name, total: num(x.total), lost: num(x.lost), lost_pct: num(x.lost_pct) })) }));
        return;
      }
      case 'doctorRank': {
        const rows = await api.report<ApiDoctorRank>('doctor-rank');
        setReports(r => ({ ...r, doctorRank: rows.map(x => ({ dept_name: x.dept_name, doctor_name: x.doctor_name, revenue: num(x.revenue), rank_in_dept: num(x.rank_in_dept) })) }));
        return;
      }
    }
  }, []);

  // Refreshes run one after another so an older response can never overwrite a newer one.
  // Resolves to '' on success or to an error message.
  const refresh = useCallback((parts: Part[]): Promise<string> => {
    const run = queue.current.then(async () => {
      const results = await Promise.allSettled(parts.map(fetchPart));
      const failed = results.find((r): r is PromiseRejectedResult => r.status === 'rejected');
      const message = failed ? errorText(failed.reason) : '';
      setError(message);
      return message;
    });
    queue.current = run;
    return run;
  }, [fetchPart]);

  const reload = useCallback(async () => {
    setRefreshing(true);
    const message = await refresh(ALL_PARTS);
    if (!message) setLoaded(true);
    setRefreshing(false);
  }, [refresh]);

  useEffect(() => { void reload(); }, [reload]);

  // Mutations: throw if the backend rejects the request (message comes from the backend's `error` field).
  // If the save worked but the follow-up refresh fails, `error` is set and the screen shows a retry banner.
  const addPatient = useCallback(async (body: NewPatientBody) => {
    await api.addPatient(body);
    await refresh(PATIENT_PARTS);
  }, [refresh]);

  const addAppointment = useCallback(async (body: NewAppointmentBody) => {
    await api.bookAppointment(body);
    await refresh(APPOINTMENT_PARTS);
  }, [refresh]);

  const changeStatus = useCallback(async (id: number, status: Status) => {
    setUpdatingId(id);
    try {
      await api.setStatus(id, status);
      await refresh(APPOINTMENT_PARTS);
    } finally {
      setUpdatingId(null);
    }
  }, [refresh]);

  return {
    patients, doctors, appointments, reports, stats,
    loading: refreshing && !loaded, refreshing, loaded, error, updatingId, reload,
    addPatient, addAppointment, changeStatus,
  };
}
export type MediData = ReturnType<typeof useMediData>;