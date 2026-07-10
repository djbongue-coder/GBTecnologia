import { Module, APP_FILTER } from '@nestjs/common';
import { ConfigModule as NestConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { SchoolsModule } from './modules/schools/schools.module';
import { LicensingModule } from './modules/licensing/licensing.module';
import { HealthModule } from './modules/health/health.module';
import { ConfigModule as AppConfigModule } from './modules/config/config.module';
import { MiddlewaresModule } from './common/middlewares/middlewares.module';
import { InterceptorsModule } from './common/interceptors/interceptors.module';
import { CommonConfigModule } from './common/config/config.module';
import { GlobalExceptionFilter } from './common/exception-filter';

@Module({
  imports: [
    // Configuração de variáveis de ambiente
    NestConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env.local', '.env'],
    }),

    // Módulo de configuração personalizado (common)
    CommonConfigModule,

    // Configuração do TypeORM (PostgreSQL)
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '5432'),
      username: process.env.DB_USERNAME || 'postgres',
      password: process.env.DB_PASSWORD || 'postgres',
      database: process.env.DB_NAME || 'gbtecnologia',
      entities: [__dirname + '/modules/**/*.entity{.ts,.js}'],
      synchronize: process.env.NODE_ENV === 'development', // Apenas em desenvolvimento
      logging: process.env.NODE_ENV === 'development',
      ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : false,
    }),

    // Módulos
    AuthModule,
    UsersModule,
    SchoolsModule,
    LicensingModule,
    HealthModule,
    AppConfigModule,
    MiddlewaresModule,
    InterceptorsModule,
  ],
  providers: [
    // Filtro global de exceções
    {
      provide: APP_FILTER,
      useClass: GlobalExceptionFilter,
    },
  ],
})
export class AppModule {}
