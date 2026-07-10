import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';

export interface CreateUserDto {
  email: string;
  password: string;
  name: string;
  phone?: string;
  avatar?: string;
  roles?: string[];
  schoolId?: string;
}

export interface UpdateUserDto {
  email?: string;
  password?: string;
  name?: string;
  phone?: string;
  avatar?: string;
  roles?: string[];
  schoolId?: string;
  isActive?: boolean;
}

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
  ) {}

  // Criar um novo usuário
  async create(createUserDto: CreateUserDto): Promise<User> {
    const user = this.usersRepository.create(createUserDto);
    return this.usersRepository.save(user);
  }

  // Buscar todos os usuários
  async findAll(): Promise<User[]> {
    return this.usersRepository.find({ relations: ['school'] });
  }

  // Buscar usuário por ID
  async findById(id: string): Promise<User | null> {
    return this.usersRepository.findOne({ where: { id }, relations: ['school'] });
  }

  // Buscar usuário por email
  async findByEmail(email: string): Promise<User | null> {
    return this.usersRepository.findOne({ where: { email }, relations: ['school'] });
  }

  // Atualizar usuário
  async update(id: string, updateUserDto: UpdateUserDto): Promise<User> {
    await this.usersRepository.update(id, updateUserDto);
    const user = await this.findById(id);
    if (!user) {
      throw new NotFoundException('Usuário não encontrado.');
    }
    return user;
  }

  // Deletar usuário
  async delete(id: string): Promise<void> {
    const user = await this.findById(id);
    if (!user) {
      throw new NotFoundException('Usuário não encontrado.');
    }
    await this.usersRepository.delete(id);
  }

  // Buscar usuários por escola
  async findBySchool(schoolId: string): Promise<User[]> {
    return this.usersRepository.find({ where: { schoolId }, relations: ['school'] });
  }

  // Atualizar data do último login
  async updateLastLogin(userId: string): Promise<void> {
    await this.usersRepository.update(userId, { lastLogin: new Date() });
  }
}
