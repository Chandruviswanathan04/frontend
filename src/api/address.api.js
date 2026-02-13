import axios from "axios";
import { API_BASE_URL } from "../configs/apiConfig";

export const getUserAddresses = async (token) => {
  const res = await axios.get(`${API_BASE_URL}/addresses`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data.addresses;
};

export const addAddress = async (data, token) => {
  return axios.post(`${API_BASE_URL}/addresses`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

export const updateAddress = async (id, data, token) => {
  return axios.put(`${API_BASE_URL}/addresses/${id}`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

export const deleteAddress = async (id, token) => {
  return axios.delete(`${API_BASE_URL}/addresses/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

