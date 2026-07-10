# @gbtecnologia/licensing - Pacote de Licenciamento

> Sistema de licenciamento para o GB Tecnologia.

## 📌 Visão Geral

Este pacote fornece:
- **Geração de chaves de licença**: Criação de chaves únicas e seguras
- **Validação de licenças**: Verificação online e offline
- **Gerenciamento de limites**: Controle de usuários e escolas por licença
- **Assinatura digital**: Proteção contra fraudes

## 🏗️ Estrutura

```
packages/licensing/
├── src/
│   ├── index.ts               # Exporta todos os módulos
│   ├── models/
│   │   └── license.ts         # Modelos de dados da licença
│   ├── generators/
│   │   └── license-key.ts     # Gerador de chaves de licença
│   └── validators/
│       └── license-validator.ts # Validador de licenças
├── package.json
├── tsconfig.json
└── README.md
```

## 🚀 Começando

### 1. Instalar dependências

```bash
cd packages/licensing
pnpm install
```

### 2. Configurar variáveis de ambiente

No seu aplicativo, configure a seguinte variável:

```env
LICENSE_SECRET=your_super_secret_license_key_here
```

### 3. Usar no seu código

```typescript
import {
  generateLicense,
  validateLicense,
  validateLicenseOffline,
  getLicenseStatus,
} from '@gbtecnologia/licensing';
```

## 🔧 Funcionalidades

### 1. Gerar uma Licença

```typescript
import { generateLicense } from '@gbtecnologia/licensing';

const license = generateLicense({
  schoolId: 'school_123',
  licenseType: 'Pro',
  maxUsers: 1000,
  maxSchools: 20,
  expiresAt: new Date('2025-12-31'),
});

console.log(license);
// {
//   licenseKey: 'GBTEC-ABCD-1234-EFGH',
//   schoolId: 'school_123',
//   licenseType: 'Pro',
//   maxUsers: 1000,
//   maxSchools: 20,
//   expiresAt: '2025-12-31T00:00:00.000Z',
//   signature: 'a1b2c3d4e5...',
//   createdAt: '2024-07-10T00:00:00.000Z',
//   isActive: true
// }
```

### 2. Validar uma Licença (Online)

```typescript
import { validateLicense } from '@gbtecnologia/licensing';

const result = await validateLicense('GBTEC-ABCD-1234-EFGH');

if (result.isValid) {
  console.log('Licença válida:', result.license);
} else {
  console.error('Licença inválida:', result.error);
}
```

### 3. Validar uma Licença (Offline)

```typescript
import { validateLicenseOffline } from '@gbtecnologia/licensing';

const license = {
  licenseKey: 'GBTEC-ABCD-1234-EFGH',
  schoolId: 'school_123',
  licenseType: 'Pro',
  maxUsers: 1000,
  maxSchools: 20,
  expiresAt: '2025-12-31T00:00:00.000Z',
  signature: 'a1b2c3d4e5...',
};

const isValid = validateLicenseOffline(license);
console.log('Licença válida:', isValid);
```

### 4. Obter Status da Licença

```typescript
import { getLicenseStatus } from '@gbtecnologia/licensing';

const status = getLicenseStatus(
  license,
  500,  // currentUserCount
  10    // currentSchoolCount
);

console.log(status);
// {
//   isValid: true,
//   isExpired: false,
//   isActive: true,
//   daysUntilExpiry: 180,
//   userCount: 500,
//   maxUsers: 1000,
//   schoolCount: 10,
//   maxSchools: 20
// }
```

## 📊 Tipos de Licença

| Tipo | Descrição | Usuários Máx. | Escolas Máx. |
|------|-----------|---------------|---------------|
| **Free** | Versão gratuita (limitada) | 50 | 1 |
| **Basic** | Plano básico | 200 | 5 |
| **Pro** | Plano profissional | 1000 | 20 |
| **Enterprise** | Plano empresarial | Ilimitado | Ilimitado |

## 🔐 Segurança

### Geração de Chaves

As chaves de licença são geradas no formato:
```
GBTEC-XXXX-XXXX-XXXX
```

Onde cada `X` é um caractere hexadecimal (0-9, A-F).

### Assinatura Digital

Cada licença possui uma **assinatura digital** gerada usando:
- **Algoritmo**: HMAC-SHA256
- **Segredo**: `LICENSE_SECRET` (configurado via variável de ambiente)
- **Dados**: Todos os campos da licença (exceto a assinatura)

Isso garante que:
1. A licença não pode ser modificada sem invalidar a assinatura
2. A licença pode ser validada offline (sem conexão com o servidor)
3. O servidor pode detectar licenças fraudulentas

### Validação Online

A validação online verifica:
1. **Assinatura**: Se a assinatura é válida
2. **Expiração**: Se a licença não expirou
3. **Status**: Se a escola está ativa
4. **Limites**: Se o número de usuários/escolas não excedeu o limite

### Validação Offline

A validação offline verifica apenas:
1. **Assinatura**: Se a assinatura é válida

Isso permite que os aplicativos **Desktop** e **Mobile** funcionem sem conexão à internet.

## 📝 Fluxo de Licenciamento

```mermaid
sequenceDiagram
    participant Admin as Painel Admin
    participant API as API (Backend)
    participant DB as Banco de Dados
    participant App as App (Desktop/Mobile)

    Admin->>API: Solicita geração de licença
    API->>DB: Salva licença no banco
    DB-->>API: Retorna licença
    API-->>Admin: Retorna chave de licença

    App->>API: Valida licença (online)
    API->>DB: Verifica licença no banco
    DB-->>API: Retorna dados da licença
    API-->>App: Retorna status da licença

    App->>App: Valida licença (offline)
    App->>App: Verifica assinatura
    App->>App: Retorna status
```

## 📦 Integração com o Backend

### API de Licenciamento

| Endpoint | Método | Descrição |
|----------|--------|-----------|
| `/licensing/generate` | POST | Gerar uma nova licença |
| `/licensing/validate` | POST | Validar uma licença (online) |
| `/licensing/validate-offline` | POST | Validar uma licença (offline) |
| `/licensing/school/:schoolId` | GET | Obter dados da licença de uma escola |

### Exemplo de Request (Gerar Licença)

```json
POST /licensing/generate
Content-Type: application/json

{
  "schoolId": "school_123",
  "licenseType": "Pro",
  "maxUsers": 1000,
  "maxSchools": 20,
  "expiresAt": "2025-12-31"
}
```

### Exemplo de Response

```json
{
  "message": "Licença gerada com sucesso.",
  "data": {
    "licenseKey": "GBTEC-ABCD-1234-EFGH",
    "schoolId": "school_123",
    "licenseType": "Pro",
    "maxUsers": 1000,
    "maxSchools": 20,
    "expiresAt": "2025-12-31T00:00:00.000Z",
    "signature": "a1b2c3d4e5..."
  }
}
```

## 📝 Licença

Este pacote é parte do sistema **GB Tecnologia** e é de uso exclusivo para o projeto.

## 📞 Suporte

Para dúvidas ou problemas, entre em contato:
- **Email**: suporte@gbtecnologia.com
- **Issues**: [GitHub Issues](https://github.com/djbongue-coder/GBTecnologia/issues)
