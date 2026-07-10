import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable()
export class ResponseInterceptor<T> implements NestInterceptor<T, any> {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      map((data) => {
        // Se já for uma resposta padronizada, não modificar
        if (data && typeof data === 'object' && 'statusCode' in data) {
          return data;
        }

        // Padronizar resposta de sucesso
        return {
          statusCode: context.switchToHttp().getResponse().statusCode,
          data,
          message: 'Requisição processada com sucesso.',
          timestamp: new Date().toISOString(),
        };
      }),
    );
  }
}
