// Tipos para Usuário
export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  avatar?: string;
  roles: string[];
  schoolId: string;
  isActive: boolean;
  lastLogin?: Date;
  createdAt: Date;
  updatedAt: Date;
}

// Tipos para Escola
export type LicenseType = 'Free' | 'Basic' | 'Pro' | 'Enterprise';

export interface School {
  id: string;
  name: string;
  licenseKey?: string;
  licenseType: LicenseType;
  maxUsers: number;
  maxSchools: number;
  expiresAt?: Date;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  phone?: string;
  logo?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Tipos para Autenticação
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  email: string;
  name: string;
  password: string;
  schoolId?: string;
  roles?: string[];
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface AuthState {
  user: User | null;
  tokens: AuthTokens | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// Tipos para Licença
export interface LicenseData {
  licenseKey: string;
  schoolId: string;
  licenseType: LicenseType;
  maxUsers: number;
  maxSchools: number;
  expiresAt?: Date;
  signature: string;
}

// Tipos para API
export interface ApiResponse<T> {
  data?: T;
  message?: string;
  statusCode?: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

// Tipos para Erros
export interface ApiError {
  statusCode: number;
  message: string;
  error?: string;
}
