// API types and interfaces

import { PaginationMeta, PaginationParams } from './common';

// Request types
export interface ApiRequest<T = unknown> {
  body?: T;
  query?: Record<string, string | string[]>;
  params?: Record<string, string>;
  headers?: Record<string, string>;
  user?: {
    id: string;
    email: string;
    role: string;
    permissions: string[];
  };
}

export interface ApiContext {
  request: Request;
  env: {
    DB: unknown;
    CACHE: unknown;
    STORAGE: unknown;
    [key: string]: unknown;
  };
}

// Response types
export interface ApiResponse<T = unknown> {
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

// Handler types
export type ApiHandler<TRequest = unknown, TResponse = unknown> = (
  request: ApiRequest<TRequest>,
  context: ApiContext
) => Promise<ApiResponse<TResponse>>;

// Route types
export interface RouteConfig {
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  path: string;
  handler: ApiHandler;
  middleware?: ApiHandler[];
  validation?: {
    body?: unknown;
    query?: unknown;
    params?: unknown;
  };
}

// Middleware types
export type Middleware = (request: ApiRequest, context: ApiContext, next: () => Promise<ApiResponse>) => Promise<ApiResponse>;

// Validation types
export interface ValidationSchema {
  body?: unknown;
  query?: unknown;
  params?: unknown;
}

// Sort types
export interface SortConfig<T> {
  field: keyof T;
  order: 'asc' | 'desc';
}

// Filter types
export interface FilterConfig<T> {
  field: keyof T;
  operator: 'eq' | 'neq' | 'gt' | 'gte' | 'lt' | 'lte' | 'like' | 'in' | 'notIn';
  value: unknown;
}

// Query builder types
export interface QueryConfig<T> {
  filters?: FilterConfig<T>[];
  sorts?: SortConfig<T>[];
  pagination?: PaginationParams;
  include?: string[];
}

// Cache types
export interface CacheOptions {
  key: string;
  ttl?: number; // in seconds
  namespace?: string;
}

// Rate limit types
export interface RateLimitOptions {
  maxRequests: number;
  window: number; // in seconds
  key: string;
}
