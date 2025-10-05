import { Job } from '../types';
import JobCard from './JobCard';

interface JobBoardProps {
  jobs: Job[];
}

const statuses = ['New', 'Scheduled', 'Done', 'Invoiced', 'Paid'] as const;

function JobBoard({ jobs }: JobBoardProps) {
  const jobsByStatus = statuses.reduce((acc, status) => {
    acc[status] = jobs.filter((job) => job.status === status);
    return acc;
  }, {} as Record<string, Job[]>);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
      {statuses.map((status) => (
        <div key={status} className="bg-gray-100 rounded-lg p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">{status}</h3>
            <span className="bg-gray-200 text-gray-700 px-2 py-1 rounded-full text-xs font-medium">
              {jobsByStatus[status].length}
            </span>
          </div>
          <div className="space-y-3">
            {jobsByStatus[status].map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
            {jobsByStatus[status].length === 0 && (
              <p className="text-gray-400 text-sm text-center py-4">No jobs</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default JobBoard;