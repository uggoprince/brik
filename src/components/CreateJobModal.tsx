import { useState } from 'react';
import { useCreateJob, useCustomers } from '../hooks/useJobs';
import { useToast } from '../hooks/useToast';
import { handleApiError, isValidationError } from '../utils/errorHandler';
import ErrorAlert from './ui/ErrorAlert';

interface CreateJobModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function CreateJobModal({ isOpen, onClose }: CreateJobModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [customerId, setCustomerId] = useState('');
  const [error, setError] = useState<string | null>(null);
  
  const { data: customers, isLoading: loadingCustomers } = useCustomers();
  const createJob = useCreateJob();
  const toast = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    
    try {
      await createJob.mutateAsync({
        title,
        description,
        customerId,
      });
      
      toast.success('Job created successfully!');
      onClose();
    } catch (err) {
      const appError = handleApiError(err);
      
      if (isValidationError(err)) {
        setError('Please check all fields are filled correctly.');
      } else {
        setError(appError.message);
      }
      
      toast.error('Failed to create job');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">Create New Job</h2>
        
        {error && (
          <ErrorAlert 
            message={error} 
            onDismiss={() => setError(null)}
          />
        )}
        
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div>
            <label className="label">Job Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="input"
              required
              disabled={createJob.isPending}
            />
          </div>

          <div>
            <label className="label">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="input"
              rows={3}
              required
              disabled={createJob.isPending}
            />
          </div>

          <div>
            <label className="label">Customer</label>
            <select
              value={customerId}
              onChange={(e) => setCustomerId(e.target.value)}
              className="input"
              required
              disabled={createJob.isPending || loadingCustomers}
            >
              <option value="">Select a customer</option>
              {customers?.map((customer) => (
                <option key={customer.id} value={customer.id}>
                  {customer.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex gap-2 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="btn btn-secondary flex-1"
              disabled={createJob.isPending}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={createJob.isPending}
              className="btn btn-primary flex-1"
            >
              {createJob.isPending ? 'Creating...' : 'Create Job'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateJobModal;