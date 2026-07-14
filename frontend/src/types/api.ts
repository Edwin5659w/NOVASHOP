export interface ApiErrorDetail {
  field?: string;
  code: string;
  message: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data: T | null;
  errors: ApiErrorDetail[] | null;
  timestamp: string;
}
