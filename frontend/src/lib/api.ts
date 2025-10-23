// Lightweight API client for the frontend to talk to the backend
// Handles base URL, Authorization header, JSON parsing, and error shaping

export type Role = 'admin' | 'guest' | 'student';

const API_BASE = (import.meta as any).env?.VITE_API_URL || 'http://localhost:4000/api';

let authToken: string | null = null;

export function setAuthToken(token: string | null) {
  authToken = token;
}

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

async function request<T>(path: string, options: { method?: HttpMethod; body?: any; headers?: Record<string,string> } = {}): Promise<T> {
  const { method = 'GET', body, headers = {} } = options;
  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
      ...headers,
    },
    credentials: 'include', // send cookies for session-based auth
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  const isJson = (res.headers.get('content-type') || '').includes('application/json');
  const data = isJson ? await res.json() : (await res.text() as any);
  if (!res.ok) {
    const message = (data && (data.message || data.error)) || `Request failed (${res.status})`;
    throw Object.assign(new Error(message), { status: res.status, data });
  }
  return data as T;
}

// Auth APIs
export interface LoginResponse {
  token: string;
  user: { id: string; username: string; role: Role; name: string; studentId?: string };
}

export const authApi = {
  async login(username: string, password: string) {
    return request<LoginResponse>('/auth/login', { method: 'POST', body: { username, password } });
  },
  async sessionLogin(username: string, password: string) {
    return request<{ user: { id: string; username: string; role: Role; name: string; studentId?: string } }>(
      '/auth/session-login', { method: 'POST', body: { username, password } }
    );
  },
  async sessionMe() {
    return request<{ id: string; username: string; role: Role; name: string; studentId?: string }>(
      '/auth/session-me'
    );
  },
  async me() {
    return request('/auth/me');
  },
  async logout() {
    return request<{ success: boolean }>('/auth/logout', { method: 'POST' });
  }
};

// Students APIs
export interface StudentDTO {
  _id: string;
  studentId: string;
  name: string;
  email?: string;
  phone?: string;
  trade?: { _id: string; name: string; code?: string } | string | null;
  academicYear: string;
  enrollmentDate?: string;
  status: 'Active' | 'Graduated' | 'Suspended';
  address?: string;
  dateOfBirth?: string;
  guardian?: string;
  guardianPhone?: string;
  fees?: number;
  feesPaid?: number;
}

export const studentsApi = {
  async list(params: { q?: string; page?: number; limit?: number; trade?: string; status?: string; year?: string } = {}) {
    const qs = new URLSearchParams();
    if (params.q) qs.set('q', params.q);
    if (params.page) qs.set('page', String(params.page));
    if (params.limit) qs.set('limit', String(params.limit));
    if (params.trade) qs.set('trade', params.trade);
    if (params.status) qs.set('status', params.status);
    if (params.year) qs.set('year', params.year);
    const query = qs.toString();
    return request<{ items: StudentDTO[]; total: number; page: number; pages: number }>(`/students${query ? `?${query}` : ''}`);
  },
  async me() {
    return request<StudentDTO>(`/students/me`);
  },
  async updateMe(body: Partial<StudentDTO>) {
    return request<StudentDTO>(`/students/me`, { method: 'PUT', body });
  },
  async create(body: Partial<StudentDTO> & { academicYear: string; name: string }) {
    return request<StudentDTO>(`/students`, { method: 'POST', body });
  },
  async delete(id: string) {
    return request<{ success: boolean }>(`/students/${id}`, { method: 'DELETE' });
  },
  async update(id: string, body: Partial<StudentDTO>) {
    return request<StudentDTO>(`/students/${id}`, { method: 'PUT', body });
  },
};

// Invoices APIs
export interface InvoiceDTO {
  _id: string;
  invoiceNumber: string;
  student: StudentDTO | string;
  trade?: { _id: string; name: string } | string | null;
  academicYear: string;
  issueDate: string;
  dueDate?: string;
  amount: number;
  paidAmount: number;
  status: 'Paid' | 'Pending' | 'Overdue' | 'Partial';
  paymentMethod?: string;
  description?: string;
}

