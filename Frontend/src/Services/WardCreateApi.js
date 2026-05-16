import axios from "axios";
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const WardCreate = async (data) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/wards`, data);
    return response;
  } catch (error) {
    console.error("Error posting in ward:", error);
    throw error;
  }
};


export const getFloordata = async (data) => {  
  try {
    const response = await axios.get(`${API_BASE_URL}/floors`);
    return response.data;
  } catch (error) {
    console.error("Error posting get data:", error);
    throw error;
  }
};

