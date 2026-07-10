// Tipos compartilhados entre todos os apps

// Usuário
export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  avatar?: string;
  roles: string[];
  schoolId: string;
  isActive: boolean;
  lastLogin?: Date | string;
  createdAt: Date | string;
  updatedAt: Date | string;
}

// Escola
export type LicenseType = 'Free' | 'Basic' | 'Pro' | 'Enterprise';

export interface School {
  id: string;
  name: string;
  licenseKey?: string;
  licenseType: LicenseType;
  maxUsers: number;
  maxSchools: number;
  expiresAt?: Date | string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  phone?: string;
  logo?: string;
  isActive: boolean;
  createdAt: Date | string;
  updatedAt: Date | string;
}

// Autenticação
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

// Licença
export interface LicenseData {
  licenseKey: string;
  schoolId: string;
  licenseType: LicenseType;
  maxUsers: number;
  maxSchools: number;
  expiresAt?: Date | string;
  signature: string;
}

// Respostas da API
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

// Erros
export interface ApiError {
  statusCode: number;
  message: string;
  error?: string;
}

// Eventos (para Electron e Mobile)
export type AppEvent = {
  type: 'online' | 'offline' | 'sync:start' | 'sync:complete' | 'sync:error';
  payload?: any;
};

// Status de sincronização
export type SyncStatus = {
  isOnline: boolean;
  lastSync: Date | string | null;
  pendingChanges: number;
  isSyncing: boolean;
};
