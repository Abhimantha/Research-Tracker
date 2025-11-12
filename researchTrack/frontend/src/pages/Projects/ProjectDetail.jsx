import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout';
import Loading from '../../components/Loading';
import { projectService } from '../../api/projectService';
import { projectMemberService } from '../../api/projectMemberService';
import { milestoneService } from '../../api/milestoneService';
import { documentService } from '../../api/documentService';
import { userService } from '../../api/userService';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';
import { FiUsers, FiUserPlus, FiTrash2, FiArrowLeft, FiEdit, FiCalendar, FiUser, FiCheckSquare, FiFile, FiPlus, FiCheckCircle, FiCircle, FiDownload } from 'react-icons/fi';

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, hasRole } = useAuth();
  const [project, setProject] = useState(null);
  const [members, setMembers] = useState([]);
  const [milestones, setMilestones] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [availableUsers, setAvailableUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddMember, setShowAddMember] = useState(false);
  const [showAddMilestone, setShowAddMilestone] = useState(false);
  const [showAddDocument, setShowAddDocument] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState('');
  const [milestoneForm, setMilestoneForm] = useState({ title: '', description: '', dueDate: '' });
  const [documentForm, setDocumentForm] = useState({ title: '', description: '', urlOrPath: '' });

  useEffect(() => {
    fetchProjectDetails();
    fetchMilestones();
    fetchDocuments();
    if (hasRole(['ADMIN', 'PI'])) {
      fetchMembers();
      fetchAvailableUsers();
    }
  }, [id]);

  const fetchProjectDetails = async () => {
    try {
      const data = await projectService.getProjectById(id);
      setProject(data);
    } catch (error) {
      toast.error('Failed to fetch project details');
      navigate('/projects');
    } finally {
      setLoading(false);
    }
  };

  const fetchMembers = async () => {
    try {
      const data = await projectMemberService.getProjectMembers(id);
      setMembers(data);
    } catch (error) {
      console.error('Failed to fetch members:', error);
    }
  };

  const fetchAvailableUsers = async () => {
    try {
      const data = await userService.getAllUsers();
      // Filter to show only MEMBER and VIEWER roles
      const eligible = data.filter(u => u.role === 'MEMBER' || u.role === 'VIEWER');
      setAvailableUsers(eligible);
    } catch (error) {
      console.error('Failed to fetch users');
    }
  };

  const fetchMilestones = async () => {
    try {
      const data = await milestoneService.getMilestonesByProject(id);
      setMilestones(data);
    } catch (error) {
      console.error('Failed to fetch milestones:', error);
    }
  };

  const fetchDocuments = async () => {
    try {
      const data = await documentService.getDocumentsByProject(id);
      setDocuments(data);
    } catch (error) {
      console.error('Failed to fetch documents:', error);
    }
  };

  const handleAddMember = async () => {
    if (!selectedUserId) {
      toast.error('Please select a user');
      return;
    }

    try {
      await projectMemberService.addMemberToProject(id, selectedUserId);
      toast.success('Member added successfully');
      setShowAddMember(false);
      setSelectedUserId('');
      fetchMembers();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add member');
    }
  };

  const handleRemoveMember = async (userId, username) => {
    if (!window.confirm(`Remove ${username} from this project?`)) return;

    try {
      await projectMemberService.removeMemberFromProject(id, userId);
      toast.success('Member removed successfully');
      fetchMembers();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to remove member');
    }
  };

  const handleAddMilestone = async () => {
    if (!milestoneForm.title.trim()) {
      toast.error('Milestone title is required');
      return;
    }

    try {
      await milestoneService.createMilestone(id, milestoneForm);
      toast.success('Milestone created successfully');
      setShowAddMilestone(false);
      setMilestoneForm({ title: '', description: '', dueDate: '' });
      fetchMilestones();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create milestone');
    }
  };

  const handleToggleMilestone = async (milestoneId) => {
    try {
      await milestoneService.toggleCompletion(milestoneId);
      toast.success('Milestone status updated');
      fetchMilestones();
    } catch (error) {
      toast.error('Failed to update milestone');
    }
  };

  const handleAddDocument = async () => {
    if (!documentForm.title.trim()) {
      toast.error('Document title is required');
      return;
    }
    if (!documentForm.urlOrPath.trim()) {
      toast.error('Document URL or path is required');
      return;
    }

    try {
      await documentService.createDocument(id, documentForm);
      toast.success('Document uploaded successfully');
      setShowAddDocument(false);
      setDocumentForm({ title: '', description: '', urlOrPath: '' });
      fetchDocuments();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to upload document');
    }
  };

  const canManageMembers = () => {
    return hasRole('ADMIN') || (hasRole('PI') && project?.piId === user?.id);
  };

  const canManageMilestonesAndDocs = () => {
    return hasRole(['ADMIN', 'PI', 'MEMBER']);
  };

  const getStatusColor = (status) => {
    const colors = {
      PLANNING: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
      ACTIVE: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
      ON_HOLD: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300',
      COMPLETED: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
      ARCHIVED: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
    };
    return colors[status] || colors.PLANNING;
  };

  if (loading) return <Loading fullScreen />;
  if (!project) return null;

  // Get users not already in the project
  const availableToAdd = availableUsers.filter(u => 
    !members.some(m => m.userId === u.id) && u.id !== project.piId
  );

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/projects')}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
            >
              <FiArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{project.title}</h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">Project Details</p>
            </div>
          </div>
          {canManageMembers() && (
            <button
              onClick={() => navigate(`/projects/${id}/edit`)}
              className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
            >
              <FiEdit className="w-5 h-5" />
              Edit Project
            </button>
          )}
        </div>

        {/* Project Info */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Status</label>
              <div className="mt-1">
                <span className={`inline-block px-3 py-1 text-sm rounded-full ${getStatusColor(project.status)}`}>
                  {project.status.replace('_', ' ')}
                </span>
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Principal Investigator</label>
              <div className="mt-1 flex items-center gap-2 text-gray-900 dark:text-white">
                <FiUser />
                {project.piUsername}
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Start Date</label>
              <div className="mt-1 flex items-center gap-2 text-gray-900 dark:text-white">
                <FiCalendar />
                {new Date(project.startDate).toLocaleDateString()}
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500 dark:text-gray-400">End Date</label>
              <div className="mt-1 flex items-center gap-2 text-gray-900 dark:text-white">
                <FiCalendar />
                {new Date(project.endDate).toLocaleDateString()}
              </div>
            </div>
          </div>
          {project.summary && (
            <div className="mt-6">
              <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Summary</label>
              <p className="mt-1 text-gray-900 dark:text-white">{project.summary}</p>
            </div>
          )}
        </div>

        {/* Team Members Section */}
        {hasRole(['ADMIN', 'PI']) && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <FiUsers className="w-6 h-6 text-primary-600" />
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">Team Members</h2>
                  <span className="px-2 py-1 text-sm bg-gray-100 dark:bg-gray-700 rounded-full">
                    {members.length}
                  </span>
                </div>
                {canManageMembers() && (
                  <button
                    onClick={() => setShowAddMember(!showAddMember)}
                    className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
                  >
                    <FiUserPlus className="w-5 h-5" />
                    Add Member
                  </button>
                )}
              </div>

              {/* Add Member Form */}
              {showAddMember && canManageMembers() && (
                <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="flex gap-4">
                    <select
                      value={selectedUserId}
                      onChange={(e) => setSelectedUserId(e.target.value)}
                      className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-gray-800 dark:text-white"
                    >
                      <option value="">Select a member...</option>
                      {availableToAdd.map(user => (
                        <option key={user.id} value={user.id}>
                          {user.username} ({user.role})
                        </option>
                      ))}
                    </select>
                    <button
                      onClick={handleAddMember}
                      className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                    >
                      Add
                    </button>
                    <button
                      onClick={() => {
                        setShowAddMember(false);
                        setSelectedUserId('');
                      }}
                      className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Members List */}
            <div className="p-6">
              {members.length === 0 ? (
                <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                  No team members assigned yet
                </div>
              ) : (
                <div className="space-y-3">
                  {members.map((member) => (
                    <div
                      key={member.id}
                      className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center">
                          <FiUser className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                        </div>
                        <div>
                          <div className="font-medium text-gray-900 dark:text-white">
                            {member.username}
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">
                            {member.userRole} • Added {new Date(member.addedAt).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                      {canManageMembers() && (
                        <button
                          onClick={() => handleRemoveMember(member.userId, member.username)}
                          className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900 rounded-lg"
                          title="Remove member"
                        >
                          <FiTrash2 className="w-5 h-5" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Milestones Section */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FiCheckSquare className="w-6 h-6 text-green-600" />
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Milestones</h2>
                <span className="px-2 py-1 text-sm bg-gray-100 dark:bg-gray-700 rounded-full">
                  {milestones.length}
                </span>
              </div>
              {canManageMilestonesAndDocs() && (
                <button
                  onClick={() => setShowAddMilestone(!showAddMilestone)}
                  className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                >
                  <FiPlus className="w-5 h-5" />
                  Add Milestone
                </button>
              )}
            </div>

            {/* Add Milestone Form */}
            {showAddMilestone && canManageMilestonesAndDocs() && (
              <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg space-y-4">
                <input
                  type="text"
                  placeholder="Milestone title"
                  value={milestoneForm.title}
                  onChange={(e) => setMilestoneForm({ ...milestoneForm, title: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-gray-800 dark:text-white"
                />
                <textarea
                  placeholder="Description (optional)"
                  value={milestoneForm.description}
                  onChange={(e) => setMilestoneForm({ ...milestoneForm, description: e.target.value })}
                  rows={2}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-gray-800 dark:text-white"
                />
                <input
                  type="date"
                  value={milestoneForm.dueDate}
                  onChange={(e) => setMilestoneForm({ ...milestoneForm, dueDate: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-gray-800 dark:text-white"
                />
                <div className="flex gap-4">
                  <button
                    onClick={handleAddMilestone}
                    className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                  >
                    Create
                  </button>
                  <button
                    onClick={() => {
                      setShowAddMilestone(false);
                      setMilestoneForm({ title: '', description: '', dueDate: '' });
                    }}
                    className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="p-6">
            {milestones.length === 0 ? (
              <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                No milestones yet
              </div>
            ) : (
              <div className="space-y-3">
                {milestones.map((milestone) => (
                  <div
                    key={milestone.id}
                    className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
                  >
                    <div className="flex items-center gap-4 flex-1">
                      <button onClick={() => canManageMilestonesAndDocs() && handleToggleMilestone(milestone.id)}>
                        {milestone.isCompleted ? (
                          <FiCheckCircle className="w-6 h-6 text-green-500" />
                        ) : (
                          <FiCircle className="w-6 h-6 text-gray-400" />
                        )}
                      </button>
                      <div className="flex-1">
                        <div className="font-medium text-gray-900 dark:text-white">
                          {milestone.title}
                        </div>
                        {milestone.description && (
                          <div className="text-sm text-gray-500 dark:text-gray-400">
                            {milestone.description}
                          </div>
                        )}
                        {milestone.dueDate && (
                          <div className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1 mt-1">
                            <FiCalendar className="w-3 h-3" />
                            Due: {new Date(milestone.dueDate).toLocaleDateString()}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Documents Section */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FiFile className="w-6 h-6 text-blue-600" />
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Documents</h2>
                <span className="px-2 py-1 text-sm bg-gray-100 dark:bg-gray-700 rounded-full">
                  {documents.length}
                </span>
              </div>
              {canManageMilestonesAndDocs() && (
                <button
                  onClick={() => setShowAddDocument(!showAddDocument)}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  <FiPlus className="w-5 h-5" />
                  Upload Document
                </button>
              )}
            </div>

            {/* Add Document Form */}
            {showAddDocument && canManageMilestonesAndDocs() && (
              <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg space-y-4">
                <input
                  type="text"
                  placeholder="Document title"
                  value={documentForm.title}
                  onChange={(e) => setDocumentForm({ ...documentForm, title: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-gray-800 dark:text-white"
                />
                <textarea
                  placeholder="Description (optional)"
                  value={documentForm.description}
                  onChange={(e) => setDocumentForm({ ...documentForm, description: e.target.value })}
                  rows={2}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-gray-800 dark:text-white"
                />
                <input
                  type="text"
                  placeholder="Document URL or path"
                  value={documentForm.urlOrPath}
                  onChange={(e) => setDocumentForm({ ...documentForm, urlOrPath: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 dark:bg-gray-800 dark:text-white"
                />
                <div className="flex gap-4">
                  <button
                    onClick={handleAddDocument}
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    Upload
                  </button>
                  <button
                    onClick={() => {
                      setShowAddDocument(false);
                      setDocumentForm({ title: '', description: '', urlOrPath: '' });
                    }}
                    className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="p-6">
            {documents.length === 0 ? (
              <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                No documents yet
              </div>
            ) : (
              <div className="space-y-3">
                {documents.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
                  >
                    <div className="flex items-center gap-4 flex-1">
                      <FiFile className="w-6 h-6 text-blue-500" />
                      <div className="flex-1">
                        <div className="font-medium text-gray-900 dark:text-white">
                          {doc.title}
                        </div>
                        {doc.description && (
                          <div className="text-sm text-gray-500 dark:text-gray-400">
                            {doc.description}
                          </div>
                        )}
                        <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                          Uploaded by {doc.uploadedBy} • {new Date(doc.uploadedAt).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                    {doc.urlOrPath && (
                      <a
                        href={doc.urlOrPath}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900 rounded-lg"
                        title="Download"
                      >
                        <FiDownload className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ProjectDetail;
