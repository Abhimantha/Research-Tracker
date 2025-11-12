import api from './axios';

export const documentService = {
  // Get documents by project ID
  getDocumentsByProject: async (projectId) => {
    const response = await api.get(`/projects/${projectId}/documents`);
    return response.data;
  },

  // Get document by ID
  getDocumentById: async (id) => {
    const response = await api.get(`/documents/${id}`);
    return response.data;
  },

  // Create document
  createDocument: async (projectId, documentData) => {
    const response = await api.post(`/projects/${projectId}/documents`, documentData);
    return response.data;
  },

  // Delete document
  deleteDocument: async (id) => {
    const response = await api.delete(`/documents/${id}`);
    return response.data;
  },
};
