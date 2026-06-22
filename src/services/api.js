import axios from 'axios';

const api = axios.create({
  baseURL: 'https://6a32cc2ac6ca2aee43859df2.mockapi.io/checklistv1',
});

export const fetchProducts = async () => {
  const { data } = await api.get('/products');
  return data;
};

export const fetchProductById = async (id) => {
  const { data } = await api.get(`/products/${id}`);
  return data;
};