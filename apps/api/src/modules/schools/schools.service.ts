import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { School, LicenseType } from './school.entity';

export interface CreateSchoolDto {
  name: string;
  licenseKey?: string;
  licenseType?: LicenseType;
  maxUsers?: number;
  maxSchools?: number;
  expiresAt?: Date;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  phone?: string;
  logo?: string;
}

export interface UpdateSchoolDto {
  name?: string;
  licenseKey?: string;
  licenseType?: LicenseType;
  maxUsers?: number;
  maxSchools?: number;
  expiresAt?: Date;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  phone?: string;
  logo?: string;
  isActive?: boolean;
}

@Injectable()
export class SchoolsService {
  constructor(
    @InjectRepository(School)
    private readonly schoolsRepository: Repository<School>,
  ) {}

  // Criar uma nova escola
  async create(createSchoolDto: CreateSchoolDto): Promise<School> {
    // Verificar se o nome já existe
    const existingSchool = await this.schoolsRepository.findOne({
      where: { name: createSchoolDto.name },
    });
    if (existingSchool) {
      throw new ConflictException('Nome da escola já está em uso.');
    }

    // Verificar se a licenseKey já existe (se fornecida)
    if (createSchoolDto.licenseKey) {
      const existingLicense = await this.schoolsRepository.findOne({
        where: { licenseKey: createSchoolDto.licenseKey },
      });
      if (existingLicense) {
        throw new ConflictException('Chave de licença já está em uso.');
      }
    }

    const school = this.schoolsRepository.create(createSchoolDto);
    return this.schoolsRepository.save(school);
  }

  // Buscar todas as escolas
  async findAll(): Promise<School[]> {
    return this.schoolsRepository.find();
  }

  // Buscar escola por ID
  async findById(id: string): Promise<School | null> {
    return this.schoolsRepository.findOne({ where: { id }, relations: ['users'] });
  }

  // Buscar escola por licenseKey
  async findByLicenseKey(licenseKey: string): Promise<School | null> {
    return this.schoolsRepository.findOne({ where: { licenseKey } });
  }

  // Atualizar escola
  async update(id: string, updateSchoolDto: UpdateSchoolDto): Promise<School> {
    await this.schoolsRepository.update(id, updateSchoolDto);
    const school = await this.findById(id);
    if (!school) {
      throw new NotFoundException('Escola não encontrada.');
    }
    return school;
  }

  // Deletar escola
  async delete(id: string): Promise<void> {
    const school = await this.findById(id);
    if (!school) {
      throw new NotFoundException('Escola não encontrada.');
    }
    await this.schoolsRepository.delete(id);
  }

  // Verificar se a licença está válida
  async validateLicense(schoolId: string): Promise<boolean> {
    const school = await this.findById(schoolId);
    if (!school) {
      return false;
    }

    // Verificar se a licença expirou
    if (school.expiresAt && new Date(school.expiresAt) < new Date()) {
      return false;
    }

    // Verificar se a escola está ativa
    if (!school.isActive) {
      return false;
    }

    return true;
  }

  // Obter limites da licença
  async getLicenseLimits(schoolId: string): Promise<{
    maxUsers: number;
    maxSchools: number;
    currentUsers: number;
  }> {
    const school = await this.findById(schoolId);
    if (!school) {
      throw new NotFoundException('Escola não encontrada.');
    }

    const currentUsers = school.users?.length || 0;

    return {
      maxUsers: school.maxUsers || Infinity,
      maxSchools: school.maxSchools || 1,
      currentUsers,
    };
  }
}
