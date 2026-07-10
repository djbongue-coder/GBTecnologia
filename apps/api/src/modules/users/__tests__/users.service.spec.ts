import { Test, TestingModule } from '@nestjs/testing';
import { UsersService } from '../users.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { User } from '../user.entity';
import { Repository } from 'typeorm';

// Mock do Repository
const mockUsersRepository = {
  create: jest.fn(),
  save: jest.fn(),
  find: jest.fn(),
  findOne: jest.fn(),
  update: jest.fn(),
  delete: jest.fn(),
};

describe('UsersService', () => {
  let usersService: UsersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: getRepositoryToken(User),
          useValue: mockUsersRepository,
        },
      ],
    }).compile();

    usersService = module.get<UsersService>(UsersService);
    jest.clearAllMocks();
  });

  describe('create', () => {
    it('deve criar um novo usuário', async () => {
      const createUserDto = {
        email: 'test@example.com',
        password: 'hashed_password',
        name: 'Test User',
        roles: ['User'],
        schoolId: 'school_id',
      };

      const mockUser = {
        id: 'user_id',
        ...createUserDto,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockUsersRepository.create.mockReturnValue(mockUser);
      mockUsersRepository.save.mockResolvedValue(mockUser);

      const result = await usersService.create(createUserDto);

      expect(mockUsersRepository.create).toHaveBeenCalledWith(createUserDto);
      expect(mockUsersRepository.save).toHaveBeenCalledWith(mockUser);
      expect(result).toEqual(mockUser);
    });
  });

  describe('findAll', () => {
    it('deve retornar todos os usuários', async () => {
      const mockUsers = [
        {
          id: 'user_1',
          email: 'user1@example.com',
          name: 'User 1',
          roles: ['Admin'],
          schoolId: 'school_1',
        },
        {
          id: 'user_2',
          email: 'user2@example.com',
          name: 'User 2',
          roles: ['Teacher'],
          schoolId: 'school_1',
        },
      ];

      mockUsersRepository.find.mockResolvedValue(mockUsers);

      const result = await usersService.findAll();

      expect(mockUsersRepository.find).toHaveBeenCalled();
      expect(result).toEqual(mockUsers);
    });
  });

  describe('findById', () => {
    it('deve retornar usuário por ID', async () => {
      const userId = 'user_id';
      const mockUser = {
        id: userId,
        email: 'test@example.com',
        name: 'Test User',
        roles: ['User'],
        schoolId: 'school_id',
      };

      mockUsersRepository.findOne.mockResolvedValue(mockUser);

      const result = await usersService.findById(userId);

      expect(mockUsersRepository.findOne).toHaveBeenCalledWith({
        where: { id: userId },
        relations: ['school'],
      });
      expect(result).toEqual(mockUser);
    });

    it('deve retornar null se o usuário não existir', async () => {
      const userId = 'nonexistent_id';

      mockUsersRepository.findOne.mockResolvedValue(null);

      const result = await usersService.findById(userId);

      expect(result).toBeNull();
    });
  });

  describe('findByEmail', () => {
    it('deve retornar usuário por email', async () => {
      const email = 'test@example.com';
      const mockUser = {
        id: 'user_id',
        email,
        name: 'Test User',
        roles: ['User'],
        schoolId: 'school_id',
      };

      mockUsersRepository.findOne.mockResolvedValue(mockUser);

      const result = await usersService.findByEmail(email);

      expect(mockUsersRepository.findOne).toHaveBeenCalledWith({
        where: { email },
        relations: ['school'],
      });
      expect(result).toEqual(mockUser);
    });
  });

  describe('update', () => {
    it('deve atualizar usuário', async () => {
      const userId = 'user_id';
      const updateUserDto = {
        name: 'Updated Name',
        roles: ['Admin'],
      };

      const mockUser = {
        id: userId,
        email: 'test@example.com',
        name: 'Updated Name',
        roles: ['Admin'],
        schoolId: 'school_id',
      };

      mockUsersRepository.update.mockResolvedValue(undefined);
      mockUsersRepository.findOne.mockResolvedValue(mockUser);

      const result = await usersService.update(userId, updateUserDto);

      expect(mockUsersRepository.update).toHaveBeenCalledWith(userId, updateUserDto);
      expect(result).toEqual(mockUser);
    });

    it('deve lançar NotFoundException se o usuário não existir', async () => {
      const userId = 'nonexistent_id';
      const updateUserDto = {
        name: 'Updated Name',
      };

      mockUsersRepository.update.mockResolvedValue(undefined);
      mockUsersRepository.findOne.mockResolvedValue(null);

      await expect(usersService.update(userId, updateUserDto)).rejects.toThrow(
        'Usuário não encontrado.',
      );
    });
  });

  describe('delete', () => {
    it('deve deletar usuário', async () => {
      const userId = 'user_id';
      const mockUser = {
        id: userId,
        email: 'test@example.com',
        name: 'Test User',
      };

      mockUsersRepository.findOne.mockResolvedValue(mockUser);
      mockUsersRepository.delete.mockResolvedValue(undefined);

      await usersService.delete(userId);

      expect(mockUsersRepository.findOne).toHaveBeenCalledWith({
        where: { id: userId },
        relations: ['school'],
      });
      expect(mockUsersRepository.delete).toHaveBeenCalledWith(userId);
    });

    it('deve lançar NotFoundException se o usuário não existir', async () => {
      const userId = 'nonexistent_id';

      mockUsersRepository.findOne.mockResolvedValue(null);

      await expect(usersService.delete(userId)).rejects.toThrow(
        'Usuário não encontrado.',
      );
    });
  });

  describe('findBySchool', () => {
    it('deve retornar usuários por escola', async () => {
      const schoolId = 'school_id';
      const mockUsers = [
        {
          id: 'user_1',
          email: 'user1@example.com',
          name: 'User 1',
          schoolId,
        },
        {
          id: 'user_2',
          email: 'user2@example.com',
          name: 'User 2',
          schoolId,
        },
      ];

      mockUsersRepository.find.mockResolvedValue(mockUsers);

      const result = await usersService.findBySchool(schoolId);

      expect(mockUsersRepository.find).toHaveBeenCalledWith({
        where: { schoolId },
        relations: ['school'],
      });
      expect(result).toEqual(mockUsers);
    });
  });
});
