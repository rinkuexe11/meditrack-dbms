const BASE = '/api';

type Num = number | string; // MySQL DECIMAL values can arrive as strings

export class ApiError extends Error {
  status: number;
  constructor(message: string, status = 0) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

const UNREACHABLE =
  'Cannot reach the MediTrack server. Make sure the backend is running on port 5001 and MySQL is connected.';

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  let res: Response;
  try {
    res = await fetch(BASE + path, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers as Record<string, string> | undefined),
      },
    });
  } catch {
    throw new ApiError(UNREACHABLE);
  }

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    const message = data && typeof data.error === 'string' ? data.error : null;
    if (message) throw new ApiError(message, res.status);
    // The Vite proxy answers with an empty 5xx when the backend is down
    if (res.status >= 500) throw new ApiError(UNREACHABLE, res.status);
    throw new ApiError(`Request failed (${res.status})`, res.status);
  }

  return data as T;
}

/* ---------- Raw shapes returned by the Express backend ---------- */
export type ApiStats = {
  patients: Num; doctors: Num; appointments: Num; revenue_collected: Num; revenue_pending: Num;
};
export type ApiPatient = {
  patient_id: number; full_name: string; gender: string; date_of_birth: string;
  age: Num; phone: string; city: string; blood_group: string | null;
};
export type ApiDoctor = {
  doctor_id: number; doctor_name: string; specialization: string; phone: string;
  consultation_fee: Num; dept_name: string;
};
export type ApiAppointment = {
  appointment_id: number; patient_id: number; patient: string; doctor_id: number; doctor: string;
  dept_name: string; appointment_date: string; appointment_time: string; status: string;
  reason: string | null; total_amount: Num | null; payment_status: string | null;
};

export type NewPatientBody = {
  full_name: string; gender: string; date_of_birth: string; phone: string; city: string; blood_group?: string;
};
export type NewAppointmentBody = {
  patient_id: number; doctor_id: number; appointment_date: string; appointment_time: string; reason?: string;
};

export type ApiDoctorPerformance = { doctor_name: string; dept_name: string; total_appointments: Num; completed: Num | null; revenue: Num };
export type ApiRevenueByDept = { dept_name: string; billed_appointments: Num; revenue: Num };
export type ApiMonthlyTrend = { month: string; total: Num; completed: Num | null; cancelled: Num | null; no_show: Num | null };
export type ApiPendingPayment = { full_name: string; phone: string; doctor_name: string; appointment_date: string; total_amount: Num };
export type ApiAgeGroup = { age_group: string; appointments: Num };
export type ApiCancellation = { doctor_name: string; total: Num; lost: Num | null; lost_pct: Num | null };
export type ApiDoctorRank = { dept_name: string; doctor_name: string; revenue: Num; rank_in_dept: Num };

export type ReportName =
  | 'doctor-performance'
  | 'revenue-by-department'
  | 'monthly-trend'
  | 'pending-payments'
  | 'age-groups'
  | 'cancellation-rate'
  | 'doctor-rank';

export const api = {
  stats: () => request<ApiStats>('/stats'),

  patients: () => request<ApiPatient[]>('/patients'),

  addPatient: (body: NewPatientBody) =>
    request<{ patient_id: number }>('/patients', {
      method: 'POST',
      body: JSON.stringify(body),
    }),

  doctors: () => request<ApiDoctor[]>('/doctors'),

  appointments: (status?: string) =>
    request<ApiAppointment[]>(
      '/appointments' + (status ? `?status=${encodeURIComponent(status)}` : '')
    ),

  bookAppointment: (body: NewAppointmentBody) =>
    request<{ appointment_id: number }>('/appointments', {
      method: 'POST',
      body: JSON.stringify(body),
    }),

  setStatus: (id: number, status: string) =>
    request<{ appointment_id: number; status: string }>(`/appointments/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),

  report: <T = Record<string, unknown>>(name: ReportName) => request<T[]>(`/reports/${name}`),
};