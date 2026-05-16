import axios from "axios";
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const FloorData = async (data) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/floors`, data);
    return response;
  } catch (error) {
    console.error("Error posting in floor:", error);
    throw error;
  }
};

export const getBuildingdata = async (data) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/buildings`);
    return response.data;
  } catch (error) {
    console.error("Error posting get data:", error);
    throw error;
  }
};
