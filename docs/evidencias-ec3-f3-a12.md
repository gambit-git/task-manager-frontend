# Evidencias EC3 F3 A12

## Identificación

- Repositorio: https://github.com/gambit-git/task-manager-frontend
- Commit:
- Etiqueta:
- URL Frontend:
- URL Backend: https://task-api-express-gambit.onrender.com
- Fecha:

## Calidad

Ejecutado en local el 2026-12-02.

- Instalación: `pnpm install --frozen-lockfile` aprobada.
- verify: lint, pruebas y build aprobados.
- Pruebas: 10 de 10 en 4 archivos (9 de la guía y 1 del desafío).
- Build y preview: build con la URL de producción; con `pnpm preview`, `/`,
  `/login`, `/register`, `/tasks` y `/tasks/abc123` respondieron 200 con HTML.

## Producción

Backend publicado, consultado el 2026-12-02 sin credenciales:

- health: 200.
- health/database: 200.
- api-docs.json: 200.
- /api/tasks sin token: 401.
- /api/auth/me sin token: 401.

Frontend publicado:

- Ruta profunda:
- Prueba de humo:

## Aceptación

| Caso | Resultado | Evidencia |
|---|---|---|
| Registro y login | | |
| Restauración | | |
| CRUD user | | |
| 403 user | | |
| 204 admin | | |
| Filtros y página | | |
| Logout | | |

## Seguridad

- [ ] Sin tokens.
- [ ] Sin contraseñas.
- [ ] Sin MONGODB_URI.
- [ ] Sin JWT_SECRET.
