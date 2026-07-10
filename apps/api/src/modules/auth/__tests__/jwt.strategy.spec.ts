import { Test, TestingModule } from '@nestjs/testing';
import { JwtStrategy } from '../strategies/jwt.strategy';
import { AuthService } from '../auth.service';
import { ConfigService } from '@nestjs/config';

// Mock do AuthService
const mockAuthService = {
  validateUser: jest.fn(),
};

// Mock do ConfigService
const mockConfigService = {
  get: jest.fn((key: string) => {
    if (key === 'JWT_SECRET') return 'test_secret';
    return null;
  }),
};

describe('JwtStrategy', () => {
  let jwtStrategy: JwtStrategy;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        JwtStrategy,
        { provide: AuthService, useValue: mockAuthService },
        { provide: ConfigService, useValue: mockConfigService },
      ],
    }).compile();

    jwtStrategy = module.get<JwtStrategy>(JwtStrategy);
    jest.clearAllMocks();
  });

  describe('validate', () => {
    it('deve validar payload e retornar usuário', async () => {
      const payload = {
        sub: 'user_id',
        email: 'test@example.com',
        schoolId: 'school_id',
        roles: ['User'],
      };

      const mockUser = {
        id: payload.sub,
        email: payload.email,
        name: 'Test User',
        roles: payload.roles,
        schoolId: payload.schoolId,
      };

      mockAuthService.validateUser.mockResolvedValue(mockUser);

      const result = await jwtStrategy.validate(payload);

      expect(mockAuthService.validateUser).toHaveBeenCalledWith(payload);
      expect(result).toEqual(mockUser);
    });

    it('deve lançar UnauthorizedException se o usuário não existir', async () => {
      const payload = {
        sub: 'nonexistent_id',
        email: 'test@example.com',
        schoolId: 'school_id',
        roles: ['User'],
      };

      mockAuthService.validateUser.mockResolvedValue(null);

      await expect(jwtStrategy.validate(payload)).rejects.toThrow(
        'Usuário não encontrado.',
      );
    });
  });
});
