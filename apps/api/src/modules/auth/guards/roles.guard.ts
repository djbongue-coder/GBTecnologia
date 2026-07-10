import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { JwtAuthGuard } from './jwt-auth.guard';
import { ROLES_KEY } from '../decorators/roles.decorator';
import { User } from '../../users/user.entity';

@Injectable()
export class RolesGuard extends JwtAuthGuard implements CanActivate {
  constructor(private reflector: Reflector) {
    super();
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    // Primeiro, verifica se o usuário está autenticado
    const canActivate = await super.canActivate(context);
    if (!canActivate) {
      return false;
    }

    // Obter os roles requeridos do decorator
    const requiredRoles = this.reflector.getAllAndOverride<string[]>(
      ROLES_KEY,
      [context.getHandler(), context.getClass()],
    );

    // Se não houver roles requeridos, permite o acesso
    if (!requiredRoles) {
      return true;
    }

    // Obter o usuário do request
    const request = context.switchToHttp().getRequest();
    const user: User = request.user;

    // Verificar se o usuário tem pelo menos um dos roles requeridos
    return requiredRoles.some((role) => user.roles?.includes(role));
  }
}
