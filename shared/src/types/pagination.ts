export type SortOrder = 'asc' | 'desc';

export interface PaginationQuery {
  page: number;
  limit: number;
  sort?: string;
  order?: SortOrder;
  search?: string;
  filters?: Record<string, string | number | boolean | string[]>;
}
