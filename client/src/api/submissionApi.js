import { api } from "./client.js";

// SETTING UP THE SUBMISSION API CONSUMPTION
export const submissionApi = {
  create: async (assignmentId, data) => {
    const response = await api.post(
      `/assignments/${assignmentId}/submissions`,
      data,
    );
    return response.data;
  },

  listByAssignment: async (assignmentId) => {
    const response = await api.get(`/assignments/${assignmentId}/submissions`);
    return response.data;
  },

  grade: async (id, data = {}) => {
    const response = await api.patch(`/submissions/${id}/grade`, data);
    return response.data;
  },
};
