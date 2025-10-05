import { useState } from 'react';
import { useCreatePayment } from '../hooks/useJobs';
import { useToast } from '../hooks/useToast';
import { handleApiError } from '../utils/errorHandler';
import ErrorAlert from './ui/ErrorAlert';

interface PaymentModalProps {
  invoiceId: string;
  balance: number;
  isOpen: boolean;
  onClose: () => void;
}

function PaymentModal({ invoiceId, balance, isOpen, onClose }: Readonly<PaymentModalProps>) {
  const [amount, setAmount] = useState(balance);
  const [method, setMethod] = useState<'card' | 'cash' | 'check'>('card');
  const [error, setError] = useState<string | null>(null);

  const createPayment = useCreatePayment();
  const toast = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Client-side validation
    if (amount <= 0) {
      setError('Payment amount must be greater than zero');
      return;
    }

    if (amount > balance) {
      setError(`Payment amount cannot exceed balance of $${balance.toFixed(2)}`);
      return;
    }

    try {
      await createPayment.mutateAsync({
        invoiceId,
        input: {
          amount,
          method,
        },
      });
      
      const isFullPayment = amount === balance;
      toast.success(
        isFullPayment 
          ? 'Payment recorded! Invoice paid in full.' 
          : `Payment of $${amount.toFixed(2)} recorded successfully.`
      );
      onClose();
    } catch (err) {
      const appError = handleApiError(err);
      setError(appError.message);
      toast.error('Failed to record payment');
    }
  };

  if (!isOpen) return null;

  const remainingBalance = balance - amount;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">Record Payment</h2>

        {error && (
          <ErrorAlert 
            title="Payment Error"
            message={error} 
            onDismiss={() => setError(null)}
          />
        )}

        <div className="bg-gray-100 rounded-lg p-4 mb-4 mt-4">
          <p className="text-sm text-gray-600">Current Balance</p>
          <p className="text-2xl font-bold text-primary-600">
            ${balance.toFixed(2)}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">Payment Amount</label>
            <div className="relative">
              <span className="absolute left-3 top-2 text-gray-500">$</span>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
                className="input pl-7"
                step="0.01"
                min="0.01"
                max={balance}
                required
                disabled={createPayment.isPending}
              />
            </div>
            {amount > 0 && amount <= balance && (
              <p className="text-sm text-gray-600 mt-1">
                Remaining balance: ${remainingBalance.toFixed(2)}
              </p>
            )}
            {amount > balance && (
              <p className="text-sm text-red-600 mt-1">
                Amount exceeds balance
              </p>
            )}
          </div>

          <div>
            <label className="label">Payment Method</label>
            <select
              value={method}
              onChange={(e) => setMethod(e.target.value as any)}
              className="input"
              required
              disabled={createPayment.isPending}
            >
              <option value="card">Credit/Debit Card</option>
              <option value="cash">Cash</option>
              <option value="check">Check</option>
            </select>
          </div>

          <div className="flex gap-2 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="btn btn-secondary flex-1"
              disabled={createPayment.isPending}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={createPayment.isPending || amount > balance || amount <= 0}
              className="btn btn-primary flex-1"
            >
              {createPayment.isPending ? 'Processing...' : 'Record Payment'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default PaymentModal;