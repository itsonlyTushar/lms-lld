import { api } from "./client.js";

// SETTING UP THE NOTIFICATION API CONSUMPTION
export const notificationApi = {
  listMine: async () => {
    const response = await api.get("/notifications");
    return response.data;
  }
};
