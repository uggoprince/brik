import { Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import JobDetailPage from './pages/JobDetailPage';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 w-full">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-gray-900">Brik CRM</h1>
          <p className="text-sm text-gray-500">Field Service Management</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/jobs/:id" element={<JobDetailPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;