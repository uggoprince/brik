import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { Job } from '../types';
import clsx from 'clsx';

interface JobCardProps {
  job: Job;
}

function JobCard({ job }: JobCardProps) {
  const navigate = useNavigate();

  const statusColors = {
    New: 'badge-new',
    Scheduled: 'badge-scheduled',
    Done: 'badge-done',
    Invoiced: 'badge-invoiced',
    Paid: 'badge-paid',
  };

  return (
    <div
      onClick={() => navigate(`/jobs/${job.id}`)}
      className="card cursor-pointer hover:shadow-md transition-shadow p-4"
    >
      <div className="flex items-start justify-between mb-2">
        <h4 className="font-semibold text-gray-900 text-sm">{job.title}</h4>
        <span className={clsx('badge', statusColors[job.status])}>
          {job.status}
        </span>
      </div>
      
      <p className="text-xs text-gray-600 mb-3 line-clamp-2">{job.description}</p>
      
      <div className="space-y-1">
        <p className="text-xs text-gray-500">
          <span className="font-medium">Customer:</span> {job.customer.name}
        </p>
        {job.appointment && (
          <p className="text-xs text-gray-500">
            <span className="font-medium">Tech:</span> {job.appointment.technician.name}
          </p>
        )}
        <p className="text-xs text-gray-400">
          {format(new Date(job.createdAt), 'MMM d, yyyy')}
        </p>
      </div>
    </div>
  );
}

export default JobCard;