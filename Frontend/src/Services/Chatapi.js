import axios from "axios";
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const chatapi = async (message) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/ai/chat`, {
      message,
    });

    console.log(response.data);

    return response.data;
  } catch (error) {
    console.error(error.response?.data || error.message);

    throw error;
  }
};
