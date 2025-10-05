import axios from 'axios';
import type {
  Job,
  Customer,
  Technician,
  CreateJobInput,
  CreateAppointmentInput,
  CreateInvoiceInput,
  CreatePaymentInput,
} from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Jobs
export const getJobs = async (status?: string) => {
  const params = status ? { status } : {};
  const { data } = await api.get<Job[]>('/jobs', { params });
  return data;
};

export const getJobById = async (id: string) => {
  const { data } = await api.get<Job>(`/jobs/${id}`);
  return data;
};

export const createJob = async (input: CreateJobInput) => {
  const { data } = await api.post<Job>('/jobs', input);
  return data;
};

export const updateJobStatus = async (id: string, status: string) => {
  const { data } = await api.patch<Job>(`/jobs/${id}/status`, { status });
  return data;
};

export const createAppointment = async (jobId: string, input: CreateAppointmentInput) => {
  const { data } = await api.post(`/jobs/${jobId}/appointments`, input);
  return data;
};

export const createInvoice = async (jobId: string, input: CreateInvoiceInput) => {
  const { data } = await api.post(`/jobs/${jobId}/invoice`, input);
  return data;
};

// Customers
export const getCustomers = async () => {
  const { data } = await api.get<Customer[]>('/customers');
  return data;
};

export const createCustomer = async (input: Omit<Customer, 'id' | 'createdAt' | 'updatedAt'>) => {
  const { data } = await api.post<Customer>('/customers', input);
  return data;
};

// Technicians
export const getTechnicians = async () => {
  const { data } = await api.get<Technician[]>('/technicians');
  return data;
};

// Payments
export const createPayment = async (invoiceId: string, input: CreatePaymentInput) => {
  const { data } = await api.post(`/invoices/${invoiceId}/payments`, input);
  return data;
};