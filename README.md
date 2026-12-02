# Administrador de tareas - Frontend

Proyecto desarrollado por Gerard Andrei Hincapié Méndez para
la asignatura Diseño Frontend con Frameworks.

Actividad EC3 F3 A12: pruebas automatizadas, configuración por ambientes,
despliegue y liberación 1.0.0 del Administrador de tareas con autenticación
(actividad 11), CRUD remoto (actividad 10) y navegación SPA (actividad 9).

## Tecnologías

- React
- React Router 7.18.4 (modo declarativo)
- TypeScript
- Vite
- PNPM
- CSS
- Fetch API (cliente HTTP propio)
- Vitest, jsdom y Testing Library
- Render (sitio estático)
- Git y GitHub

## Funciones actuales

- Navegación SPA: inicio, tareas, detalle y página 404.
- Listado paginado en el servidor (cinco por página).
- Búsqueda, filtro por estado y ordenamiento ejecutados por la API.
- Creación, edición y cambio de estado (POST y PATCH).
- Eliminación con confirmación (DELETE 204), también desde el detalle.
- Detalle consultado por identificador (GET /api/tasks/:id) con control
  de 404.
- Validación accesible del título (obligatorio, de 3 a 120 caracteres).
- Estados de carga, vacío, error y reintento.
- Cancelación de solicitudes obsoletas con AbortController.
- Interfaz adaptable a pantallas estrechas.
- Registro, inicio y cierre de sesión contra la API (JWT).
- Restauración de la sesión al recargar mediante GET /api/auth/me.
- Rutas protegidas (`/tasks`, `/tasks/:taskId`, `/profile`) y rutas solo para
  visitantes (`/login`, `/register`).
- Eliminación visible únicamente para el rol admin; la API sigue exigiéndolo.
- Tratamiento distinto de 401 (cierra la sesión) y 403 (informa sin cerrarla).

## Integración con la API REST

La aplicación consume la API de tareas mediante Fetch API. localStorage
ya no se usa: la API es la fuente de verdad.

### Requisitos

- Backend (task-api-express) disponible en http://localhost:3000 con el
  contrato de la guía: listado paginado `{ data, meta }` que acepta
  `page`, `limit`, `search`, `status`, `sortBy` y `order`.
- Frontend ejecutado mediante Vite (el proxy solo funciona con `pnpm dev`).
- MongoDB Atlas conectado desde el Backend.

### Configuración local

1. Copiar `.env.example` como `.env.local`.
2. Confirmar `VITE_API_URL=/api`. No es un secreto; las credenciales de
   Atlas pertenecen solo al `.env` del Backend.
3. Iniciar el Backend con `pnpm dev`.
4. Iniciar el Frontend con `pnpm dev`. El proxy de Vite reenvía `/api` a
   `http://localhost:3000`.

### Capas

| Archivo | Responsabilidad |
|---|---|
| config/env.ts | Lee y valida VITE_API_URL. |
| services/http.service.ts | Fetch, JSON, response.ok, 204 y errores normalizados (HttpError). |
| services/task.api.service.ts | Rutas, métodos y parámetros de consulta de las tareas. |
| hooks/useTaskList.ts | Consulta la lista, conserva meta, cancela solicitudes y permite reintentar. |
| models/api.types.ts | Contrato HTTP: respuestas, metadatos, errores y consulta. |

### Cambios respecto a la actividad 9

- Se retiraron el almacenamiento local, la consulta local y las tareas
  iniciales (data/tasks.ts, task-storage y task-query).
- App.tsx solo declara rutas; TasksPage coordina la consulta remota y
  TaskDetailPage consulta por id.
- Se retiró el botón "Eliminar completadas" porque la API no tiene esa
  ruta, y la búsqueda en la URL del desafío de la actividad 9.
- El resumen indica el total de la consulta y el conteo de la página
  actual, porque la API no entrega totales por estado.

## Autenticación y sesión

- El token se envía como `Authorization: Bearer <token>` desde
  `http.service.ts`, solo cuando el servicio que llama entrega un token.
- Solo se guarda `accessToken` en `sessionStorage` (clave
  `task-manager.access-token`), centralizado en `session.service.ts`. No se
  guardan contraseñas, usuario ni correo. El usuario se recupera con
  `/auth/me`; el Frontend nunca decodifica el JWT.
- `AuthProvider` expone `status` (`checking`, `anonymous`, `authenticated`,
  `error`), `user`, `accessToken`, `login`, `register`, `logout` y
  `retrySession` mediante `AuthContext` y el hook `useAuth`.
- Un 401 en una solicitud con token elimina la sesión local y envía al
  login; un 403 muestra "No tienes permiso" y conserva la sesión.
- `sessionStorage` es accesible para JavaScript: un ataque XSS podría leer el
  token. Una versión de producción usaría cookies HttpOnly o un BFF, fuera del
  alcance de esta actividad.
- Cerrar sesión borra el token del navegador, pero no lo revoca en el servidor:
  deja de valer al expirar.
- Las tareas aún no pertenecen a un usuario; todas las cuentas ven la misma
  colección.

### Cuentas de prueba

El registro siempre crea el rol `user`. El rol `admin` se asigna desde el
Backend con su script administrativo; después hay que iniciar sesión otra vez
para obtener un token con el rol nuevo. No se incluyen credenciales en el
repositorio.

## Rutas

| Ruta | Página | Responsabilidad |
|---|---|---|
| `/` | HomePage | Presenta la aplicación. Pública. |
| `/login` | LoginPage | Inicio de sesión. Solo visitantes. |
| `/register` | RegisterPage | Registro de cuenta. Solo visitantes. |
| `/profile` | ProfilePage | Datos del usuario autenticado. Protegida. |
| `/tasks` | TasksPage | CRUD remoto, consulta y paginación. Protegida. |
| `/tasks/:taskId` | TaskDetailPage | Detalle de una tarea; mensaje si no existe. Protegida. |
| `*` | NotFoundPage | Respuesta para direcciones inexistentes. |

## Requisitos

- Node.js
- PNPM
- Git para clonar el repositorio

## Instalación

```bash
git clone https://github.com/gambit-git/task-manager-frontend.git
cd task-manager-frontend
pnpm install
```

## Ejecución

```bash
pnpm dev
```

## Validación técnica

```bash
pnpm install --frozen-lockfile
pnpm verify
```

`pnpm verify` ejecuta lint, las pruebas y el build. Las pruebas usan Fetch
simulado y no necesitan Express ni Atlas. `pnpm test:watch` las repite al
guardar.

## Estructura principal

- components: componentes visuales.
- config: variables de entorno.
- context: AuthContext (contrato del estado de sesión).
- hooks: useTaskList y useAuth.
- providers: AuthProvider.
- routes: ProtectedRoute y PublicOnlyRoute.
- layouts: AppLayout (estructura compartida con Outlet).
- models: tipos e interfaces (Task, contrato HTTP, estados de solicitud).
- pages: HomePage, LoginPage, RegisterPage, ProfilePage, TasksPage,
  TaskDetailPage y NotFoundPage.
- services: cliente HTTP, autenticación, sesión y tareas.
- utils: validación del título y formato de fechas.
- styles: estilos globales.
- docs: preguntas de cierre, pruebas y evidencias.

## Modelos

Cada tarea contiene id, title, status, createdAt y updatedAt. El campo
status solo admite pending y completed (tipo TaskStatus). Las fechas son
cadenas ISO. Los criterios de la interfaz (TaskFilter y TaskSort) se
traducen a `status`, `sortBy` y `order` en TasksPage.

## Desafíos individuales

- Actividad 5: AppFooter recibe courseName como propiedad.
- Actividad 6: TaskStatusBadge recibe status de tipo TaskStatus.
- Actividad 7: eliminar tareas completadas (retirado en la actividad 10
  porque la API no ofrece esa operación).
- Actividad 8: paginación; desde la actividad 10 la hace el servidor
  mediante page, limit y los metadatos de la respuesta.
- Actividad 9: búsqueda en la URL con useSearchParams (retirada al pasar
  la consulta a TasksPage; puede retomarse con el desafío de la
  actividad 10).
- Actividad 11: página de perfil protegida (`/profile`) que lee el usuario de
  `useAuth` sin hacer solicitudes nuevas.

## Ambientes y producción

| Archivo | VITE_API_URL |
|---|---|
| .env.local (copia de .env.example) | /api |
| .env.test | /api |
| .env.production.example | URL HTTPS del Backend terminada en /api |

- Frontend: pendiente de despliegue.
- API: https://task-api-express-gambit.onrender.com
- Versión: 1.0.0

Consulta docs/deployment-configuration.md, docs/release-checklist.md y
CHANGELOG.md.
