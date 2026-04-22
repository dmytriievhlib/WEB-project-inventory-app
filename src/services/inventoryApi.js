import axios from "axios";

const API_URL = "http://localhost:4000";

export const getInventory = () => axios.get(`${API_URL}/inventory`);
export const getInventoryById = (id) =>
  axios.get(`${API_URL}/inventory/${id}`);

export const createInventory = (formData) =>
  axios.post(`${API_URL}/register`, formData);

export const updateInventory = (id, data) =>
  axios.put(`${API_URL}/inventory/${id}`, data);

export const updatePhoto = (id, formData) =>
  axios.put(`${API_URL}/inventory/${id}/photo`, formData);

export const deleteInventory = (id) =>
  axios.delete(`${API_URL}/inventory/${id}`);