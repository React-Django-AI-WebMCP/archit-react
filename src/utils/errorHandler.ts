import type { AxiosError } from 'axios';
import type { SerializedError } from '@reduxjs/toolkit';
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';
import type { ApiError } from '@/types';

const getMessage = (err: unknown): string => {
  if (typeof err === 'string') return err;
  if (
    err &&
    typeof err === 'object' &&
    'message' in err &&
    typeof (err as { message: unknown }).message === 'string'
  ) {
    return (err as { message: string }).message;
  }
  return 'An unexpected error occurred.';
};

export function handleApiError(error: unknown): string {
  if (!error) return getMessage(error);

  // baseApi (axios base query) returns { status?, data? } when the request fails
  if (error && typeof error === 'object' && ('status' in error || 'data' in error)) {
    const e = error as { status?: number; data?: unknown };
    if (e.status === 404)
      return 'Calendar API not available. The backend may not be running or the endpoint is not implemented yet.';
    if (typeof e.status === 'number') return `Request failed (${e.status})`;
    if (typeof e.data === 'string' && e.data) return e.data;
    if (
      e.data &&
      typeof e.data === 'object' &&
      'message' in e.data &&
      typeof (e.data as { message: unknown }).message === 'string'
    ) {
      return (e.data as { message: string }).message;
    }
    if (e.status === undefined) return 'Network error. Check your connection and try again.';
  }

  const axiosErr = error as AxiosError<{
    message?: string;
    errors?: Record<string, string[]>;
  }>;
  if (axiosErr.isAxiosError && axiosErr.response?.data) {
    const data = axiosErr.response.data;
    if (data?.message) return data.message;
    if (data?.errors && typeof data.errors === 'object') {
      const first = Object.values(data.errors)[0];
      if (Array.isArray(first) && first[0]) return first[0];
    }
    return axiosErr.message ?? `Request failed (${axiosErr.response.status})`;
  }

  const rtkErr = error as FetchBaseQueryError;
  if (rtkErr.status && rtkErr.data && typeof rtkErr.data === 'object' && 'message' in rtkErr.data) {
    return String((rtkErr.data as { message: unknown }).message) || getMessage(rtkErr);
  }
  if (rtkErr.status === 'PARSING_ERROR' || rtkErr.status === 'CUSTOM_ERROR') {
    return getMessage(rtkErr.error);
  }
  if (rtkErr.status) return `Request failed (${rtkErr.status})`;

  const ser = error as SerializedError;
  if (ser?.message) return ser.message;

  const api = error as ApiError;
  if (api?.message) return api.message;

  return getMessage(error);
}
