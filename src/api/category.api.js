import axios from "axios";
import { API_BASE_URL } from "../configs/apiConfig";

export const getAllCategories = async () => {
  const res = await axios.get(`${API_BASE_URL}/categories`);

  // ✅ HANDLE BOTH POSSIBLE BACKEND SHAPES
  if (Array.isArray(res.data)) {
    return res.data;
  }

  if (Array.isArray(res.data.data)) {
    return res.data.data;
  }

  return []; // fallback safety
};

export const getSubcategoriesByCategory = async (categoryId) => {
  const res = await axios.post(`${API_BASE_URL}/subcategories`, {
    category_id: categoryId,
  });

  if (Array.isArray(res.data)) {
    return res.data;
  }

  if (Array.isArray(res.data.data)) {
    return res.data.data;
  }

  return [];
};

export const getAllSubcategoriesByCategory = async () => {
  const res = await axios.get(`${API_BASE_URL}/allSubcategories`);

  if (Array.isArray(res.data)) {
    return res.data;
  }

  if (Array.isArray(res.data.data)) {
    return res.data.data;
  }

  return [];
};
