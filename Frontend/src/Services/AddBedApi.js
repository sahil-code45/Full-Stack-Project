import axios from "axios";
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const CreateBed = async (data) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/bedss`, data);
    return response;
  } catch (error) {
    console.log("bed error", error);
    throw error;
  }
};

export const getRoomdata = async (data) => {  
  try {
    const response = await axios.get(`${API_BASE_URL}/rooms`);
    console.log("-------===",response.data);
    
    return response.data;
  } catch (error) {
    console.error("Error posting get data:", error);
    throw error;
  }
};


export const getBeddata = async (data) => {  
  try {
    const response = await axios.get(`${API_BASE_URL}/bedss`);
    console.log("beddataaaaaaa-------",response.data);
    
    return response.data;
  } catch (error) {
    console.error("Error posting get data:", error);
    throw error;
  }
};
