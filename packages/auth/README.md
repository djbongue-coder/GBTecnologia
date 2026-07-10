# @gbtecnologia/auth - Pacote de Autenticação

> Sistema de autenticação e controle de acesso (RBAC) para o GB Tecnologia.

## 📌 Visão Geral

Este pacote fornece:
- **JWT**: Geração e validação de tokens
- **Password**: Criptografia e validação de senhas
- **RBAC**: Controle de acesso baseado em roles e permissões
- **Guards**: Proteção de rotas com base em permissões
- **Decorators**: Decorators para simplificar o uso do RBAC

## 🏗️ Estrutura

```
packages/auth/
├── src/
│   ├── index.ts           # Exporta todos os módulos
│   ├── utils/
│   │   ├── jwt.ts         # Funções para JWT
│   │   ├── password.ts    # Funções para senhas
│   │   └── rbac.ts        # Funções para RBAC
│   ├── strategies/
│   │   ├── jwt.strategy.ts    # Estratégia JWT para Passport
│   │   └── local.strategy.ts # Estratégia Local para Passport
│   ├── guards/
│   │   ├── jwt-auth.guard.ts  # Guard para autenticação JWT
│   │   └── roles.guard.ts      # Guard para verificação de roles
│   └── decorators/
│       └── roles.decorator.ts  # Decorator para definir roles
├── package.json
├── tsconfig.json
└── README.md
```

## 🚀 Começando

### 1. Instalar dependências

```bash
cd packages/auth
pnpm install
```

### 2. Configurar variáveis de ambiente

No seu aplicativo (ex: NestJS), configure as seguintes variáveis:

```env
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d
BCRYPT_ROUNDS=10
```

### 3. Usar no NestJS

#### Configurar o AuthModule

```typescript
// app.module.ts
import { Module } from '@nestjs/common';
import { AuthModule } from '@gbtecnologia/auth';

@Module({
  imports: [AuthModule],
})
export class AppModule {}
```

#### Usar o JwtStrategy

```typescript
// auth.module.ts
import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { JwtStrategy } from '@gbtecnologia/auth/strategies/jwt.strategy';

@Module({
  imports: [
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.register({
      secret: process.env.JWT_SECRET,
      signOptions: { expiresIn: process.env.JWT_EXPIRES_IN },
    }),
  ],
  providers: [JwtStrategy],
})
export class AuthModule {}
```

## 🔧 Funcionalidades

### 1. JWT (JSON Web Tokens)

#### Gerar tokens

```typescript
import { generateTokens } from '@gbtecnologia/auth';

const user = {
  id: 'user_id',
  email: 'user@example.com',
  schoolId: 'school_id',
  roles: ['Admin'],
};

const tokens = generateTokens(user);
// { accessToken: '...', refreshToken: '...' }
```

#### Validar token

```typescript
import { validateToken } from '@gbtecnologia/auth';

const payload = validateToken('your_jwt_token_here');
// { sub: 'user_id', email: 'user@example.com', schoolId: 'school_id', roles: ['Admin'] }
```

#### Decodificar token (sem validação)

```typescript
import { decodeToken } from '@gbtecnologia/auth';

const payload = decodeToken('your_jwt_token_here');
```

### 2. Password (Senhas)

#### Criptografar senha

```typescript
import { hashPassword } from '@gbtecnologia/auth';

const hashedPassword = await hashPassword('my_password');
```

#### Verificar senha

```typescript
import { verifyPassword } from '@gbtecnologia/auth';

const isValid = await verifyPassword('my_password', hashedPassword);
// true ou false
```

#### Validar força da senha

```typescript
import { validatePasswordStrength } from '@gbtecnologia/auth';

const result = validatePasswordStrength('my_password');
// { isValid: boolean, errors: string[] }
```

### 3. RBAC (Role-Based Access Control)

#### Verificar permissão

```typescript
import { hasPermission } from '@gbtecnologia/auth';

const userRoles = ['Admin', 'Teacher'];
const hasAccess = hasPermission(userRoles, 'read:users');
// true ou false
```

#### Verificar role

```typescript
import { hasRole } from '@gbtecnologia/auth';

const userRoles = ['Admin', 'Teacher'];
const isAdmin = hasRole(userRoles, ['Admin']);
// true
```

#### Obter todas as permissões do usuário

```typescript
import { getUserPermissions } from '@gbtecnologia/auth';

const userRoles = ['Admin', 'Teacher'];
const permissions = getUserPermissions(userRoles);
// ['read:users', 'write:users', 'read:classes', 'write:grades', ...]
```

### 4. Guards (NestJS)

#### JwtAuthGuard

Protege rotas que requerem autenticação JWT:

```typescript
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '@gbtecnologia/auth';

@Controller('users')
@UseGuards(JwtAuthGuard)
export class UsersController {}
```

#### RolesGuard

Protege rotas que requerem roles específicos:

```typescript
import { UseGuards } from '@nestjs/common';
import { RolesGuard } from '@gbtecnologia/auth';
import { Roles } from '@gbtecnologia/auth';

@Controller('admin')
@UseGuards(RolesGuard)
@Roles('Super Admin', 'Admin')
export class AdminController {}
```

### 5. Decorators (NestJS)

#### @Roles()

Define os roles necessários para acessar uma rota:

```typescript
import { Roles } from '@gbtecnologia/auth';

@Controller('schools')
export class SchoolsController {
  @Get()
  @Roles('Super Admin', 'Admin')
  findAll() {
    return this.schoolsService.findAll();
  }
}
```

## 📊 Roles e Permissões

### Roles Disponíveis

| Role | Descrição |
|------|-----------|
| **Super Admin** | Acesso total a todas as escolas e módulos |
| **Admin** | Gerenciamento de usuários e configurações da escola |
| **Teacher** | Lançamento de notas, frequência e turmas |
| **Student** | Visualização de notas, horários e materiais |
| **Parent** | Visualização de notas e frequência do filho |
| **Finance** | Acesso ao módulo financeiro |
| **HR** | Acesso ao módulo de RH |

### Permissões por Role

| Role | Permissões |
|------|-------------|
| **Super Admin** | `*` (todas) |
| **Admin** | `read:users`, `write:users`, `delete:users`, `read:schools`, `write:schools`, `read:licenses`, `write:licenses`, `read:classes`, `write:classes`, `read:finance`, `write:finance`, `read:hr`, `write:hr` |
| **Teacher** | `read:classes`, `write:classes`, `read:grades`, `write:grades`, `read:attendance`, `write:attendance`, `read:students` |
| **Student** | `read:grades`, `read:attendance`, `read:classes` |
| **Parent** | `read:grades`, `read:attendance`, `read:classes` |
| **Finance** | `read:finance`, `write:finance`, `read:users`, `read:schools` |
| **HR** | `read:hr`, `write:hr`, `read:users`, `read:schools` |

## 🔐 Segurança

- **JWT**: Tokens assinados com segredo forte
- **Bcrypt**: Senhas criptografadas com salt
- **RBAC**: Controle de acesso granular
- **CORS**: Configuração de origens permitidas
- **Rate Limiting**: Limite de requisições por IP

## 📝 Licença

Este pacote é parte do sistema **GB Tecnologia** e é de uso exclusivo para o projeto.

## 📞 Suporte

Para dúvidas ou problemas, entre em contato:
- **Email**: suporte@gbtecnologia.com
- **Issues**: [GitHub Issues](https://github.com/djbongue-coder/GBTecnologia/issues)
