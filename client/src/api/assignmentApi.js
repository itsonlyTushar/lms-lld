import { api } from "./client.js";

// SETTING UP THE ASSIGNMENT API CONSUMPTION
export const assignmentApi = {
  listByCourse: async (courseId) => {
    const response = await api.get(`/courses/${courseId}/assignments`);
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/assignments/${id}`);
    return response.data;
  },

  create: async (courseId, data) => {
    const response = await api.post(`/courses/${courseId}/assignments`, data);
    return response.data;
  },
};
