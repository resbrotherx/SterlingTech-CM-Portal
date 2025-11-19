import { useQuery } from '@tanstack/react-query';
import { get } from '../api/apiClient';

export const useFetch = <T>(key: string, url: string) => {
  return useQuery<T, Error>([key], () => get<T>(url));
};
