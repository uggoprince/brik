export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  createdAt: string;
  updatedAt: string;
}

export interface Technician {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}

export interface Job {
  id: string;
  title: string;
  description: string;
  status: 'New' | 'Scheduled' | 'Done' | 'Invoiced' | 'Paid';
  customerId: string;
  customer: Customer;
  createdAt: string;
  updatedAt: string;
  appointment?: Appointment;
  invoice?: Invoice;
  activities?: JobActivity[];
}

export interface Appointment {
  id: string;
  jobId: string;
  technicianId: string;
  technician: Technician;
  startTime: string;
  endTime: string;
  createdAt: string;
  updatedAt: string;
}

export interface Invoice {
  id: string;
  jobId: string;
  subtotal: number;
  tax: number;
  total: number;
  balance: number;
  createdAt: string;
  updatedAt: string;
  lineItems: LineItem[];
  payments: Payment[];
}

export interface LineItem {
  id: string;
  invoiceId: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Payment {
  id: string;
  invoiceId: string;
  amount: number;
  method: 'card' | 'cash' | 'check';
  createdAt: string;
}

export interface JobActivity {
  id: string;
  jobId: string;
  action: string;
  details: string | null;
  createdAt: string;
}

export interface CreateJobInput {
  title: string;
  description: string;
  customerId: string;
}

export interface CreateAppointmentInput {
  technicianId: string;
  startTime: string;
  endTime: string;
}

export interface CreateInvoiceInput {
  lineItems: {
    description: string;
    quantity: number;
    unitPrice: number;
  }[];
  taxRate?: number;
}

export interface CreatePaymentInput {
  amount: number;
  method: 'card' | 'cash' | 'check';
}