import { License, ValidationResult, LicenseStatus } from '../models/license';
import { licenseGenerator } from '../generators/license-key';

// Validador de licenças
export class LicenseValidator {
  // Validar uma licença
  validate(license: License): ValidationResult {
    // Verificar assinatura
    const isSignatureValid = licenseGenerator.verifySignature(license);
    if (!isSignatureValid) {
      return {
        isValid: false,
        error: 'Assinatura inválida.',
      };
    }

    // Verificar se está ativa
    if (!license.isActive) {
      return {
        isValid: false,
        error: 'Licença inativa.',
      };
    }

    // Verificar se expirou
    if (license.expiresAt) {
      const expiresAt = new Date(license.expiresAt);
      if (expiresAt < new Date()) {
        return {
          isValid: false,
          error: 'Licença expirada.',
        };
      }
    }

    return {
      isValid: true,
      license,
    };
  }

  // Validar licença offline (apenas assinatura)
  validateOffline(license: License): boolean {
    return licenseGenerator.verifySignature(license);
  }

  // Obter status da licença
  getStatus(license: License, currentUserCount: number = 0, currentSchoolCount: number = 1): LicenseStatus {
    const now = new Date();
    const expiresAt = license.expiresAt ? new Date(license.expiresAt) : null;

    // Verificar se expirou
    const isExpired = expiresAt ? expiresAt < now : false;

    // Calcular dias até expiração
    let daysUntilExpiry: number | undefined;
    if (expiresAt) {
      const diff = expiresAt.getTime() - now.getTime();
      daysUntilExpiry = Math.ceil(diff / (1000 * 60 * 60 * 24));
    }

    // Verificar limites
    const isUserLimitExceeded = license.maxUsers !== Infinity && currentUserCount > license.maxUsers;
    const isSchoolLimitExceeded = license.maxSchools !== Infinity && currentSchoolCount > license.maxSchools;

    return {
      isValid: !isExpired && license.isActive && !isUserLimitExceeded && !isSchoolLimitExceeded,
      isExpired,
      isActive: license.isActive,
      daysUntilExpiry,
      userCount: currentUserCount,
      maxUsers: license.maxUsers,
      schoolCount: currentSchoolCount,
      maxSchools: license.maxSchools,
    };
  }

  // Validar limite de usuários
  validateUserLimit(license: License, userCount: number): boolean {
    if (license.maxUsers === Infinity) return true;
    return userCount <= license.maxUsers;
  }

  // Validar limite de escolas
  validateSchoolLimit(license: License, schoolCount: number): boolean {
    if (license.maxSchools === Infinity) return true;
    return schoolCount <= license.maxSchools;
  }
}

// Instância padrão
export const licenseValidator = new LicenseValidator();

// Funções de conveniência
export const validateLicense = (license: License): ValidationResult => {
  return licenseValidator.validate(license);
};

export const validateLicenseOffline = (license: License): boolean => {
  return licenseValidator.validateOffline(license);
};

export const getLicenseStatus = (
  license: License,
  currentUserCount: number = 0,
  currentSchoolCount: number = 1
): LicenseStatus => {
  return licenseValidator.getStatus(license, currentUserCount, currentSchoolCount);
};
