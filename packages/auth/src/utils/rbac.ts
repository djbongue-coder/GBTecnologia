// RBAC - Role-Based Access Control

import { ROLES } from '@gbtecnologia/shared/constants';

type Role = keyof typeof ROLES;
type Permission = string;

// Permissões por role
export const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  [ROLES.SUPER_ADMIN]: ['*'], // Todas as permissões
  [ROLES.ADMIN]: [
    'read:users',
    'write:users',
    'delete:users',
    'read:schools',
    'write:schools',
    'delete:schools',
    'read:licenses',
    'write:licenses',
    'read:classes',
    'write:classes',
    'read:finance',
    'write:finance',
    'read:hr',
    'write:hr',
  ],
  [ROLES.TEACHER]: [
    'read:classes',
    'write:classes',
    'read:grades',
    'write:grades',
    'read:attendance',
    'write:attendance',
    'read:students',
  ],
  [ROLES.STUDENT]: [
    'read:grades',
    'read:attendance',
    'read:classes',
  ],
  [ROLES.PARENT]: [
    'read:grades',
    'read:attendance',
    'read:classes',
  ],
  [ROLES.FINANCE]: [
    'read:finance',
    'write:finance',
    'read:users',
    'read:schools',
  ],
  [ROLES.HR]: [
    'read:hr',
    'write:hr',
    'read:users',
    'read:schools',
  ],
};

// Verificar se o usuário tem uma permissão específica
export const hasPermission = (
  userRoles: string[],
  requiredPermission: Permission
): boolean => {
  // Se o usuário tem o role Super Admin, tem todas as permissões
  if (userRoles.includes(ROLES.SUPER_ADMIN)) {
    return true;
  }

  // Verificar permissões de cada role
  for (const role of userRoles) {
    const permissions = ROLE_PERMISSIONS[role as Role];
    if (permissions && permissions.includes('*')) {
      return true;
    }
    if (permissions && permissions.includes(requiredPermission)) {
      return true;
    }
  }

  return false;
};

// Verificar se o usuário tem pelo menos um dos roles requeridos
export const hasRole = (userRoles: string[], requiredRoles: string[]): boolean => {
  return requiredRoles.some((role) => userRoles.includes(role));
};

// Verificar se o usuário tem todas as permissões requeridas
export const hasAllPermissions = (
  userRoles: string[],
  requiredPermissions: Permission[]
): boolean => {
  return requiredPermissions.every((permission) =>
    hasPermission(userRoles, permission)
  );
};

// Verificar se o usuário tem pelo menos uma das permissões requeridas
export const hasAnyPermission = (
  userRoles: string[],
  requiredPermissions: Permission[]
): boolean => {
  return requiredPermissions.some((permission) =>
    hasPermission(userRoles, permission)
  );
};

// Obter todas as permissões de um usuário
export const getUserPermissions = (userRoles: string[]): Permission[] => {
  const permissions: Permission[] = [];

  for (const role of userRoles) {
    const rolePermissions = ROLE_PERMISSIONS[role as Role];
    if (rolePermissions) {
      if (rolePermissions.includes('*')) {
        return ['*'];
      }
      permissions.push(...rolePermissions);
    }
  }

  return [...new Set(permissions)]; // Remover duplicatas
};
