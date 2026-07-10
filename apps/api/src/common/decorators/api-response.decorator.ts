import { applyDecorators, HttpStatus } from '@nestjs/common';
import { ApiResponse as SwaggerApiResponse } from '@nestjs/swagger';

// Decorator para padronizar respostas de sucesso
export function ApiSuccessResponse<T>(data: T) {
  return applyDecorators(
    SwaggerApiResponse({
      status: HttpStatus.OK,
      description: 'Requisição processada com sucesso.',
      schema: {
        type: 'object',
        properties: {
          statusCode: { type: 'number', example: 200 },
          data: { type: 'object', example: data },
          message: { type: 'string', example: 'Requisição processada com sucesso.' },
          timestamp: { type: 'string', format: 'date-time' },
        },
      },
    }),
  );
}

// Decorator para padronizar respostas de erro
export function ApiErrorResponse(status: HttpStatus, description: string) {
  return applyDecorators(
    SwaggerApiResponse({
      status,
      description,
      schema: {
        type: 'object',
        properties: {
          statusCode: { type: 'number', example: status },
          message: { type: 'string', example: description },
          error: { type: 'string', example: description },
          timestamp: { type: 'string', format: 'date-time' },
          path: { type: 'string', example: '/api/endpoint' },
        },
      },
    }),
  );
}

// Decorator para padronizar respostas de lista
export function ApiListResponse<T>(data: T[]) {
  return applyDecorators(
    SwaggerApiResponse({
      status: HttpStatus.OK,
      description: 'Lista de itens retornada com sucesso.',
      schema: {
        type: 'object',
        properties: {
          statusCode: { type: 'number', example: 200 },
          data: {
            type: 'array',
            items: { type: 'object', example: data[0] },
          },
          message: { type: 'string', example: 'Lista retornada com sucesso.' },
          timestamp: { type: 'string', format: 'date-time' },
        },
      },
    }),
  );
}

// Decorator para padronizar respostas de criação
export function ApiCreatedResponse<T>(data: T) {
  return applyDecorators(
    SwaggerApiResponse({
      status: HttpStatus.CREATED,
      description: 'Item criado com sucesso.',
      schema: {
        type: 'object',
        properties: {
          statusCode: { type: 'number', example: 201 },
          data: { type: 'object', example: data },
          message: { type: 'string', example: 'Item criado com sucesso.' },
          timestamp: { type: 'string', format: 'date-time' },
        },
      },
    }),
  );
}
