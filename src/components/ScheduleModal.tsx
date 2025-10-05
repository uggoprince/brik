import { useState } from 'react';
import { useCreateAppointment, useTechnicians } from '../hooks/useJobs';
import { useToast } from '../hooks/useToast';
import { handleApiError, isConflictError } from '../utils/errorHandler';
import { format, addDays } from 'date-fns';
import ErrorAlert from './ui/ErrorAlert';

interface ScheduleModalProps {
  jobId: string;
  isOpen: boolean;
  onClose: () => void;
}

function ScheduleModal({ jobId, isOpen, onClose }: Readonly<ScheduleModalProps>) {
  const tomorrow = addDays(new Date(), 1);
  const [technicianId, setTechnicianId] = useState('');
  const [date, setDate] = useState(format(tomorrow, 'yyyy-MM-dd'));
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('11:00');
  const [error, setError] = useState<string | null>(null);

  const { data: technicians } = useTechnicians();
  const createAppointment = useCreateAppointment();
  const toast = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validate times
    if (endTime <= startTime) {
      setError('End time must be after start time');
      return;
    }

    const startDateTime = new Date(`${date}T${startTime}:00`);
    const endDateTime = new Date(`${date}T${endTime}:00`);

    // Check if date is in the past
    if (startDateTime < new Date()) {
      setError('Cannot schedule appointments in the past');
      return;
    }

    try {
      await createAppointment.mutateAsync({
        jobId,
        input: {
          technicianId,
          startTime: startDateTime.toISOString(),
          endTime: endDateTime.toISOString(),
        },
      });
      
      toast.success('Appointment scheduled successfully!');
      onClose();
    } catch (err) {
      const appError = handleApiError(err);
      
      if (isConflictError(err)) {
        // Extract technician name for better error message
        const tech = technicians?.find(t => t.id === technicianId);
        setError(
          `Scheduling conflict: ${tech?.name || 'This technician'} already has an appointment during this time. Please choose a different time slot.`
        );
        toast.error('Scheduling conflict detected');
      } else {
        setError(appError.message);
        toast.error('Failed to schedule appointment');
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">Schedule Technician</h2>

        {error && (
          <ErrorAlert 
            title="Scheduling Error"
            message={error} 
            onDismiss={() => setError(null)}
          />
        )}

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div>
            <label className="label">Technician</label>
            <select
              value={technicianId}
              onChange={(e) => setTechnicianId(e.target.value)}
              className="input"
              required
              disabled={createAppointment.isPending}
            >
              <option value="">Select a technician</option>
              {technicians?.map((tech) => (
                <option key={tech.id} value={tech.id}>
                  {tech.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="label">Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="input"
              required
              min={format(new Date(), 'yyyy-MM-dd')}
              disabled={createAppointment.isPending}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Start Time</label>
              <input
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="input"
                required
                disabled={createAppointment.isPending}
              />
            </div>

            <div>
              <label className="label">End Time</label>
              <input
                type="time"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className="input"
                required
                disabled={createAppointment.isPending}
              />
            </div>
          </div>

          {endTime <= startTime && startTime && endTime && (
            <p className="text-sm text-red-600">
              End time must be after start time
            </p>
          )}

          <div className="flex gap-2 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="btn btn-secondary flex-1"
              disabled={createAppointment.isPending}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={createAppointment.isPending}
              className="btn btn-primary flex-1"
            >
              {createAppointment.isPending ? 'Scheduling...' : 'Schedule'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ScheduleModal;