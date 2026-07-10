import crypto from 'crypto';
import { GenerateLicenseInput, License } from '../models/license';
import { LICENSE_LIMITS, LICENSE_TYPES } from '@gbtecnologia/shared/constants';

// Configuração
export interface LicenseGeneratorConfig {
  prefix: string;
  separator: string;
  secret: string;
}

const defaultConfig: LicenseGeneratorConfig = {
  prefix: 'GBTEC',
  separator: '-',
  secret: process.env.LICENSE_SECRET || 'default_license_secret',
};

// Gerador de chaves de licença
export class LicenseGenerator {
  private config: LicenseGeneratorConfig;

  constructor(config: Partial<LicenseGeneratorConfig> = {}) {
    this.config = { ...defaultConfig, ...config };
  }

  // Gerar uma nova chave de licença
  generate(input: GenerateLicenseInput): License {
    const licenseKey = this.generateKey();
    const licenseType = input.licenseType || LICENSE_TYPES.FREE;
    const maxUsers = input.maxUsers || LICENSE_LIMITS[licenseType].maxUsers;
    const maxSchools = input.maxSchools || LICENSE_LIMITS[licenseType].maxSchools;
    const expiresAt = input.expiresAt;

    const licenseData = {
      licenseKey,
      schoolId: input.schoolId,
      licenseType,
      maxUsers,
      maxSchools,
      expiresAt,
    };

    const signature = this.generateSignature(licenseData);

    return {
      ...licenseData,
      signature,
      createdAt: new Date(),
      isActive: true,
    };
  }

  // Gerar a parte aleatória da chave
  private generateKey(): string {
    const parts = [];
    for (let i = 0; i < 4; i++) {
      parts.push(this.generateRandomPart());
    }
    return `${this.config.prefix}${this.config.separator}${parts.join(this.config.separator)}`;
  }

  // Gerar uma parte aleatória (4 caracteres)
  private generateRandomPart(): string {
    return crypto.randomBytes(2).toString('hex').toUpperCase();
  }

  // Gerar assinatura digital
  private generateSignature(data: Omit<License, 'signature' | 'createdAt' | 'isActive'>): string {
    const hmac = crypto.createHmac('sha256', this.config.secret);
    const dataString = JSON.stringify(data);
    hmac.update(dataString);
    return hmac.digest('hex');
  }

  // Validar assinatura
  verifySignature(license: License): boolean {
    const hmac = crypto.createHmac('sha256', this.config.secret);
    const { signature, createdAt, isActive, ...data } = license;
    const dataString = JSON.stringify(data);
    hmac.update(dataString);
    const expectedSignature = hmac.digest('hex');
    return expectedSignature === signature;
  }
}

// Instância padrão
export const licenseGenerator = new LicenseGenerator();

// Função de conveniência
export const generateLicense = (input: GenerateLicenseInput): License => {
  return licenseGenerator.generate(input);
};
