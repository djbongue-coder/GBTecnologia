import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { AppConfigService } from '../../common/config/config.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@ApiTags('config')
@Controller('config')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class ConfigController {
  constructor(private readonly configService: AppConfigService) {}

  @Get()
  @Roles('Super Admin')
  @ApiOperation({ summary: 'Obter configurações da aplicação' })
  @ApiResponse({ status: 200, description: 'Configurações retornadas.' })
  @ApiResponse({ status: 403, description: 'Não autorizado.' })
  getConfig() {
    return {
      environment: this.configService.isProduction ? 'production' : 'development',
      api: {
        host: this.configService.apiHost,
        port: this.configService.apiPort,
      },
      database: {
        host: this.configService.dbHost,
        port: this.configService.dbPort,
        name: this.configService.dbName,
        ssl: this.configService.dbSsl,
      },
      jwt: {
        expiresIn: this.configService.jwtExpiresIn,
        refreshExpiresIn: this.configService.jwtRefreshExpiresIn,
      },
    };
  }

  @Get('check')
  @Roles('Super Admin')
  @ApiOperation({ summary: 'Verificar configurações obrigatórias' })
  @ApiResponse({ status: 200, description: 'Resultado da verificação.' })
  @ApiResponse({ status: 403, description: 'Não autorizado.' })
  checkConfig() {
    const { isValid, missing } = this.configService.checkRequiredConfig();
    return {
      isValid,
      missing,
      message: isValid
        ? 'Todas as configurações obrigatórias estão definidas.'
        : `Configurações ausentes: ${missing.join(', ')}`,
    };
  }
}
