import axios from "axios";
import { API_BASE_URL } from "../configs/apiConfig";

export const placeOrder = async (orderData) => {
  const res = await axios.post(`${API_BASE_URL}/orders`, orderData);
  return res.data;
};
