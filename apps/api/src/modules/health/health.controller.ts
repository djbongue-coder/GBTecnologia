import { Controller, Get, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { ConfigService } from '@nestjs/config';

@ApiTags('health')
@Controller('health')
export class HealthController {
  constructor(private readonly configService: ConfigService) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Verificar saúde da API' })
  @ApiResponse({ status: 200, description: 'API está funcionando' })
  getHealth() {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      environment: this.configService.get<string>('NODE_ENV') || 'development',
      version: '1.0.0',
    };
  }

  @Get('db')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Verificar conexão com o banco de dados' })
  @ApiResponse({ status: 200, description: 'Conexão com o banco OK' })
  @ApiResponse({ status: 503, description: 'Problema com o banco de dados' })
  async getDatabaseHealth() {
    // TODO: Implementar verificação real de conexão com o banco
    return {
      status: 'ok',
      database: 'postgresql',
      timestamp: new Date().toISOString(),
    };
  }
}
