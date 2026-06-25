import { createApi } from '@reduxjs/toolkit/query/react';
import axiosInstance from '../axiosInstance';
import type { BaseQueryFn } from '@reduxjs/toolkit/query';
import type { AxiosRequestConfig, AxiosError } from 'axios';

// Custom base query that wraps our global axiosInstance
const axiosBaseQuery = (): BaseQueryFn<
  {
    url: string;
    method?: AxiosRequestConfig['method'];
    data?: AxiosRequestConfig['data'];
    params?: AxiosRequestConfig['params'];
    headers?: AxiosRequestConfig['headers'];
  } | string,
  unknown,
  unknown
> => async (args) => {
  try {
    const config = typeof args === 'string' ? { url: args } : args;
    const result = await axiosInstance({
      url: config.url,
      method: config.method || 'GET',
      data: config.data,
      params: config.params,
      headers: config.headers,
    });
    return { data: result.data };
  } catch (axiosError) {
    const err = axiosError as AxiosError;
    return {
      error: {
        status: err.response?.status,
        data: err.response?.data || err.message,
      },
    };
  }
};

export const baseApi = createApi({
  reducerPath: 'baseApi',
  baseQuery: axiosBaseQuery(),
  tagTypes: [
    'User',
    'Product',
    'Location',
    'Workshop',
    'WorkshopLocation',
    'Category',
    'Brand',
    'CarModel',
    'GlassType',
    'Cart',
    'Booking'
  ],
  endpoints: () => ({}),
});

