import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from '../auth.controller';
import { AuthService } from '../auth.service';
import { JwtAuthGuard } from '../guards/jwt-auth.guard';

// Mock do AuthService
const mockAuthService = {
  register: jest.fn(),
  login: jest.fn(),
  refreshTokens: jest.fn(),
  validateUser: jest.fn(),
};

// Mock do JwtAuthGuard
const mockJwtAuthGuard = {
  canActivate: jest.fn(() => true),
};

describe('AuthController', () => {
  let authController: AuthController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        { provide: AuthService, useValue: mockAuthService },
      ],
    })
      .overrideGuard(JwtAuthGuard)
      .useValue(mockJwtAuthGuard)
      .compile();

    authController = module.get<AuthController>(AuthController);
    jest.clearAllMocks();
  });

  describe('register', () => {
    it('deve registrar um novo usuário', async () => {
      const registerDto = {
        email: 'test@example.com',
        name: 'Test User',
        password: 'password123',
      };

      const mockTokens = {
        accessToken: 'access_token',
        refreshToken: 'refresh_token',
      };

      mockAuthService.register.mockResolvedValue(mockTokens);

      const result = await authController.register(registerDto);

      expect(mockAuthService.register).toHaveBeenCalledWith(registerDto);
      expect(result).toEqual({
        message: 'Usuário criado com sucesso.',
        ...mockTokens,
      });
    });
  });

  describe('login', () => {
    it('deve fazer login com sucesso', async () => {
      const loginDto = {
        email: 'test@example.com',
        password: 'password123',
      };

      const mockTokens = {
        accessToken: 'access_token',
        refreshToken: 'refresh_token',
      };

      mockAuthService.login.mockResolvedValue(mockTokens);

      const result = await authController.login(loginDto);

      expect(mockAuthService.login).toHaveBeenCalledWith(loginDto);
      expect(result).toEqual({
        message: 'Login realizado com sucesso.',
        ...mockTokens,
      });
    });
  });

  describe('refreshTokens', () => {
    it('deve atualizar tokens com sucesso', async () => {
      const refreshTokenDto = {
        refreshToken: 'valid_refresh_token',
      };

      const mockTokens = {
        accessToken: 'new_access_token',
        refreshToken: 'new_refresh_token',
      };

      mockAuthService.refreshTokens.mockResolvedValue(mockTokens);

      const result = await authController.refreshTokens(refreshTokenDto);

      expect(mockAuthService.refreshTokens).toHaveBeenCalledWith(
        refreshTokenDto.refreshToken,
      );
      expect(result).toEqual({
        message: 'Tokens atualizados com sucesso.',
        ...mockTokens,
      });
    });
  });

  describe('getMe', () => {
    it('deve retornar dados do usuário autenticado', async () => {
      const mockRequest = {
        user: {
          id: 'user_id',
          email: 'test@example.com',
          name: 'Test User',
          roles: ['User'],
          schoolId: 'school_id',
        },
      };

      const result = await authController.getMe(mockRequest);

      expect(result).toEqual({
        user: mockRequest.user,
      });
    });
  });
});
