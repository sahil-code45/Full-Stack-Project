import axios from "axios";
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const Roomdata = async (data) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/rooms`, data);
    return response;
  } catch (error) {
    console.log("room error", error);
    throw error;
  }
};


export const getWarddata = async (data) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/wards`);
    return response.data;
  } catch (error) {
    console.error("Error posting get data:", error);
    throw error;
  }
};
