import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as crypto from 'crypto';
import { SchoolsService } from '../schools/schools.service';
import { School, LicenseType } from '../schools/school.entity';

export interface GenerateLicenseDto {
  schoolId: string;
  licenseType: LicenseType;
  maxUsers?: number;
  maxSchools?: number;
  expiresAt?: Date;
}

export interface LicenseData {
  licenseKey: string;
  schoolId: string;
  licenseType: LicenseType;
  maxUsers: number;
  maxSchools: number;
  expiresAt?: Date;
  signature: string;
}

@Injectable()
export class LicensingService {
  private readonly LICENSE_PREFIX = 'GBTEC';
  private readonly LICENSE_SEPARATOR = '-';

  constructor(
    private readonly configService: ConfigService,
    private readonly schoolsService: SchoolsService,
  ) {}

  // Gerar uma nova chave de licença
  async generateLicense(generateLicenseDto: GenerateLicenseDto): Promise<LicenseData> {
    const school = await this.schoolsService.findById(generateLicenseDto.schoolId);
    if (!school) {
      throw new NotFoundException('Escola não encontrada.');
    }

    // Verificar se a escola já tem uma licença
    if (school.licenseKey) {
      throw new ConflictException('Esta escola já possui uma licença.');
    }

    // Gerar partes aleatórias para a chave
    const part1 = this.generateRandomPart();
    const part2 = this.generateRandomPart();
    const part3 = this.generateRandomPart();
    const part4 = this.generateRandomPart();

    const licenseKey = `${this.LICENSE_PREFIX}${this.LICENSE_SEPARATOR}${part1}${this.LICENSE_SEPARATOR}${part2}${this.LICENSE_SEPARATOR}${part3}${this.LICENSE_SEPARATOR}${part4}`;

    // Criar os dados da licença
    const licenseData: Omit<LicenseData, 'signature'> = {
      licenseKey,
      schoolId: school.id,
      licenseType: generateLicenseDto.licenseType,
      maxUsers: generateLicenseDto.maxUsers || this.getDefaultMaxUsers(generateLicenseDto.licenseType),
      maxSchools: generateLicenseDto.maxSchools || this.getDefaultMaxSchools(generateLicenseDto.licenseType),
      expiresAt: generateLicenseDto.expiresAt,
    };

    // Gerar assinatura digital
    const signature = this.generateSignature(licenseData);

    // Atualizar a escola com a nova licença
    await this.schoolsService.update(school.id, {
      licenseKey,
      licenseType: generateLicenseDto.licenseType,
      maxUsers: licenseData.maxUsers,
      maxSchools: licenseData.maxSchools,
      expiresAt: generateLicenseDto.expiresAt,
    });

    return { ...licenseData, signature };
  }

  // Validar uma chave de licença
  async validateLicense(licenseKey: string): Promise<{
    isValid: boolean;
    data?: LicenseData;
    error?: string;
  }> {
    try {
      // Buscar escola pela chave de licença
      const school = await this.schoolsService.findByLicenseKey(licenseKey);
      if (!school) {
        return { isValid: false, error: 'Chave de licença não encontrada.' };
      }

      // Verificar se a licença expirou
      if (school.expiresAt && new Date(school.expiresAt) < new Date()) {
        return { isValid: false, error: 'Licença expirada.' };
      }

      // Verificar se a escola está ativa
      if (!school.isActive) {
        return { isValid: false, error: 'Escola inativa.' };
      }

      // Reconstruir os dados da licença
      const licenseData: LicenseData = {
        licenseKey: school.licenseKey,
        schoolId: school.id,
        licenseType: school.licenseType,
        maxUsers: school.maxUsers,
        maxSchools: school.maxSchools,
        expiresAt: school.expiresAt,
        signature: this.generateSignature({
          licenseKey: school.licenseKey,
          schoolId: school.id,
          licenseType: school.licenseType,
          maxUsers: school.maxUsers,
          maxSchools: school.maxSchools,
          expiresAt: school.expiresAt,
        }),
      };

      // Verificar assinatura (opcional, para validação offline)
      const isSignatureValid = this.verifySignature(licenseData);
      if (!isSignatureValid) {
        return { isValid: false, error: 'Assinatura inválida.' };
      }

      return { isValid: true, data: licenseData };
    } catch (error) {
      return { isValid: false, error: error.message };
    }
  }

  // Validar licença offline (usando apenas a assinatura)
  validateLicenseOffline(licenseData: LicenseData): boolean {
    return this.verifySignature(licenseData);
  }

  // Gerar uma parte aleatória para a chave de licença
  private generateRandomPart(): string {
    return crypto.randomBytes(4).toString('hex').toUpperCase();
  }

  // Obter limite padrão de usuários por tipo de licença
  private getDefaultMaxUsers(licenseType: LicenseType): number {
    const defaults: Record<LicenseType, number> = {
      Free: 50,
      Basic: 200,
      Pro: 1000,
      Enterprise: Infinity,
    };
    return defaults[licenseType] || 50;
  }

  // Obter limite padrão de escolas por tipo de licença
  private getDefaultMaxSchools(licenseType: LicenseType): number {
    const defaults: Record<LicenseType, number> = {
      Free: 1,
      Basic: 5,
      Pro: 20,
      Enterprise: Infinity,
    };
    return defaults[licenseType] || 1;
  }

  // Gerar assinatura digital para a licença
  private generateSignature(data: Omit<LicenseData, 'signature'>): string {
    const secret = this.configService.get<string>('LICENSE_SECRET') || 'default_license_secret';
    const hmac = crypto.createHmac('sha256', secret);
    const dataString = JSON.stringify(data);
    hmac.update(dataString);
    return hmac.digest('hex');
  }

  // Verificar assinatura digital
  private verifySignature(licenseData: LicenseData): boolean {
    const secret = this.configService.get<string>('LICENSE_SECRET') || 'default_license_secret';
    const hmac = crypto.createHmac('sha256', secret);
    const { signature, ...data } = licenseData;
    const dataString = JSON.stringify(data);
    hmac.update(dataString);
    const expectedSignature = hmac.digest('hex');
    return expectedSignature === signature;
  }
}
