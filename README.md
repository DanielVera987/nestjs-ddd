# NestJS DDD - Domain-Driven Design

Proyecto de ejemplo que implementa los principios de **Domain-Driven Design (DDD)** utilizando **NestJS 11**. Demuestra una arquitectura limpia y desacoplada con separación clara de responsabilidades.

## 🏗️ Arquitectura

El proyecto sigue una arquitectura hexagonal organizada por **Bounded Contexts**:

```
src/
├── context/
│   ├── payments/                    # Bounded Context de Pagos
│   │   ├── application/             # Casos de uso
│   │   │   ├── create/
│   │   │   └── query/
│   │   ├── domain/                  # Entidades y contratos
│   │   │   ├── Payment.ts
│   │   │   └── repositories/
│   │   └── infrastructure/          # Implementaciones concretas
│   │       ├── HttpApi/
│   │       └── repositories/
│   └── shared/                      # Código compartido entre contextos
│       ├── domain/
│       │   ├── useCases/
│       │   └── valueObjects/
│       ├── enums/
│       └── infrastructure/
└── main.ts
```

### Capas

| Capa | Descripción |
|------|-------------|
| **Domain** | Entidades, Value Objects, interfaces de repositorios. Sin dependencias externas. |
| **Application** | Casos de uso que orquestan la lógica de negocio. |
| **Infrastructure** | Controladores HTTP, implementaciones de repositorios, DTOs. |

## 🚀 Inicio Rápido

### Requisitos Previos

- Node.js >= 18
- pnpm

### Instalación

```bash
# Clonar el repositorio
git clone <url-del-repositorio>
cd nestjs-ddd

# Instalar dependencias
pnpm install
```

### Ejecución

```bash
# Desarrollo (con hot-reload)
pnpm start:dev

# Producción
pnpm build
pnpm start:prod

# Debug
pnpm start:debug
```

La aplicación estará disponible en `http://localhost:3000`

## 📡 API Endpoints

### Payments

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/payment` | Obtener todos los pagos |
| `POST` | `/payment` | Crear un nuevo pago |

#### Crear Pago

```bash
curl -X POST http://localhost:3000/payment \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 100,
    "customerId": 1
  }'
```

**Response:**
```json
{
  "id": 1,
  "amount": 100,
  "customerId": 1
}
```

#### Obtener Pagos

```bash
curl http://localhost:3000/payment
```

## 🧩 Patrones Implementados

### Value Objects

Encapsulan valores primitivos con validaciones:

```typescript
export abstract class ValueObject<T extends Primitives> {
  readonly value: T;

  constructor(value: T) {
    this.value = value;
    this.ensureValueIsDefinied(value);
  }
}
```

### Repository Pattern

Interfaz en dominio, implementación en infraestructura:

```typescript
// Domain - Contrato
export interface PaymentRepository {
  getAll(): Promise<object | void>;
  getById(id: number): Promise<object | null | void>;
  create(payment: Payment): Promise<object | void>;
}

// Infrastructure - Implementación
@Injectable()
export class InMemoryPaymentRepository implements PaymentRepository {
  // ...
}
```

### Use Cases

Cada caso de uso implementa una interfaz genérica:

```typescript
export interface UseCase<T, E> {
  execute(params: T): Promise<E> | void;
}
```

### Dependency Injection con Symbols

Desacoplamiento mediante tokens de inyección:

```typescript
// Types.ts
export default {
  CreatePaymentUseCase: Symbol.for('CreatePaymentUseCase'),
  PaymentRepository: Symbol.for('PaymentRepository'),
};

// Uso en módulo
{
  provide: Types.PaymentRepository,
  useExisting: InMemoryPaymentRepository,
}
```

## 🧪 Testing

```bash
# Tests unitarios
pnpm test

# Tests con watch mode
pnpm test:watch

# Cobertura
pnpm test:cov

# Tests E2E
pnpm test:e2e
```

## 🛠️ Scripts Disponibles

| Script | Descripción |
|--------|-------------|
| `pnpm start` | Inicia la aplicación |
| `pnpm start:dev` | Inicia con hot-reload |
| `pnpm start:debug` | Inicia en modo debug |
| `pnpm start:prod` | Inicia en producción |
| `pnpm build` | Compila el proyecto |
| `pnpm lint` | Ejecuta ESLint |
| `pnpm format` | Formatea código con Prettier |
| `pnpm test` | Ejecuta tests |
| `pnpm test:cov` | Tests con cobertura |
| `pnpm test:e2e` | Tests end-to-end |

## 📦 Tecnologías

- **NestJS 11** - Framework backend
- **TypeScript 5.7** - Tipado estático
- **class-validator** - Validación de DTOs
- **class-transformer** - Transformación de objetos
- **Jest 30** - Testing
- **ESLint + Prettier** - Linting y formateo

## 📁 Estructura de un Bounded Context

```
payments/
├── application/           # Casos de uso
│   ├── create/
│   │   └── CreatePaymentUseCase.ts
│   └── query/
│       └── GetPaymentUseCase.ts
├── domain/                # Núcleo del negocio
│   ├── Payment.ts         # Entidad
│   └── repositories/
│       └── PaymentRepository.ts  # Interfaz
├── infrastructure/        # Detalles técnicos
│   ├── HttpApi/
│   │   ├── createPayment/
│   │   │   ├── CreatePaymentController.ts
│   │   │   └── CreatePaymentHttpDTO.ts
│   │   └── getPayment/
│   │       └── GetPaymentController.ts
│   ├── repositories/
│   │   └── InMemoryPaymentRepository.ts
│   └── payment.module.ts
└── Types.ts               # Tokens de DI
```

## 🔄 Flujo de una Request

```
HTTP Request
     ↓
Controller (Infrastructure)
     ↓
UseCase (Application)
     ↓
Entity + Repository Interface (Domain)
     ↓
Repository Implementation (Infrastructure)
     ↓
Response
```

## 📝 Licencia

Este proyecto es privado y de uso educativo.
