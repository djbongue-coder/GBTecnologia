import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from '../auth.service';
import { UsersService } from '../../users/users.service';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';

// Mock do UsersService
const mockUsersService = {
  findByEmail: jest.fn(),
  findById: jest.fn(),
  create: jest.fn(),
};

// Mock do JwtService
const mockJwtService = {
  sign: jest.fn(),
  verify: jest.fn(),
};

// Mock do ConfigService
const mockConfigService = {
  get: jest.fn((key: string) => {
    if (key === 'JWT_SECRET') return 'test_secret';
    if (key === 'JWT_EXPIRES_IN') return '15m';
    if (key === 'JWT_REFRESH_EXPIRES_IN') return '7d';
    return null;
  }),
};

describe('AuthService', () => {
  let authService: AuthService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: UsersService, useValue: mockUsersService },
        { provide: JwtService, useValue: mockJwtService },
        { provide: ConfigService, useValue: mockConfigService },
      ],
    }).compile();

    authService = module.get<AuthService>(AuthService);
    jest.clearAllMocks();
  });

  describe('register', () => {
    it('deve registrar um novo usuário com sucesso', async () => {
      const registerDto = {
        email: 'test@example.com',
        name: 'Test User',
        password: 'password123',
        roles: ['User'],
      };

      const hashedPassword = await bcrypt.hash('password123', 10);
      const mockUser = {
        id: 'user_id',
        ...registerDto,
        password: hashedPassword,
        schoolId: null,
      };

      mockUsersService.findByEmail.mockResolvedValue(null);
      mockUsersService.create.mockResolvedValue(mockUser);
      mockJwtService.sign.mockReturnValue('access_token');

      const result = await authService.register(registerDto);

      expect(mockUsersService.findByEmail).toHaveBeenCalledWith(registerDto.email);
      expect(mockUsersService.create).toHaveBeenCalled();
      expect(result).toEqual({
        accessToken: 'access_token',
        refreshToken: expect.any(String),
      });
    });

    it('deve lançar ConflictException se o email já existir', async () => {
      const registerDto = {
        email: 'existing@example.com',
        name: 'Existing User',
        password: 'password123',
      };

      const existingUser = {
        id: 'existing_id',
        email: registerDto.email,
        name: 'Existing User',
        password: 'hashed_password',
      };

      mockUsersService.findByEmail.mockResolvedValue(existingUser);

      await expect(authService.register(registerDto)).rejects.toThrow(
        'Email já está em uso.',
      );
    });
  });

  describe('login', () => {
    it('deve fazer login com sucesso', async () => {
      const loginDto = {
        email: 'test@example.com',
        password: 'password123',
      };

      const hashedPassword = await bcrypt.hash('password123', 10);
      const mockUser = {
        id: 'user_id',
        email: loginDto.email,
        password: hashedPassword,
        name: 'Test User',
        roles: ['User'],
        schoolId: 'school_id',
      };

      mockUsersService.findByEmail.mockResolvedValue(mockUser);
      mockJwtService.sign.mockReturnValue('access_token');

      const result = await authService.login(loginDto);

      expect(mockUsersService.findByEmail).toHaveBeenCalledWith(loginDto.email);
      expect(result).toEqual({
        accessToken: 'access_token',
        refreshToken: expect.any(String),
      });
    });

    it('deve lançar UnauthorizedException se o usuário não existir', async () => {
      const loginDto = {
        email: 'nonexistent@example.com',
        password: 'password123',
      };

      mockUsersService.findByEmail.mockResolvedValue(null);

      await expect(authService.login(loginDto)).rejects.toThrow(
        'Credenciais inválidas.',
      );
    });

    it('deve lançar UnauthorizedException se a senha for inválida', async () => {
      const loginDto = {
        email: 'test@example.com',
        password: 'wrong_password',
      };

      const mockUser = {
        id: 'user_id',
        email: loginDto.email,
        password: await bcrypt.hash('correct_password', 10),
        name: 'Test User',
        roles: ['User'],
        schoolId: 'school_id',
      };

      mockUsersService.findByEmail.mockResolvedValue(mockUser);

      await expect(authService.login(loginDto)).rejects.toThrow(
        'Credenciais inválidas.',
      );
    });
  });

  describe('validateUser', () => {
    it('deve validar usuário pelo payload do JWT', async () => {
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

      mockUsersService.findById.mockResolvedValue(mockUser);

      const result = await authService.validateUser(payload);

      expect(mockUsersService.findById).toHaveBeenCalledWith(payload.sub);
      expect(result).toEqual(mockUser);
    });

    it('deve retornar null se o usuário não existir', async () => {
      const payload = {
        sub: 'nonexistent_id',
        email: 'test@example.com',
        schoolId: 'school_id',
        roles: ['User'],
      };

      mockUsersService.findById.mockResolvedValue(null);

      const result = await authService.validateUser(payload);

      expect(result).toBeNull();
    });
  });

  describe('refreshTokens', () => {
    it('deve atualizar tokens com sucesso', async () => {
      const refreshToken = 'valid_refresh_token';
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

      mockJwtService.verify.mockReturnValue(payload);
      mockUsersService.findById.mockResolvedValue(mockUser);
      mockJwtService.sign.mockReturnValue('new_access_token');

      const result = await authService.refreshTokens(refreshToken);

      expect(mockJwtService.verify).toHaveBeenCalledWith(refreshToken);
      expect(result).toEqual({
        accessToken: 'new_access_token',
        refreshToken: expect.any(String),
      });
    });

    it('deve lançar UnauthorizedException se o refresh token for inválido', async () => {
      const refreshToken = 'invalid_refresh_token';

      mockJwtService.verify.mockImplementation(() => {
        throw new Error('Invalid token');
      });

      await expect(authService.refreshTokens(refreshToken)).rejects.toThrow(
        'Token de refresh inválido ou expirado.',
      );
    });

    it('deve lançar UnauthorizedException se o usuário não existir', async () => {
      const refreshToken = 'valid_refresh_token';
      const payload = {
        sub: 'nonexistent_id',
        email: 'test@example.com',
        schoolId: 'school_id',
        roles: ['User'],
      };

      mockJwtService.verify.mockReturnValue(payload);
      mockUsersService.findById.mockResolvedValue(null);

      await expect(authService.refreshTokens(refreshToken)).rejects.toThrow(
        'Usuário não encontrado.',
      );
    });
  });
});
