# Planificación de Sprints - Microservicio de Documentos

## Pregunta inicial

Le paso consigna del proyecto y le pregunto: ¿qué puede seguir de sprints de esto?

## Respuesta de la IA

Perfecto, ya tienes casi todo el alcance detallado, así que lo único que te falta para completar la prueba es la hoja de ruta (roadmap).
Eso es lo que en el enunciado llaman "Evolución a 2 sprints (qué implementarías y en qué orden)".

Te propongo uno realista para este microservicio en NestJS, alineado con lo que piden:

## 🏁 Sprint 1 (fundaciones / esqueleto)

**Objetivo:** tener un microservicio ejecutable con contratos API claros, persistencia básica y seguridad mínima.

### Infraestructura del proyecto

- Inicializar proyecto NestJS (`nest new`)
- ConfigModule con `.env` y `.env.example`
- SwaggerModule configurado para documentar endpoints
- Logger básico (pino o winston con requestId stub)
- Módulos `documents`, `versions`, `audit` creados

### Modelo de datos

- Definir esquemas Mongoose para `documents`, `documentVersions`, `auditLogs` con índices
- DTOs con class-validator para crear/actualizar documentos, ACL, retención

### Endpoints stub (contratos API)

- `POST /documents` (recibe metadata + binario simulado; devuelve id)
- `GET /documents/:id` (devuelve mock del documento)
- `GET /documents` (lista mock con filtros/paginación)
- `POST /documents/:id/versions` (stub crear versión)
- `GET /documents/:id/versions` (lista mock versiones)
- `PATCH /documents/:id/acl` y `PATCH /documents/:id/retention` (stub de actualización)
- `DELETE /documents/:id` (stub de borrado)
- Definir códigos de error esperados en Swagger

### Seguridad mínima

- Autenticación JWT y roles básicos (guard + decorator `@Roles`)
- Middleware/guard que simule usuario autenticado para probar ACL

### Documentación

- `README.md` con cómo correr, ver Swagger y supuestos
- `DESIGN.md` con modelo de datos, contratos API y descripción de ACL/retención

## 🚀 Sprint 2 (lógica real y controles avanzados)

**Objetivo:** pasar de esqueleto a servicio funcional con seguridad y retención básica.

### Integración real de almacenamiento

- Conectar a S3 o compatible para subir y descargar contenido
- Guardar `storageKey` y metadatos en `documentVersions`

### Evaluación real de ACL

- Implementar servicio que, dado un usuario/roles, evalúe si puede leer/actualizar metadatos vs. binario
- Test unitarios de esa lógica

### Visualización segura

- Endpoint protegido `GET /documents/:id/content?version=`
- Cabeceras anti-cache y control de descarga vs. inline (content-disposition)
- Tokens temporales si se decide usar URL prefirmadas

### Retención y borrado

- Implementar cálculo de `deleteAt` según taxonomía/policy
- Soft delete (marcar `deletedAt` y ocultar en listados)
- Hard delete: proceso cron/queue que borre físicamente de S3 cuando llegue la fecha
- AuditLog para registrar quién borra, quién accede, cambios de ACL y retención

### Auditoría

- Guardar logs en `auditLogs` en cada acción relevante
- Endpoint `GET /documents/:id/audit` opcional

### Pruebas unitarias básicas

- Validación de DTOs
- Evaluación de ACL
- Cálculo de retención

## Resumen de los sprints

Así en dos sprints tienes:

- **Sprint 1:** contrato + esqueleto, swagger, esquemas, mocks
- **Sprint 2:** lógica real (S3, ACL, retención/auditoría)

Con esto puedes cerrar el `DESIGN.md` poniendo una tabla tipo:

| Sprint | Entregables clave                                                             |
| ------ | ----------------------------------------------------------------------------- |
| 1      | Proyecto NestJS con módulos, DTOs, Swagger, endpoints stub y seguridad básica |
| 2      | Integración S3 real, ACL funcional, retención + auditoría, tests unitarios    |

¿Querés que te arme directamente el texto de esa sección "Roadmap de 2 sprints" listo para pegar en tu `DESIGN.md`? (lo puedo redactar ya formateado).

## Ajuste y corrección

**Pregunta:** Pero no es mejor realizar primero los servicios en el sprint 1 también y tener algún módulo con lógica real para orientar a trainees/juniors?

### Respuesta actualizada

Exacto 🙌 — ese es un planteo totalmente válido y de hecho muchas empresas lo hacen en pruebas técnicas: en vez de dejar todo "stub", en el Sprint 1 ya tener algún módulo funcional completo sirve como "guía" para otros devs junior.

## 🏁 Sprint 1 Revisado (esqueleto + 1 módulo real)

- Infraestructura NestJS, ConfigModule, Swagger
- Esquemas Mongoose y DTOs
- Seguridad básica JWT + roles stub
- **Implementación real de 1 caso de uso:**
  - `POST /documents` con upload real a S3 o almacenamiento local
  - `GET /documents/:id` devolviendo datos desde Mongo
- El resto de endpoints definidos pero stub (retornan mock o 501 Not Implemented)
- `README.md` y `DESIGN.md` completos

## 🚀 Sprint 2 Revisado (lógica completa)

- Completar ACL real en todos los endpoints
- Implementar versiones (`POST /documents/:id/versions`)
- Visualización segura (`GET /documents/:id/content?version` con headers anti-cache y content-disposition)
- Retención (`deleteAt`, soft/hard delete) + proceso cron/queue
- Auditoría completa (`auditLogs` en cada acción)
- Tests unitarios de ACL y retención

## Implementación de Unit Tests

### Solicitud del usuario

Pedi implementar 1-2 unit tests de validación de DTOs o lógica pura a la ia ya que no tengo experiencia eso para el endpoint GET que tiene lógica real, enfocándose en la evaluación de ACL con datos dummy.

### Implementación realizada

Se crearon 2 archivos de unit tests:

#### 1. `src/documents/documents.controller.spec.ts`

Tests del controlador con lógica real del endpoint `GET /documents/:id`:

- ✅ Evaluación de ACL (Access Control List)
- ✅ Acceso autorizado para `user1`
- ✅ Acceso anónimo permitido
- ✅ Acceso denegado para usuarios no autorizados (`user2`, `user3`, etc.)
- ✅ Validación de múltiples usuarios con ForbiddenException
- ✅ Manejo de request ID automático
- ✅ Validación del MockAuthGuard

#### 2. `src/dto/dto-validation.spec.ts`

Tests de validación de DTOs:

- **UpdateAclDto**: Validación de ACL válido/inválido, arrays vacíos, campos faltantes
- **UpdateRetentionDto**: Validación de retention válido/inválido, deleteAt null, campos faltantes

### Verificación

Ejecute `npm test` y confirme que todos los tests funcionan correctamente:

- **15 tests pasados** de 15 total
