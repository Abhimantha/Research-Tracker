import api from './axios';

export const projectMemberService = {
  // Get all members of a project
  getProjectMembers: async (projectId) => {
    const response = await api.get(`/projects/${projectId}/members`);
    return response.data;
  },

  // Add member to project
  addMemberToProject: async (projectId, userId) => {
    const response = await api.post(`/projects/${projectId}/members`, { userId });
    return response.data;
  },

  // Remove member from project
  removeMemberFromProject: async (projectId, userId) => {
    const response = await api.delete(`/projects/${projectId}/members/${userId}`);
    return response.data;
  },

  // Get all projects for a member
  getMemberProjects: async (userId) => {
    const response = await api.get(`/projects/member/${userId}/projects`);
    return response.data;
  },
};
