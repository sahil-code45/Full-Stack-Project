import axios from "axios";
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const getWardChargesByCategory = async (_id) => {
  try {
    const response = await axios.get(
      `${API_BASE_URL}/ward-charges/getWardChargesByCategory/${_id}`);

    console.log(response,"backenddhjjddddddddkkkkkk");

    return response;
  } catch (error) {
    console.error("Error fetching Wardcharges price:", error);
    throw error;
  }
};
