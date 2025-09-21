# DESIGN.md - Microservicio Documental NestJS

## 1. Modelo de Datos

### Esquemas MongoDB

**documents** - Documento principal con metadatos, ACL embebido y políticas de retención
**document-versions** - Historial de versiones con referencias a storage S3  
**audit-logs** - Rastro completo de operaciones para compliance

### Índices Críticos

```javascript
documents: { customerId: 1, "taxonomy.domain": 1 }, { "retention.deleteAt": 1 }
versions: { documentId: 1, version: -1 }
audit: { documentId: 1, timestamp: -1 }
```

### Razones de Diseño

#### Decisión: ACL Embebido vs Normalizado

**Elegido**: ACL embebido en documento principal
**Razón**: Los permisos se consultan en CADA operación de documento. Embebido = 1 query vs normalizado = 2+ queries. Para documentos con ACL < 50 usuarios, el overhead de duplicación es mínimo vs el beneficio de performance.

#### Decisión: Multi-tenant por Campo vs Base Separada

**Elegido**: Campo `customerId` en cada documento
**Razón**: Simplicidad deployment y backup. Una sola base MongoDB vs N bases por cliente. Filtering automático por tenant en middleware. Escalabilidad horizontal por sharding de `customerId`.

#### Decisión: Audit Logs Separados vs Embedded

**Elegido**: Colección `audit-logs` independiente
**Razón**: Los logs crecen indefinidamente y tienen diferentes patterns de acceso (write-heavy vs document read-heavy). TTL independiente y posibilidad de archivar logs sin afectar documentos.

#### Decisión: Soft Delete Flag vs Status Enum

**Elegido**: Campo `deletedAt` timestamp + status campo
**Razón**: `deletedAt` permite queries temporales ("eliminados hace > 30 días") para cleanup automático. Más expresivo que boolean y mantiene histórico de cuándo se eliminó.

## 2. API Endpoints (9 obligatorios)

| Método | Endpoint                  | Descripción                      |
| ------ | ------------------------- | -------------------------------- |
| POST   | `/documents`              | Crear documento con archivo      |
| GET    | `/documents/:id`          | Obtener metadatos (ACL aplicado) |
| GET    | `/documents/:id/content`  | Descargar binario seguro         |
| PATCH  | `/documents/:id`          | Actualizar metadatos             |
| DELETE | `/documents/:id`          | Eliminar documento               |
| PATCH  | `/documents/:id/acl`      | Gestionar permisos               |
| GET    | `/documents/:id/versions` | Listar historial versiones       |
| GET    | `/documents/:id/audit`    | Ver logs auditoría               |
| GET    | `/documents`              | Buscar documentos                |

## 3. Seguridad y ACL

### Sistema de Permisos Granular

- **owners**: Control total (CRUD + gestión ACL)
- **readers**: Solo lectura metadatos + descarga binario
- **updaters**: Lectura + actualización metadatos
- **roles**: Acceso por rol empresarial (solo metadatos, NO descarga)

### Visualización Segura

El sistema diferencia entre **modo visualización** (inline, iframe permitido) y **modo descarga** (attachment, headers anti-cache). URLs firmadas S3 con 5 minutos expiración + auditoría completa de cada acceso.

### JWT + Multi-tenant

Tokens esperados con `userId`, `roles`, `tenant`, `permissions`. Validación automática de tenant por documento + evaluación ACL específica por operación.

## 4. Retención y Auditoría

### Políticas Automáticas por Taxonomía

- **finance.invoice**: 7 años (normativa fiscal)
- **legal.contract**: 10 años (requerimientos legales)
- **hr.records**: 6 años (datos personales)
- **temp.\***: 30 días (documentos temporales)

### SOFT vs HARD Delete

**SOFT**: Marca eliminado + cuarentena S3 + recuperable 30 días
**HARD**: Eliminación física total + notificación stakeholders

### Auditoría Completa

Registro automático de TODA operación: usuario, IP, timestamp, cambios específicos, resultado. Correlación por sesión/usuario/documento. Retención logs: 1-7 años según criticidad.

## 5. Arquitectura Técnica

### Flujo Típico de Descarga

1. Validar JWT + extraer usuario/tenant
2. Verificar documento pertenece a tenant
3. Evaluar ACL específico para operación
4. Generar URL firmada S3 temporal
5. Aplicar headers seguridad según modo
6. Auditar acceso completo
7. Stream respuesta con headers aplicados

## 6. Roadmap Implementación (4 semanas)

### Sprint 1: Core MVP (Semanas 1-2)

- MongoDB real + schemas con índices optimizados
- Storage S3 + URLs firmadas funcionales
- JWT auth + middleware multi-tenant
- ACL evaluation + 9 endpoints base
- Tests 80% cobertura + Swagger docs

### Sprint 2: Enterprise Features (Semanas 3-4)

- Job retención automática (cron diario 2AM)
- Métricas uso + health checks + alertas
- Motor búsqueda avanzada (metadata + full-text)
- Panel admin + notificaciones + optimizaciones

### Entregables

**Post-Sprint 1**: API completamente funcional con seguridad, persistencia y compliance básico
**Post-Sprint 2**: Sistema empresarial con automatización, observabilidad y herramientas gestión

### Decisiones de Diseño Clave

1. **ACL embebido**: Performance > normalización para casos de uso típicos
2. **Multi-tenant por campo**: Simplicidad deployment vs schemas separados
3. **Audit-first**: Compliance desde día 1, no retrofitting
4. **Soft delete default**: Recuperabilidad > storage optimization
5. **URL firmadas**: Seguridad > simplicidad de URLs públicas
