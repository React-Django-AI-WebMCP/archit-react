import { createApi, type BaseQueryFn } from '@reduxjs/toolkit/query/react';
import type { AxiosRequestConfig, AxiosError } from 'axios';
import { apiClient } from '@/services/api/apiClient';

type AxiosBaseQueryArg = {
  url: string;
  method?: AxiosRequestConfig['method'];
  data?: AxiosRequestConfig['data'];
  params?: AxiosRequestConfig['params'];
};

type BaseQueryError = { status?: number; data?: unknown };

const axiosBaseQuery =
  (): BaseQueryFn<AxiosBaseQueryArg, unknown, BaseQueryError> => async (arg) => {
    try {
      const response = await apiClient.request({
        url: arg.url,
        method: arg.method ?? 'GET',
        data: arg.data,
        params: arg.params,
      });
      return { data: response.data };
    } catch (err) {
      const axiosErr = err as AxiosError<{ message?: string }>;
      return {
        error: {
          status: axiosErr.response?.status,
          data: axiosErr.response?.data ?? axiosErr.message,
        },
      };
    }
  };

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: axiosBaseQuery(),
  tagTypes: ['Api', 'Calendar'],
  endpoints: () => ({}),
});
