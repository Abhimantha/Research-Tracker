import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout';
import StatCard from '../../components/StatCard';
import Loading from '../../components/Loading';
import { FiFolder, FiCheckSquare, FiFile, FiClock, FiUsers } from 'react-icons/fi';
import { projectService } from '../../api/projectService';
import { useAuth } from '../../context/AuthContext';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import toast from 'react-hot-toast';

const UserDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalProjects: 0,
    activeProjects: 0,
    completedProjects: 0,
    myProjects: 0,
  });
  const [projects, setProjects] = useState([]);
  const [recentProjects, setRecentProjects] = useState([]);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // Backend now filters projects based on user role automatically
      const projectsData = await projectService.getAllProjects();

      const activeProjects = projectsData.filter(p => p.status === 'ACTIVE').length;
      const completedProjects = projectsData.filter(p => p.status === 'COMPLETED').length;

      setStats({
        totalProjects: projectsData.length,
        activeProjects,
        completedProjects,
        myProjects: projectsData.length,
      });

      setProjects(projectsData);
      setRecentProjects(projectsData.slice(0, 5)); // Recent 5 projects
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      toast.error('Failed to fetch dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const statusData = [
    { name: 'Active', value: stats.activeProjects, color: '#10b981' },
    { name: 'Completed', value: stats.completedProjects, color: '#3b82f6' },
    { name: 'Others', value: stats.totalProjects - stats.activeProjects - stats.completedProjects, color: '#6b7280' },
  ].filter(item => item.value > 0);

  const getDashboardTitle = () => {
    switch (user?.role) {
      case 'PI':
        return 'Principal Investigator Dashboard';
      case 'MEMBER':
        return 'Member Dashboard';
      case 'VIEWER':
        return 'Viewer Dashboard';
      default:
        return 'Dashboard';
    }
  };

  const getDashboardDescription = () => {
    switch (user?.role) {
      case 'PI':
        return 'Manage and track your research projects';
      case 'MEMBER':
        return 'Contribute to research projects and track progress';
      case 'VIEWER':
        return 'View research projects and their status';
      default:
        return 'Overview of your activities';
    }
  };

  if (loading) return <Loading fullScreen />;

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            {getDashboardTitle()}
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            {getDashboardDescription()}
          </p>
        </div>

        {/* Welcome Message */}
        <div className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg shadow-md p-6 text-white">
          <h2 className="text-2xl font-bold mb-2">
            Welcome back, {user?.fullName || user?.username}!
          </h2>
          <p className="text-primary-100">
            {user?.role === 'PI' && 'You have access to manage your projects and team members.'}
            {user?.role === 'MEMBER' && 'You can contribute to projects, manage milestones, and upload documents.'}
            {user?.role === 'VIEWER' && 'You can view all projects and their details in read-only mode.'}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            icon={FiFolder}
            title={user?.role === 'PI' ? 'My Projects' : 'Total Projects'}
            value={stats.totalProjects}
            color="purple"
          />
          <StatCard
            icon={FiCheckSquare}
            title="Active Projects"
            value={stats.activeProjects}
            color="green"
          />
          <StatCard
            icon={FiFile}
            title="Completed"
            value={stats.completedProjects}
            color="blue"
          />
          <StatCard
            icon={FiClock}
            title="In Progress"
            value={stats.totalProjects - stats.completedProjects}
            color="orange"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Project Status Chart */}
          {statusData.length > 0 && (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 p-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Project Status Distribution
              </h2>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={statusData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {statusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}

          {/* Recent Projects */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                {user?.role === 'PI' ? 'My Projects' : 'Recent Projects'}
              </h2>
              <button
                onClick={() => navigate('/projects')}
                className="text-sm text-primary-600 hover:text-primary-700 font-medium"
              >
                View All
              </button>
            </div>
            <div className="space-y-3">
              {recentProjects.length === 0 ? (
                <div className="text-center py-8">
                  <FiFolder className="w-12 h-12 mx-auto text-gray-400 mb-3" />
                  <p className="text-gray-500 dark:text-gray-400">
                    No projects yet
                  </p>
                  {user?.role === 'PI' && (
                    <button
                      onClick={() => navigate('/projects')}
                      className="mt-3 text-sm text-primary-600 hover:text-primary-700 font-medium"
                    >
                      Create Your First Project
                    </button>
                  )}
                </div>
              ) : (
                recentProjects.map((project) => (
                  <div
                    key={project.id}
                    onClick={() => navigate('/projects')}
                    className="p-3 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors"
                  >
                    <h3 className="font-medium text-gray-900 dark:text-white">
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        project.status === 'ACTIVE' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300' :
                        project.status === 'COMPLETED' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300' :
                        project.status === 'PLANNING' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300' :
                        'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
                      }`}>
                        {project.status}
                      </span>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        PI: {project.piUsername}
                      </span>
                    </div>
                    {project.description && (
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-1">
                        {project.description}
                      </p>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Quick Actions
          </h2>
          <div className={`grid grid-cols-1 md:grid-cols-${user?.role === 'PI' ? '4' : '3'} gap-4`}>
            <button
              onClick={() => navigate('/projects')}
              className="p-4 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-gray-700 transition-colors text-center"
            >
              <FiFolder className="w-8 h-8 mx-auto mb-2 text-gray-600 dark:text-gray-400" />
              <span className="font-medium text-gray-900 dark:text-white">
                {user?.role === 'PI' ? 'Manage Projects' : 'View Projects'}
              </span>
            </button>
            {user?.role === 'PI' && (
              <button
                onClick={() => navigate('/projects')}
                className="p-4 border-2 border-dashed border-purple-300 dark:border-purple-600 rounded-lg hover:border-purple-500 hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-colors text-center"
              >
                <FiUsers className="w-8 h-8 mx-auto mb-2 text-purple-600 dark:text-purple-400" />
                <span className="font-medium text-gray-900 dark:text-white">
                  Manage Team Members
                </span>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Add members to projects
                </p>
              </button>
            )}
            <button
              onClick={() => navigate('/milestones')}
              className="p-4 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-gray-700 transition-colors text-center"
            >
              <FiCheckSquare className="w-8 h-8 mx-auto mb-2 text-gray-600 dark:text-gray-400" />
              <span className="font-medium text-gray-900 dark:text-white">
                {user?.role === 'VIEWER' ? 'View Milestones' : 'Manage Milestones'}
              </span>
            </button>
            <button
              onClick={() => navigate('/documents')}
              className="p-4 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-gray-700 transition-colors text-center"
            >
              <FiFile className="w-8 h-8 mx-auto mb-2 text-gray-600 dark:text-gray-400" />
              <span className="font-medium text-gray-900 dark:text-white">
                {user?.role === 'VIEWER' ? 'View Documents' : 'Manage Documents'}
              </span>
            </button>
          </div>
        </div>

        {/* Role-specific Information */}
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-blue-800 dark:text-blue-200">
                Your Role: {user?.role}
              </h3>
              <div className="mt-2 text-sm text-blue-700 dark:text-blue-300">
                {user?.role === 'PI' && (
                  <p>As a Principal Investigator, you can create and manage projects, add milestones, upload documents, and invite team members.</p>
                )}
                {user?.role === 'MEMBER' && (
                  <p>As a Member, you can contribute to projects, update milestones, and manage documents. You have full access to project activities.</p>
                )}
                {user?.role === 'VIEWER' && (
                  <p>As a Viewer, you have read-only access to view all projects, milestones, and documents in the system.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default UserDashboard;
