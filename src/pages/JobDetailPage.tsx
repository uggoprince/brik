import { useParams, useNavigate } from 'react-router-dom';
import { useJob } from '../hooks/useJobs';
// import JobDetail from '../components/JobDetail';

function JobDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: job, isLoading } = useJob(id!);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Job not found</p>
        <button onClick={() => navigate('/')} className="btn btn-primary mt-4">
          Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div>
      <button
        onClick={() => navigate('/')}
        className="mb-4 text-primary-600 hover:text-primary-700 font-medium"
      >
        ← Back to Dashboard
      </button>
      {/* <JobDetail job={job} /> */}
    </div>
  );
}

export default JobDetailPage;