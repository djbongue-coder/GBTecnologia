import jwt from 'jsonwebtoken';
import { User } from '@gbtecnologia/shared/types';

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

// Chave secreta (deve ser configurada via variáveis de ambiente)
let JWT_SECRET: string = process.env.JWT_SECRET || 'default_secret';
let JWT_REFRESH_SECRET: string = process.env.JWT_REFRESH_SECRET || 'default_refresh_secret';

// Configurar chaves
 export const configureJwt = (secret: string, refreshSecret?: string) => {
  JWT_SECRET = secret;
  JWT_REFRESH_SECRET = refreshSecret || secret;
};

// Gerar tokens JWT
export const generateTokens = (user: User): AuthTokens => {
  const payload: JwtPayload = {
    sub: user.id,
    email: user.email,
    schoolId: user.schoolId,
    roles: user.roles,
  };

  const accessToken = jwt.sign(payload, JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '15m',
  });

  const refreshToken = jwt.sign(payload, JWT_REFRESH_SECRET, {
    expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
  });

  return { accessToken, refreshToken };
};

// Validar token JWT
export const validateToken = (token: string): JwtPayload | null => {
  try {
    return jwt.verify(token, JWT_SECRET) as JwtPayload;
  } catch (error) {
    return null;
  }
};

// Validar refresh token
export const validateRefreshToken = (token: string): JwtPayload | null => {
  try {
    return jwt.verify(token, JWT_REFRESH_SECRET) as JwtPayload;
  } catch (error) {
    return null;
  }
};

// Decodificar token (sem validação)
export const decodeToken = (token: string): JwtPayload | null => {
  try {
    return jwt.decode(token) as JwtPayload;
  } catch (error) {
    return null;
  }
};
