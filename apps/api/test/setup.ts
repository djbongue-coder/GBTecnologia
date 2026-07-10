import { Test } from '@nestjs/testing';
import { ConfigModule } from '@nestjs/config';

// Configuração global para testes
beforeAll(async () => {
  // Mock do ConfigModule para testes
  process.env.JWT_SECRET = 'test_secret';
  process.env.JWT_EXPIRES_IN = '15m';
  process.env.JWT_REFRESH_EXPIRES_IN = '7d';
  process.env.LICENSE_SECRET = 'test_license_secret';
  process.env.DB_HOST = 'localhost';
  process.env.DB_PORT = '5432';
  process.env.DB_USERNAME = 'postgres';
  process.env.DB_PASSWORD = 'postgres';
  process.env.DB_NAME = 'gbtecnologia_test';
  process.env.NODE_ENV = 'test';
});

afterAll(async () => {
  // Limpar mocks
  jest.clearAllMocks();
});
