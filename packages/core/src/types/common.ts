// Common types used across the application

export type Nullable<T> = T | null;
export type Optional<T> = T | undefined;
export type Maybe<T> = T | null | undefined;

// Pagination types
export interface PaginationParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  search?: string;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginationMeta;
}

// Filter types
export interface FilterParams {
  [key: string]: string | number | boolean | undefined;
}

export interface SortParams {
  field: string;
  order: 'asc' | 'desc';
}

// Date range types
export interface DateRange {
  startDate: Date | string;
  endDate: Date | string;
}

// Status types
export type Status = 'active' | 'inactive' | 'pending' | 'completed' | 'cancelled' | 'archived';

// ID types
export type ID = string | number;

export interface Identifiable {
  id: ID;
}

export interface Timestampable {
  createdAt: Date | string;
  updatedAt: Date | string;
}

export interface SoftDeletable {
  deletedAt: Date | string | null;
}

// Base entity interface
export interface BaseEntity extends Identifiable, Timestampable, SoftDeletable {}

// Query result types
export interface QueryResult<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  meta?: PaginationMeta;
  message?: string;
  error?: {
    code: string;
    message: string;
    details?: Record<string, string>;
  };
}

// Environment types
export type Environment = 'development' | 'staging' | 'production';

// Language types
export type Language = 'pt-BR' | 'en-US' | 'es-ES' | 'fr-FR';

// Theme types
export type Theme = 'light' | 'dark' | 'system';
