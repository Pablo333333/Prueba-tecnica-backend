# Prueba Técnica Backend - Gestión Documental

## ¿Cómo correr?

1. **Instalar dependencias**:

   ```bash
   npm install
   ```

2. **Ejecutar en desarrollo**:

   ```bash
   npm run start:dev
   ```

3. **Ver Swagger**:
   - Ingresar a la url: http://localhost:3000/api

## Supuestos

- **Base de datos**: Se usan mocks en memoria, no MongoDB real
- **Storage**: No hay integración real con S3, solo simulación
- **Autenticación**: JWT mockeado, sin validación real de tokens
- **Multi-tenancy**: Campo `customerId` presente pero sin enforcement

## ¿Qué quedó stub?

- **ACL evaluation**: Lógica de permisos documentada pero no funcional
- **Auditoría**: Logs registrados pero sin persistencia real
- **Retención**: Políticas definidas pero sin jobs automáticos
- **Storage binario**: Sin descarga real de archivos desde S3
- **Búsqueda**: Filtros básicos, sin motor de búsqueda avanzada

---

> Para detalles técnicos: ver `DESIGN.md`
