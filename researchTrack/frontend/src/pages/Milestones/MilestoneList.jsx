import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { milestoneService } from '../../api/milestoneService';
import { projectService } from '../../api/projectService';
import Sidebar from '../../components/Sidebar';
import Navbar from '../../components/Navbar';
import toast from 'react-hot-toast';
import { FiCheckCircle, FiCircle, FiCalendar, FiFolder, FiTrash2 } from 'react-icons/fi';

const MilestoneList = () => {
  const { user } = useAuth();
  const [milestones, setMilestones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    fetchProjectsAndMilestones();
  }, []);

  const fetchProjectsAndMilestones = async () => {
    try {
      setLoading(true);
      const projectsData = await projectService.getAllProjects();

      const allMilestones = [];
      for (const project of projectsData) {
        try {
          const milestonesData = await milestoneService.getMilestonesByProject(project.id);
          allMilestones.push(...milestonesData.map(m => ({ ...m, projectName: project.title })));
        } catch (error) {
          console.log(`No milestones for project ${project.title}`);
        }
      }
      setMilestones(allMilestones);
    } catch (error) {
      toast.error('Failed to fetch milestones');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleCompletion = async (id) => {
    try {
      await milestoneService.toggleCompletion(id);
      toast.success('Milestone status updated');
      fetchProjectsAndMilestones();
    } catch (error) {
      toast.error('Failed to update milestone');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this milestone?')) return;

    try {
      await milestoneService.deleteMilestone(id);
      toast.success('Milestone deleted successfully');
      fetchProjectsAndMilestones();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete milestone');
    }
  };

  const canEdit = () => {
    return user.role === 'ADMIN' || user.role === 'PI' || user.role === 'MEMBER';
  };

  const canDelete = () => {
    return user.role === 'ADMIN' || user.role === 'PI';
  };

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar isOpen={sidebarOpen} closeSidebar={() => setSidebarOpen(false)} />
      
      <div className="flex-1 flex flex-col overflow-hidden lg:ml-64">
        <Navbar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
        
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 dark:bg-gray-900 pt-20 px-4 lg:px-8">
          <div className="max-w-7xl mx-auto py-6">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">All Milestones</h1>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                Track milestones across all projects
              </p>
            </div>

            {loading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
              </div>
            ) : milestones.length === 0 ? (
              <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-lg shadow">
                <FiCheckCircle className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">No milestones</h3>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  No milestones have been created yet.
                </p>
              </div>
            ) : (
              <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                    <thead className="bg-gray-50 dark:bg-gray-700">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                          Milestone
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                          Project
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                          Due Date
                        </th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                      {milestones.map((milestone) => (
                        <tr key={milestone.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <button
                              onClick={() => canEdit() && handleToggleCompletion(milestone.id)}
                              disabled={!canEdit()}
                              className={`${canEdit() ? 'cursor-pointer' : 'cursor-not-allowed'}`}
                            >
                              {milestone.isCompleted ? (
                                <FiCheckCircle className="w-6 h-6 text-green-500" />
                              ) : (
                                <FiCircle className="w-6 h-6 text-gray-400" />
                              )}
                            </button>
                          </td>
                          <td className="px-6 py-4">
                            <div>
                              <div className="text-sm font-medium text-gray-900 dark:text-white">
                                {milestone.title}
                              </div>
                              {milestone.description && (
                                <div className="text-sm text-gray-500 dark:text-gray-400">
                                  {milestone.description}
                                </div>
                              )}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                              <FiFolder className="mr-2" />
                              {milestone.projectName}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                              <FiCalendar className="mr-1" />
                              {milestone.dueDate ? new Date(milestone.dueDate).toLocaleDateString() : 'No due date'}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            {canDelete() && (
                              <button
                                onClick={() => handleDelete(milestone.id)}
                                className="text-red-600 hover:text-red-900 dark:text-red-400"
                                title="Delete"
                              >
                                <FiTrash2 className="w-5 h-5" />
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default MilestoneList;
