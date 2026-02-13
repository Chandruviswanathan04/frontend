import axios from "axios";
import { API_BASE_URL } from "../configs/apiConfig";

export const getProductsBySubcategory = async (subcategoryId) => {
  const res = await axios.post(`${API_BASE_URL}/getProducts`, {
    subcategory_id: subcategoryId,
  });

  // ✅ normalize response
  if (Array.isArray(res.data)) {
    return res.data;
  }

  if (Array.isArray(res.data.data)) {
    return res.data.data;
  }

  if (Array.isArray(res.data.products)) {
    return res.data.products;
  }

  return [];
};

export const getProductById = async (productId) => {
  const res = await axios.post(`${API_BASE_URL}/getProducts`, {
    product_id: productId,
  });

  const data =
    res.data?.data ||
    res.data?.products ||
    res.data;

  return Array.isArray(data) ? data[0] : null;
};
