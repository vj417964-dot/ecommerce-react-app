import apiClient from "./apiClient";

export const fetchProducts = async () => {
  return apiClient("/products");
};

export const fetchCategories = async () => {
  return apiClient("/products/categories");
};

export const fetchProductById = async (id) => {
  return apiClient(`/products/${id}`);
};
