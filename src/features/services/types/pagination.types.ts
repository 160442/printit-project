
export interface PaginationMeta {
  page: number;
  limit: number;
  total: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: PaginationMeta;
}
