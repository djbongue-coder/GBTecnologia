import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AppConfigService {
  constructor(private readonly configService: ConfigService) {}

  // Configurações do banco de dados
  get dbHost(): string {
    return this.configService.get<string>('DB_HOST') || 'localhost';
  }

  get dbPort(): number {
    return parseInt(this.configService.get<string>('DB_PORT') || '5432');
  }

  get dbUsername(): string {
    return this.configService.get<string>('DB_USERNAME') || 'postgres';
  }

  get dbPassword(): string {
    return this.configService.get<string>('DB_PASSWORD') || 'postgres';
  }

  get dbName(): string {
    return this.configService.get<string>('DB_NAME') || 'gbtecnologia';
  }

  get dbSsl(): boolean {
    return this.configService.get<string>('DB_SSL') === 'true';
  }

  // Configurações do JWT
  get jwtSecret(): string {
    return this.configService.get<string>('JWT_SECRET') || 'default_secret';
  }

  get jwtExpiresIn(): string {
    return this.configService.get<string>('JWT_EXPIRES_IN') || '15m';
  }

  get jwtRefreshExpiresIn(): string {
    return this.configService.get<string>('JWT_REFRESH_EXPIRES_IN') || '7d';
  }

  // Configurações do Licenciamento
  get licenseSecret(): string {
    return this.configService.get<string>('LICENSE_SECRET') || 'default_license_secret';
  }

  // Configurações da API
  get apiPort(): number {
    return parseInt(this.configService.get<string>('API_PORT') || '3000');
  }

  get apiHost(): string {
    return this.configService.get<string>('API_HOST') || 'localhost';
  }

  // Configurações do CORS
  get corsOrigins(): string[] {
    return this.configService.get<string>('ALLOWED_ORIGINS')?.split(',') || ['*'];
  }

  // Ambiente
  get isProduction(): boolean {
    return this.configService.get<string>('NODE_ENV') === 'production';
  }

  get isDevelopment(): boolean {
    return this.configService.get<string>('NODE_ENV') === 'development';
  }

  // Verificar se todas as configurações obrigatórias estão definidas
  checkRequiredConfig(): { isValid: boolean; missing: string[] } {
    const required = [
      'JWT_SECRET',
      'LICENSE_SECRET',
      'DB_HOST',
      'DB_PORT',
      'DB_USERNAME',
      'DB_PASSWORD',
      'DB_NAME',
    ];

    const missing: string[] = [];

    for (const key of required) {
      if (!this.configService.get<string>(key)) {
        missing.push(key);
      }
    }

    return {
      isValid: missing.length === 0,
      missing,
    };
  }
}
