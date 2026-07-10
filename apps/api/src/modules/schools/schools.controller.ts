import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete,
  UseGuards,
  Request,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { SchoolsService } from './schools.service';
import { School } from './school.entity';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@ApiTags('schools')
@Controller('schools')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class SchoolsController {
  constructor(private readonly schoolsService: SchoolsService) {}

  @Post()
  @Roles('Super Admin')
  @ApiOperation({ summary: 'Criar uma nova escola' })
  @ApiResponse({ status: 201, description: 'Escola criada com sucesso.' })
  async create(@Body() createSchoolDto: any) {
    return this.schoolsService.create(createSchoolDto);
  }

  @Get()
  @Roles('Super Admin', 'Admin')
  @ApiOperation({ summary: 'Listar todas as escolas' })
  @ApiResponse({ status: 200, description: 'Lista de escolas.' })
  async findAll() {
    return this.schoolsService.findAll();
  }

  @Get(':id')
  @Roles('Super Admin', 'Admin')
  @ApiOperation({ summary: 'Obter escola por ID' })
  @ApiResponse({ status: 200, description: 'Dados da escola.' })
  @ApiResponse({ status: 404, description: 'Escola não encontrada.' })
  async findOne(@Param('id') id: string) {
    return this.schoolsService.findById(id);
  }

  @Get('me')
  @ApiOperation({ summary: 'Obter escola do usuário autenticado' })
  @ApiResponse({ status: 200, description: 'Dados da escola.' })
  async getMySchool(@Request() req) {
    const schoolId = req.user.schoolId;
    return this.schoolsService.findById(schoolId);
  }

  @Put(':id')
  @Roles('Super Admin', 'Admin')
  @ApiOperation({ summary: 'Atualizar escola' })
  @ApiResponse({ status: 200, description: 'Escola atualizada com sucesso.' })
  @ApiResponse({ status: 404, description: 'Escola não encontrada.' })
  async update(@Param('id') id: string, @Body() updateSchoolDto: any) {
    return this.schoolsService.update(id, updateSchoolDto);
  }

  @Delete(':id')
  @Roles('Super Admin')
  @ApiOperation({ summary: 'Deletar escola' })
  @ApiResponse({ status: 200, description: 'Escola deletada com sucesso.' })
  @ApiResponse({ status: 404, description: 'Escola não encontrada.' })
  async delete(@Param('id') id: string) {
    await this.schoolsService.delete(id);
    return { message: 'Escola deletada com sucesso.' };
  }

  @Get(':id/license/validate')
  @Roles('Super Admin', 'Admin')
  @ApiOperation({ summary: 'Validar licença da escola' })
  @ApiResponse({ status: 200, description: 'Status da licença.' })
  async validateLicense(@Param('id') id: string) {
    const isValid = await this.schoolsService.validateLicense(id);
    return { isValid };
  }

  @Get(':id/license/limits')
  @Roles('Super Admin', 'Admin')
  @ApiOperation({ summary: 'Obter limites da licença' })
  @ApiResponse({ status: 200, description: 'Limites da licença.' })
  async getLicenseLimits(@Param('id') id: string) {
    return this.schoolsService.getLicenseLimits(id);
  }
}
