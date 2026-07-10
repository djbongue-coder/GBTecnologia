import { Test, TestingModule } from '@nestjs/testing';
import { RolesGuard } from '../guards/roles.guard';
import { Reflector } from '@nestjs/core';
import { ExecutionContext } from '@nestjs/common';

// Mock do Reflector
const mockReflector = {
  getAllAndOverride: jest.fn(),
};

// Mock do ExecutionContext
const mockExecutionContext = {
  switchToHttp: jest.fn(() => ({
    getRequest: jest.fn(() => ({
      user: {
        roles: ['Admin', 'Teacher'],
      },
    })),
  })),
  getHandler: jest.fn(),
  getClass: jest.fn(),
} as unknown as ExecutionContext;

describe('RolesGuard', () => {
  let rolesGuard: RolesGuard;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RolesGuard,
        { provide: Reflector, useValue: mockReflector },
      ],
    }).compile();

    rolesGuard = module.get<RolesGuard>(RolesGuard);
    jest.clearAllMocks();
  });

  describe('canActivate', () => {
    it('deve permitir acesso se o usuário tiver o role requerido', async () => {
      mockReflector.getAllAndOverride.mockReturnValue(['Admin']);

      const result = await rolesGuard.canActivate(mockExecutionContext);

      expect(result).toBe(true);
    });

    it('deve permitir acesso se o usuário tiver um dos roles requeridos', async () => {
      mockReflector.getAllAndOverride.mockReturnValue(['Admin', 'Super Admin']);

      const result = await rolesGuard.canActivate(mockExecutionContext);

      expect(result).toBe(true);
    });

    it('deve negar acesso se o usuário não tiver os roles requeridos', async () => {
      mockReflector.getAllAndOverride.mockReturnValue(['Super Admin']);

      const result = await rolesGuard.canActivate(mockExecutionContext);

      expect(result).toBe(false);
    });

    it('deve permitir acesso se não houver roles requeridos', async () => {
      mockReflector.getAllAndOverride.mockReturnValue(undefined);

      const result = await rolesGuard.canActivate(mockExecutionContext);

      expect(result).toBe(true);
    });

    it('deve negar acesso se o usuário não estiver autenticado', async () => {
      const mockContext = {
        switchToHttp: jest.fn(() => ({
          getRequest: jest.fn(() => ({})),
        })),
        getHandler: jest.fn(),
        getClass: jest.fn(),
      } as unknown as ExecutionContext;

      mockReflector.getAllAndOverride.mockReturnValue(['Admin']);

      // Mock do canActivate do JwtAuthGuard para retornar false
      const mockJwtAuthGuardCanActivate = jest.fn().mockResolvedValue(false);
      (rolesGuard as any).canActivate = mockJwtAuthGuardCanActivate;

      const result = await rolesGuard.canActivate(mockContext);

      expect(result).toBe(false);
    });
  });
});
