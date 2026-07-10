import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { LicensingService } from './licensing.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@ApiTags('licensing')
@Controller('licensing')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class LicensingController {
  constructor(private readonly licensingService: LicensingService) {}

  @Post('generate')
  @Roles('Super Admin')
  @ApiOperation({ summary: 'Gerar uma nova licença' })
  @ApiResponse({ status: 201, description: 'Licença gerada com sucesso.' })
  async generateLicense(@Body() generateLicenseDto: any) {
    const licenseData = await this.licensingService.generateLicense(generateLicenseDto);
    return {
      message: 'Licença gerada com sucesso.',
      data: licenseData,
    };
  }

  @Post('validate')
  @Roles('Super Admin', 'Admin')
  @ApiOperation({ summary: 'Validar uma licença' })
  @ApiResponse({ status: 200, description: 'Resultado da validação.' })
  async validateLicense(@Body('licenseKey') licenseKey: string) {
    const result = await this.licensingService.validateLicense(licenseKey);
    return result;
  }

  @Post('validate-offline')
  @ApiOperation({ summary: 'Validar licença offline (para apps desktop/mobile)' })
  @ApiResponse({ status: 200, description: 'Resultado da validação.' })
  async validateLicenseOffline(@Body() licenseData: any) {
    const isValid = this.licensingService.validateLicenseOffline(licenseData);
    return { isValid };
  }

  @Get('school/:schoolId')
  @Roles('Super Admin', 'Admin')
  @ApiOperation({ summary: 'Obter dados da licença de uma escola' })
  @ApiResponse({ status: 200, description: 'Dados da licença.' })
  async getSchoolLicense(@Param('schoolId') schoolId: string) {
    const school = await this.licensingService['schoolsService'].findById(schoolId);
    if (!school) {
      return { message: 'Escola não encontrada.' };
    }
    return {
      licenseKey: school.licenseKey,
      licenseType: school.licenseType,
      maxUsers: school.maxUsers,
      maxSchools: school.maxSchools,
      expiresAt: school.expiresAt,
      isActive: school.isActive,
    };
  }
}
