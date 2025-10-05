import { useState } from 'react';
import { useJobs } from '../hooks/useJobs';
import JobBoard from '../components/JobBoard';
import CreateJobModal from '../components/CreateJobModal';

function Dashboard() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const { data: jobs, isLoading } = useJobs();

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Jobs Dashboard</h2>
          <p className="text-gray-500 mt-1">Manage your field service jobs</p>
        </div>
        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="btn btn-primary"
        >
          + New Job
        </button>
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      ) : (
        <JobBoard jobs={jobs || []} />
      )}

      {isCreateModalOpen && (
        <CreateJobModal
          isOpen={isCreateModalOpen}
          onClose={() => setIsCreateModalOpen(false)}
        />
      )}
    </div>
  );
}

export default Dashboard;