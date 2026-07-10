import { Module, MiddlewareConsumer, NestModule } from '@nestjs/common';
import { LoggerMiddleware } from './logger.middleware';
import { RateLimitMiddleware } from './rate-limit.middleware';

@Module({
  providers: [LoggerMiddleware, RateLimitMiddleware],
})
export class MiddlewaresModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    // Aplicar LoggerMiddleware em todas as rotas
    consumer.apply(LoggerMiddleware).forRoutes('*');

    // Aplicar RateLimitMiddleware em todas as rotas
    consumer.apply(RateLimitMiddleware).forRoutes('*');
  }
}
