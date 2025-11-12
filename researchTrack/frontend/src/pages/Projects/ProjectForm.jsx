import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Layout from '../../components/Layout';
import Loading from '../../components/Loading';
import { projectService } from '../../api/projectService';
import { userService } from '../../api/userService';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';
import { FiSave, FiX } from 'react-icons/fi';

const ProjectForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const isEditMode = !!id;

  const [loading, setLoading] = useState(isEditMode);
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState({
    title: '',
    summary: '',
    status: 'PLANNING',
    startDate: '',
    endDate: '',
    piId: ''
  });

  useEffect(() => {
    fetchUsers();
    if (isEditMode) {
      fetchProject();
    } else if (user?.role === 'PI') {
      // Auto-select current user as PI for new projects
      setFormData(prev => ({
        ...prev,
        piId: user.id
      }));
    }
  }, [id, user]);

  const fetchUsers = async () => {
    try {
      const data = await userService.getAllUsers();
      // Filter to show only ADMIN and PI users
      const eligiblePIs = data.filter(u => u.role === 'ADMIN' || u.role === 'PI');
      setUsers(eligiblePIs);
    } catch (error) {
      toast.error('Failed to fetch users');
    }
  };

  const fetchProject = async () => {
    try {
      const data = await projectService.getProjectById(id);
      setFormData({
        title: data.title || '',
        summary: data.summary || '',
        status: data.status || 'PLANNING',
        startDate: data.startDate ? data.startDate.split('T')[0] : '',
        endDate: data.endDate ? data.endDate.split('T')[0] : '',
        piId: data.piId || ''
      });
    } catch (error) {
      toast.error('Failed to fetch project');
      navigate('/projects');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Auto-set PI if not set and user is PI
    let submitData = { ...formData };
    if ((!submitData.piId || submitData.piId === '') && user?.role === 'PI' && user?.id) {
      submitData.piId = user.id;
      console.log('Auto-setting PI to:', user.id, user.username);
    }

    console.log('Submit data:', submitData);
    console.log('User:', user);

    // Validation
    if (!submitData.title.trim()) {
      toast.error('Project title is required');
      return;
    }
    if (!submitData.startDate || !submitData.endDate) {
      toast.error('Start and end dates are required');
      return;
    }
    if (new Date(submitData.endDate) < new Date(submitData.startDate)) {
      toast.error('End date must be after start date');
      return;
    }
    // Only validate PI for non-PI users or if PI is still not set
    if (!submitData.piId) {
      toast.error('Please select a Principal Investigator');
      return;
    }

    try {
      if (isEditMode) {
        await projectService.updateProject(id, submitData);
        toast.success('Project updated successfully');
      } else {
        await projectService.createProject(submitData);
        toast.success('Project created successfully');
      }
      navigate('/projects');
    } catch (error) {
      toast.error(error.response?.data?.message || `Failed to ${isEditMode ? 'update' : 'create'} project`);
    }
  };

  if (loading) return <Loading fullScreen />;

  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            {isEditMode ? 'Edit Project' : 'Create New Project'}
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            {isEditMode ? 'Update project details' : 'Add a new research project'}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 p-6 space-y-6">
          
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Project Title *
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
              placeholder="Enter project title"
            />
          </div>

          {/* Summary */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Summary / Description
            </label>
            <textarea
              name="summary"
              value={formData.summary}
              onChange={handleChange}
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white resize-none"
              placeholder="Brief summary or description of the project"
            />
          </div>

          {/* Status and PI */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Status */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Status *
              </label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
              >
                <option value="PLANNING">Planning</option>
                <option value="ACTIVE">Active</option>
                <option value="ON_HOLD">On Hold</option>
                <option value="COMPLETED">Completed</option>
                <option value="ARCHIVED">Archived</option>
              </select>
            </div>

            {/* Principal Investigator */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Principal Investigator {user?.role !== 'PI' && '*'}
              </label>
              {user?.role === 'PI' && !isEditMode ? (
                <div className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
                  {user.username} (You)
                </div>
              ) : (
                <select
                  name="piId"
                  value={formData.piId}
                  onChange={handleChange}
                  required={user?.role !== 'PI'}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                >
                  <option value="">Select PI</option>
                  {users.map(u => (
                    <option key={u.id} value={u.id}>
                      {u.username} ({u.role})
                    </option>
                  ))}
                </select>
              )}
              {user?.role === 'PI' && !isEditMode && (
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  You will be automatically set as the PI for this project
                </p>
              )}
            </div>
          </div>

          {/* Dates */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Start Date */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Start Date *
              </label>
              <input
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
              />
            </div>

            {/* End Date */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                End Date *
              </label>
              <input
                type="date"
                name="endDate"
                value={formData.endDate}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
            <button
              type="button"
              onClick={() => navigate('/projects')}
              className="flex items-center gap-2 px-6 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              <FiX className="w-5 h-5" />
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-2 px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              <FiSave className="w-5 h-5" />
              {isEditMode ? 'Update Project' : 'Create Project'}
            </button>
          </div>
        </form>
      </div>
    </Layout>
  );
};

export default ProjectForm;
