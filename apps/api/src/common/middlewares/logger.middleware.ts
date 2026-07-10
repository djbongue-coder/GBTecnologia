import { Injectable, NestMiddleware, Logger } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  private readonly logger = new Logger('HTTP');

  use(req: Request, res: Response, next: NextFunction) {
    // Medir tempo de resposta
    const start = Date.now();

    // Log da requisição
    this.logger.log(
      `${req.method} ${req.originalUrl} - IP: ${req.ip} - User-Agent: ${req.get('User-Agent')}`,
    );

    // Interceptar a resposta
    res.on('finish', () => {
      const duration = Date.now() - start;
      const statusCode = res.statusCode;

      // Definir cor do log com base no status code
      if (statusCode >= 500) {
        this.logger.error(
          `${req.method} ${req.originalUrl} ${statusCode} - ${duration}ms`,
        );
      } else if (statusCode >= 400) {
        this.logger.warn(
          `${req.method} ${req.originalUrl} ${statusCode} - ${duration}ms`,
        );
      } else {
        this.logger.log(
          `${req.method} ${req.originalUrl} ${statusCode} - ${duration}ms`,
        );
      }
    });

    next();
  }
}
