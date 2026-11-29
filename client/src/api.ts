
const BASE = '/api';

async function request<T>(
  path: string,
  options?: RequestInit
): Promise<T> {
  const res = await fetch(BASE + path, {
    headers: { 'Content-Type': 'application/json' },
    ...options
  });

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    throw new Error(data?.error || `Request failed (${res.status})`);
  }

  return data as T;
}

export const api = {
  stats: () => request<any>('/stats'),

  patients: () => request<any[]>('/patients'),

  addPatient: (body: any) =>
    request<any>('/patients', {
      method: 'POST',
      body: JSON.stringify(body)
    }),

  doctors: () => request<any[]>('/doctors'),

  appointments: (status?: string) =>
    request<any[]>(
      '/appointments' +
      (status ? `?status=${encodeURIComponent(status)}` : '')
    ),

  bookAppointment: (body: any) =>
    request<any>('/appointments', {
      method: 'POST',
      body: JSON.stringify(body)
    }),

  setStatus: (id: number, status: string) =>
    request<any>(`/appointments/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status })
    }),

  report: (name: string) =>
    request<any[]>(`/reports/${name}`)
};
