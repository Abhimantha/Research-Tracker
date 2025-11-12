import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout';
import StatCard from '../../components/StatCard';
import Loading from '../../components/Loading';
import { FiUsers, FiFolder, FiCheckSquare, FiFile } from 'react-icons/fi';
import { projectService } from '../../api/projectService';
import { userService } from '../../api/userService';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import toast from 'react-hot-toast';

const AdminDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProjects: 0,
    activeProjects: 0,
    completedProjects: 0,
  });
  const [projects, setProjects] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [projectsData, usersData] = await Promise.all([
        projectService.getAllProjects(),
        userService.getAllUsers(),
      ]);

      const activeProjects = projectsData.filter(p => p.status === 'ACTIVE').length;
      const completedProjects = projectsData.filter(p => p.status === 'COMPLETED').length;

      setStats({
        totalUsers: usersData.length,
        totalProjects: projectsData.length,
        activeProjects,
        completedProjects,
      });

      setProjects(projectsData.slice(0, 5)); // Recent 5 projects
    } catch (error) {
      toast.error('Failed to fetch dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const statusData = [
    { name: 'Active', value: stats.activeProjects, color: '#10b981' },
    { name: 'Completed', value: stats.completedProjects, color: '#3b82f6' },
    { name: 'Others', value: stats.totalProjects - stats.activeProjects - stats.completedProjects, color: '#6b7280' },
  ];

  if (loading) return <Loading fullScreen />;

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Admin Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Overview of system statistics and activities
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            icon={FiUsers}
            title="Total Users"
            value={stats.totalUsers}
            color="blue"
          />
          <StatCard
            icon={FiFolder}
            title="Total Projects"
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
            color="orange"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Project Status Chart */}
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

          {/* Recent Projects */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                Recent Projects
              </h2>
              <button
                onClick={() => navigate('/projects')}
                className="text-sm text-primary-600 hover:text-primary-700 font-medium"
              >
                View All
              </button>
            </div>
            <div className="space-y-3">
              {projects.length === 0 ? (
                <p className="text-gray-500 dark:text-gray-400 text-center py-4">
                  No projects yet
                </p>
              ) : (
                projects.map((project) => (
                  <div
                    key={project.id}
                    onClick={() => navigate(`/projects/${project.id}`)}
                    className="p-3 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors"
                  >
                    <h3 className="font-medium text-gray-900 dark:text-white">
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        project.status === 'ACTIVE' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300' :
                        project.status === 'COMPLETED' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300' :
                        'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
                      }`}>
                        {project.status}
                      </span>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        PI: {project.piUsername}
                      </span>
                    </div>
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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              onClick={() => navigate('/users')}
              className="p-4 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-gray-700 transition-colors text-center"
            >
              <FiUsers className="w-8 h-8 mx-auto mb-2 text-gray-600 dark:text-gray-400" />
              <span className="font-medium text-gray-900 dark:text-white">Manage Users</span>
            </button>
            <button
              onClick={() => navigate('/projects')}
              className="p-4 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-gray-700 transition-colors text-center"
            >
              <FiFolder className="w-8 h-8 mx-auto mb-2 text-gray-600 dark:text-gray-400" />
              <span className="font-medium text-gray-900 dark:text-white">View Projects</span>
            </button>
            <button
              onClick={() => navigate('/profile')}
              className="p-4 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-gray-700 transition-colors text-center"
            >
              <FiCheckSquare className="w-8 h-8 mx-auto mb-2 text-gray-600 dark:text-gray-400" />
              <span className="font-medium text-gray-900 dark:text-white">System Settings</span>
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AdminDashboard;
