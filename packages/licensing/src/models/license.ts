import { LicenseType, School } from '@gbtecnologia/shared/types';

// Modelo de dados da licença
export interface License {
  licenseKey: string;
  schoolId: string;
  school?: School;
  licenseType: LicenseType;
  maxUsers: number;
  maxSchools: number;
  expiresAt?: Date | string;
  signature: string;
  createdAt: Date | string;
  isActive: boolean;
}

// Dados para geração de licença
export interface GenerateLicenseInput {
  schoolId: string;
  licenseType: LicenseType;
  maxUsers?: number;
  maxSchools?: number;
  expiresAt?: Date | string;
}

// Resultado da validação
export interface ValidationResult {
  isValid: boolean;
  license?: License;
  error?: string;
}

// Status da licença
export interface LicenseStatus {
  isValid: boolean;
  isExpired: boolean;
  isActive: boolean;
  daysUntilExpiry?: number;
  userCount: number;
  maxUsers: number;
  schoolCount: number;
  maxSchools: number;
}
