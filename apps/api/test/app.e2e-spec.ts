import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';

describe('AppController (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  describe('Health', () => {
    it('/health (GET) - deve retornar status ok', () => {
      return request(app.getHttpServer())
        .get('/health')
        .expect(200)
        .expect((res) => {
          expect(res.body.status).toBe('ok');
          expect(res.body).toHaveProperty('timestamp');
          expect(res.body).toHaveProperty('environment');
          expect(res.body).toHaveProperty('version');
        });
    });

    it('/health/db (GET) - deve retornar status do banco', () => {
      return request(app.getHttpServer())
        .get('/health/db')
        .expect(200)
        .expect((res) => {
          expect(res.body.status).toBe('ok');
          expect(res.body).toHaveProperty('database');
        });
    });
  });

  describe('Auth', () => {
    it('/auth/register (POST) - deve registrar um novo usuário', () => {
      const registerDto = {
        email: `test-${Date.now()}@example.com`,
        name: 'Test User',
        password: 'password123',
      };

      return request(app.getHttpServer())
        .post('/auth/register')
        .send(registerDto)
        .expect(201)
        .expect((res) => {
          expect(res.body).toHaveProperty('message');
          expect(res.body).toHaveProperty('accessToken');
          expect(res.body).toHaveProperty('refreshToken');
        });
    });

    it('/auth/login (POST) - deve fazer login com sucesso', async () => {
      // Primeiro, registrar um usuário
      const registerDto = {
        email: `login-test-${Date.now()}@example.com`,
        name: 'Login Test User',
        password: 'password123',
      };

      await request(app.getHttpServer())
        .post('/auth/register')
        .send(registerDto);

      // Depois, fazer login
      const loginDto = {
        email: registerDto.email,
        password: registerDto.password,
      };

      return request(app.getHttpServer())
        .post('/auth/login')
        .send(loginDto)
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveProperty('message');
          expect(res.body).toHaveProperty('accessToken');
          expect(res.body).toHaveProperty('refreshToken');
        });
    });

    it('/auth/login (POST) - deve falhar com credenciais inválidas', () => {
      const loginDto = {
        email: 'nonexistent@example.com',
        password: 'wrongpassword',
      };

      return request(app.getHttpServer())
        .post('/auth/login')
        .send(loginDto)
        .expect(401)
        .expect((res) => {
          expect(res.body.message).toContain('Credenciais inválidas');
        });
    });
  });

  describe('Users', () => {
    let accessToken: string;

    beforeAll(async () => {
      // Registrar e fazer login para obter token
      const registerDto = {
        email: `users-test-${Date.now()}@example.com`,
        name: 'Users Test User',
        password: 'password123',
        roles: ['Super Admin'],
      };

      await request(app.getHttpServer())
        .post('/auth/register')
        .send(registerDto);

      const loginDto = {
        email: registerDto.email,
        password: registerDto.password,
      };

      const response = await request(app.getHttpServer())
        .post('/auth/login')
        .send(loginDto);

      accessToken = response.body.accessToken;
    });

    it('/users/me (GET) - deve retornar dados do usuário autenticado', () => {
      return request(app.getHttpServer())
        .get('/users/me')
        .set('Authorization', `Bearer ${accessToken}`)
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveProperty('user');
          expect(res.body.user).toHaveProperty('email');
          expect(res.body.user).toHaveProperty('name');
        });
    });

    it('/users (GET) - deve listar usuários (apenas Super Admin)', () => {
      return request(app.getHttpServer())
        .get('/users')
        .set('Authorization', `Bearer ${accessToken}`)
        .expect(200)
        .expect((res) => {
          expect(Array.isArray(res.body)).toBe(true);
        });
    });
  });

  describe('Schools', () => {
    let accessToken: string;

    beforeAll(async () => {
      // Registrar e fazer login para obter token
      const registerDto = {
        email: `schools-test-${Date.now()}@example.com`,
        name: 'Schools Test User',
        password: 'password123',
        roles: ['Super Admin'],
      };

      await request(app.getHttpServer())
        .post('/auth/register')
        .send(registerDto);

      const loginDto = {
        email: registerDto.email,
        password: registerDto.password,
      };

      const response = await request(app.getHttpServer())
        .post('/auth/login')
        .send(loginDto);

      accessToken = response.body.accessToken;
    });

    it('/schools (GET) - deve listar escolas', () => {
      return request(app.getHttpServer())
        .get('/schools')
        .set('Authorization', `Bearer ${accessToken}`)
        .expect(200)
        .expect((res) => {
          expect(Array.isArray(res.body)).toBe(true);
        });
    });

    it('/schools/me (GET) - deve retornar escola do usuário', () => {
      return request(app.getHttpServer())
        .get('/schools/me')
        .set('Authorization', `Bearer ${accessToken}`)
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveProperty('id');
          expect(res.body).toHaveProperty('name');
        });
    });
  });
});
