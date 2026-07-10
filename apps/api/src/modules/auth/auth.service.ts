import {
  Injectable,
  UnauthorizedException,
  ConflictException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';
import { User } from '../users/user.entity';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

export interface JwtPayload {
  sub: string;
  email: string;
  schoolId: string;
  roles: string[];
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  // Registrar um novo usuário
  async register(registerDto: RegisterDto): Promise<AuthTokens> {
    // Verificar se o email já existe
    const existingUser = await this.usersService.findByEmail(registerDto.email);
    if (existingUser) {
      throw new ConflictException('Email já está em uso.');
    }

    // Criptografar a senha
    const hashedPassword = await bcrypt.hash(registerDto.password, 10);

    // Criar o usuário
    const user = await this.usersService.create({
      ...registerDto,
      password: hashedPassword,
    });

    // Gerar tokens
    return this.generateTokens(user);
  }

  // Login
  async login(loginDto: LoginDto): Promise<AuthTokens> {
    const user = await this.usersService.findByEmail(loginDto.email);
    if (!user) {
      throw new UnauthorizedException('Credenciais inválidas.');
    }

    // Verificar senha
    const isPasswordValid = await bcrypt.compare(loginDto.password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Credenciais inválidas.');
    }

    // Gerar tokens
    return this.generateTokens(user);
  }

  // Gerar tokens JWT
  private generateTokens(user: User): AuthTokens {
    const payload: JwtPayload = {
      sub: user.id,
      email: user.email,
      schoolId: user.schoolId,
      roles: user.roles,
    };

    const accessToken = this.jwtService.sign(payload);

    // Gerar refresh token com expiração maior
    const refreshToken = this.jwtService.sign(payload, {
      expiresIn: this.configService.get<string>('JWT_REFRESH_EXPIRES_IN') || '7d',
    });

    return { accessToken, refreshToken };
  }

  // Validar usuário pelo payload do JWT
  async validateUser(payload: JwtPayload): Promise<User | null> {
    return this.usersService.findById(payload.sub);
  }

  // Refresh token
  async refreshTokens(refreshToken: string): Promise<AuthTokens> {
    try {
      const payload = this.jwtService.verify(refreshToken);
      const user = await this.validateUser(payload);
      if (!user) {
        throw new UnauthorizedException('Usuário não encontrado.');
      }
      return this.generateTokens(user);
    } catch (error) {
      throw new UnauthorizedException('Token de refresh inválido ou expirado.');
    }
  }
}
