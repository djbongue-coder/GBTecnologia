import { Injectable, NestMiddleware, HttpException, HttpStatus } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

// Interface para armazenar requisições
interface RateLimitEntry {
  count: number;
  lastRequest: number;
}

@Injectable()
export class RateLimitMiddleware implements NestMiddleware {
  // Armazenar requisições por IP
  private readonly requests = new Map<string, RateLimitEntry>();

  // Configuração padrão
  private readonly maxRequests = 100; // Máximo de requisições
  private readonly windowMs = 60 * 1000; // Janela de 1 minuto

  use(req: Request, res: Response, next: NextFunction) {
    const ip = req.ip || req.connection.remoteAddress;

    // Ignorar requisições de saúde (health checks)
    if (req.path === '/health' || req.path === '/api/health') {
      return next();
    }

    const now = Date.now();
    const entry = this.requests.get(ip);

    if (!entry || now - entry.lastRequest > this.windowMs) {
      // Primeira requisição ou janela expirada
      this.requests.set(ip, { count: 1, lastRequest: now });
      return next();
    }

    // Incrementar contador
    entry.count++;
    entry.lastRequest = now;

    // Verificar se excedeu o limite
    if (entry.count > this.maxRequests) {
      throw new HttpException(
        {
          statusCode: HttpStatus.TOO_MANY_REQUESTS,
          message: 'Muitas requisições. Tente novamente em 1 minuto.',
          error: 'Rate Limit Exceeded',
        },
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }

    next();
  }

  // Limpar requisições antigas (opcional, para evitar memory leak)
  private cleanupOldEntries() {
    const now = Date.now();
    for (const [ip, entry] of this.requests.entries()) {
      if (now - entry.lastRequest > this.windowMs * 2) {
        this.requests.delete(ip);
      }
    }
  }
}