export const invoicesApi = {
  async list(params: { q?: string; studentId?: string } = {}) {
    const qs = new URLSearchParams();
    if (params.q) qs.set('q', params.q);
    if (params.studentId) qs.set('studentId', params.studentId);
    const query = qs.toString();
    return request<InvoiceDTO[]>(`/invoices${query ? `?${query}` : ''}`);
  },
  async create(body: { student: string; academicYear: string; amount: number; dueDate?: string; description?: string; trade?: string }) {
    return request<InvoiceDTO>(`/invoices`, { method: 'POST', body });
  },
  async delete(id: string) {
    return request<{ success: boolean }>(`/invoices/${id}`, { method: 'DELETE' });
  },
  async update(id: string, body: Partial<InvoiceDTO>) {
    return request<InvoiceDTO>(`/invoices/${id}`, { method: 'PUT', body });
  },
};

// Trades APIs
export interface TradeDTO { _id: string; name: string; code?: string; status?: string; }
export const tradesApi = {
  async list(params: { q?: string } = {}) {
    const qs = new URLSearchParams();
    if (params.q) qs.set('q', params.q);
    const query = qs.toString();
    return request<TradeDTO[]>(`/trades${query ? `?${query}` : ''}`);
  },
  async create(body: { name: string; code: string; duration?: string; capacity?: number; enrolled?: number; fees?: number; status?: string; description?: string; }) {
    return request<TradeDTO>(`/trades`, { method: 'POST', body });
  },
  async update(id: string, body: Partial<{ name: string; code: string; duration: string; capacity: number; enrolled: number; fees: number; status: string; description: string; }>) {
    return request<TradeDTO>(`/trades/${id}`, { method: 'PUT', body });
  },
  async delete(id: string) { return request<{ success: boolean }>(`/trades/${id}`, { method: 'DELETE' }); },
};

// Stats APIs
export const statsApi = {
  async admin() { return request<{ totalStudents: number; activeTrades: number; invoicesThisMonth: number; feesToday: number }>(`/stats/admin`); },
  async guest() { return request<{ totalStudents: number; activeTrades: number; invoicesThisMonth: number; feesToday: number }>(`/stats/guest`); },
  async student(id: string) { return request<{ totalFees: number; paidFees: number; pendingFees: number; student: StudentDTO }>(`/stats/student/${id}`); },
  async revenueByTrade() { return request<Array<{ name: string; value: number }>>(`/stats/revenue-by-trade`); },
  async enrollmentTrend() { return request<Array<{ month: string; students: number }>>(`/stats/student-enrollment-trend`); },
  // Reports
  async reportsEnrollmentTrend() {
    return request<Array<{ month: string; trade: string; students: number }>>(`/stats/reports/enrollment-trend`);
  },
  async reportsRevenueVsTarget() {
    return request<Array<{ month: string; revenue: number; target: number }>>(`/stats/reports/revenue-vs-target`);
  },
  async reportsTradeDistribution() {
    return request<Array<{ name: string; students: number; value: number }>>(`/stats/reports/trade-distribution`);
  },
  async reportsFeeCollectionByTrade() {
    return request<Array<{ trade: string; collected: number; pending: number }>>(`/stats/reports/fee-collection-by-trade`);
  },
};

// Fees APIs
export interface FeeStructureDTO {
  _id: string;
  trade: TradeDTO | string;
  academicYear: string;
  tuitionFee: number;
  labFee: number;
  examFee: number;
  libraryFee: number;
  otherFees: number;
  totalFees: number;
  installments: number;
  status: 'Active' | 'Inactive';
  description?: string;
}

export const feesApi = {
  async list(params: { trade?: string; year?: string } = {}) {
    const qs = new URLSearchParams();
    if (params.trade) qs.set('trade', params.trade);
    if (params.year) qs.set('year', params.year);
    const query = qs.toString();
    return request<FeeStructureDTO[]>(`/fees/structures${query ? `?${query}` : ''}`);
  },
  async create(body: { trade: string; academicYear: string; tuitionFee?: number; labFee?: number; examFee?: number; libraryFee?: number; otherFees?: number; installments?: number; status?: 'Active'|'Inactive'; description?: string; }) {
    return request<FeeStructureDTO>(`/fees/structures`, { method: 'POST', body });
  },
  async update(id: string, body: Partial<FeeStructureDTO>) {
    return request<FeeStructureDTO>(`/fees/structures/${id}`, { method: 'PUT', body });
  },
  async delete(id: string) { return request<{ success: boolean }>(`/fees/structures/${id}`, { method: 'DELETE' }); },
};

export const api = { request, setAuthToken, auth: authApi, students: studentsApi, invoices: invoicesApi, trades: tradesApi, fees: feesApi, stats: statsApi };
