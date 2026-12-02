# Historial de cambios

## [1.0.0] - pendiente de publicación

La fecha se completa al desplegar y etiquetar `v1.0.0`.

### Agregado

- Navegación SPA con React Router.
- Consumo de la API REST: CRUD, búsqueda, filtros, orden, paginación y detalle.
- Autenticación, restauración de sesión, rutas protegidas y permisos por rol.
- Página de perfil protegida.
- Pruebas con Vitest y Testing Library (10 casos).
- Configuración por ambientes y Blueprint de Render (`render.yaml`).
- Prueba de humo (`pnpm smoke:production`).

### Verificado en local

- `pnpm install --frozen-lockfile` y `pnpm verify`.
- Build con la URL de producción y rutas profundas con `pnpm preview`.

### Limitaciones

- Token en `sessionStorage`.
- Sin refresh tokens ni revocación del JWT.
- Colección de tareas compartida entre cuentas.
