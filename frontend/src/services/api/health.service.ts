import { apiClient } from './client';
import type { ApiResponse } from '@/types/api';
import type { HealthStatus } from '@/types/health';

export async function fetchHealth(): Promise<HealthStatus> {
  const { data } = await apiClient.get<ApiResponse<HealthStatus>>('/health');

  if (!data.success || !data.data) {
    throw new Error(data.message || 'Health check failed');
  }

  return data.data;
}
