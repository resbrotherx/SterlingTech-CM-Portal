import axios from 'axios';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const get = async <T>(url: string) => {
  const response = await apiClient.get<T>(url);
  return response.data;
};

export const post = async <T>(url: string, data: any) => {
  const response = await apiClient.post<T>(url, data);
  return response.data;
};

export default apiClient;
