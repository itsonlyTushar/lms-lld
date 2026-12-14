import { api } from "./client.js";

// SETTING UP THE COURSE API CONSUMPTION
export const courseApi = {
  list: async () => {
    const response = await api.get("/courses");
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/courses/${id}`);
    return response.data;
  },

  create: async (data) => {
    const response = await api.post("/courses", data);
    return response.data;
  },

  update: async (id, patch) => {
    const response = await api.patch(`/courses/${id}`, patch);
    return response.data;
  },

  enroll: async (id) => {
    const response = await api.post(`/courses/${id}/enroll`);
    return response.data;
  }
};
