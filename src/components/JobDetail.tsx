import { useState } from 'react';
import { format } from 'date-fns';
import { Job } from '../types';
import { useUpdateJobStatus } from '../hooks/useJobs';
import ScheduleModal from './ScheduleModal';
import InvoiceModal from './InvoiceModal';
import PaymentModal from './PaymentModal';
import clsx from 'clsx';

interface JobDetailProps {
  job: Job;
}

function JobDetail({ job }: Readonly<JobDetailProps>) {
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const updateStatus = useUpdateJobStatus();

  const handleMarkDone = () => {
    if (confirm('Mark this job as done?')) {
      updateStatus.mutate({ id: job.id, status: 'Done' });
    }
  };

  const statusColors = {
    New: 'badge-new',
    Scheduled: 'badge-scheduled',
    Done: 'badge-done',
    Invoiced: 'badge-invoiced',
    Paid: 'badge-paid',
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="card">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h2 className="text-2xl font-bold text-gray-900">{job.title}</h2>
              <span className={clsx('badge', statusColors[job.status])}>
                {job.status}
              </span>
            </div>
            <p className="text-gray-600">{job.description}</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 mt-4">
          {job.status === 'New' && (
            <button
              onClick={() => setShowScheduleModal(true)}
              className="btn btn-primary"
            >
              Schedule Technician
            </button>
          )}
          {job.status === 'Scheduled' && (
            <button onClick={handleMarkDone} className="btn btn-primary">
              Mark as Done
            </button>
          )}
          {job.status === 'Done' && (
            <button
              onClick={() => setShowInvoiceModal(true)}
              className="btn btn-primary"
            >
              Create Invoice
            </button>
          )}
          {job.status === 'Invoiced' && job.invoice && (
            <button
              onClick={() => setShowPaymentModal(true)}
              className="btn btn-primary"
            >
              Record Payment
            </button>
          )}
        </div>
      </div>

      {/* Customer Info */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Customer Information</h3>
        <dl className="grid grid-cols-2 gap-4">
          <div>
            <dt className="text-sm text-gray-500">Name</dt>
            <dd className="font-medium">{job.customer.name}</dd>
          </div>
          <div>
            <dt className="text-sm text-gray-500">Phone</dt>
            <dd className="font-medium">{job.customer.phone}</dd>
          </div>
          <div>
            <dt className="text-sm text-gray-500">Email</dt>
            <dd className="font-medium">{job.customer.email}</dd>
          </div>
          <div>
            <dt className="text-sm text-gray-500">Address</dt>
            <dd className="font-medium">{job.customer.address}</dd>
          </div>
        </dl>
      </div>

      {/* Appointment */}
      {job.appointment && (
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Appointment</h3>
          <dl className="grid grid-cols-2 gap-4">
            <div>
              <dt className="text-sm text-gray-500">Technician</dt>
              <dd className="font-medium">{job.appointment.technician.name}</dd>
            </div>
            <div>
              <dt className="text-sm text-gray-500">Scheduled Time</dt>
              <dd className="font-medium">
                {format(new Date(job.appointment.startTime), 'PPp')}
                {' - '}
                {format(new Date(job.appointment.endTime), 'p')}
              </dd>
            </div>
          </dl>
        </div>
      )}

      {/* Invoice */}
      {job.invoice && (
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Invoice</h3>
          
          <div className="space-y-4">
            <div className="border-t border-gray-200 pt-4">
              {job.invoice.lineItems.map((item) => (
                <div key={item.id} className="flex justify-between py-2">
                  <div>
                    <p className="font-medium">{item.description}</p>
                    <p className="text-sm text-gray-500">
                      {item.quantity} × ${item.unitPrice.toFixed(2)}
                    </p>
                  </div>
                  <p className="font-medium">${item.total.toFixed(2)}</p>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-200 pt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Subtotal</span>
                <span className="font-medium">${job.invoice.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Tax</span>
                <span className="font-medium">${job.invoice.tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span>${job.invoice.total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-lg">
                <span className="text-gray-600">Balance Due</span>
                <span className="font-bold text-primary-600">
                  ${job.invoice.balance.toFixed(2)}
                </span>
              </div>
            </div>

            {/* Payments */}
            {job.invoice.payments.length > 0 && (
              <div className="border-t border-gray-200 pt-4">
                <h4 className="font-semibold mb-3">Payments</h4>
                <div className="space-y-2">
                  {job.invoice.payments.map((payment) => (
                    <div key={payment.id} className="flex justify-between text-sm">
                      <div>
                        <span className="font-medium capitalize">{payment.method}</span>
                        <span className="text-gray-500 ml-2">
                          {format(new Date(payment.createdAt), 'MMM d, yyyy')}
                        </span>
                      </div>
                      <span className="font-medium text-green-600">
                        -${payment.amount.toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Activity Timeline */}
      {job.activities && job.activities.length > 0 && (
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Activity Timeline</h3>
          <div className="space-y-4">
            {job.activities.map((activity) => (
              <div key={activity.id} className="flex gap-4">
                <div className="flex-shrink-0 w-2 h-2 bg-primary-500 rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{activity.action}</p>
                  {activity.details && (
                    <p className="text-sm text-gray-600">{activity.details}</p>
                  )}
                  <p className="text-xs text-gray-400 mt-1">
                    {format(new Date(activity.createdAt), 'PPp')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Modals */}
      {showScheduleModal && (
        <ScheduleModal
          jobId={job.id}
          isOpen={showScheduleModal}
          onClose={() => setShowScheduleModal(false)}
        />
      )}

      {showInvoiceModal && (
        <InvoiceModal
          jobId={job.id}
          isOpen={showInvoiceModal}
          onClose={() => setShowInvoiceModal(false)}
        />
      )}

      {showPaymentModal && job.invoice && (
        <PaymentModal
          invoiceId={job.invoice.id}
          balance={job.invoice.balance}
          isOpen={showPaymentModal}
          onClose={() => setShowPaymentModal(false)}
        />
      )}
    </div>
  );
}

export default JobDetail;