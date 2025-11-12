import api from './axios';

export const milestoneService = {
  // Get milestones by project ID
  getMilestonesByProject: async (projectId) => {
    const response = await api.get(`/projects/${projectId}/milestones`);
    return response.data;
  },

  // Get milestone by ID
  getMilestoneById: async (id) => {
    const response = await api.get(`/milestones/${id}`);
    return response.data;
  },

  // Create milestone
  createMilestone: async (projectId, milestoneData) => {
    const response = await api.post(`/projects/${projectId}/milestones`, milestoneData);
    return response.data;
  },

  // Update milestone
  updateMilestone: async (id, milestoneData) => {
    const response = await api.put(`/milestones/${id}`, milestoneData);
    return response.data;
  },

  // Toggle milestone completion
  toggleCompletion: async (id) => {
    const response = await api.patch(`/milestones/${id}/toggle-completion`);
    return response.data;
  },

  // Delete milestone
  deleteMilestone: async (id) => {
    const response = await api.delete(`/milestones/${id}`);
    return response.data;
  },
};
