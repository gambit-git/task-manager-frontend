# Evidencias EC3 F3 A11

## Entorno

- Rama: ec3-a11-autenticacion
- React: 19 (ver `package.json`)
- React Router: 7.18.4 (modo declarativo)
- URL local del Frontend: http://localhost:5173
- URL local del Backend: http://localhost:3000 (task-api-express, con
  registro, login, `/auth/me`, JWT y roles)

## Casos

Resultados de las pruebas manuales. Las celdas vacías se llenan al ejecutar
cada caso contra el Backend; nadie debe pegar tokens ni contraseñas aquí.

| Caso | HTTP | Resultado | Evidencia |
|---|---:|---|---|
| Registro válido | 201 | | |
| Correo duplicado | 409 | | |
| Login inválido | 401 | | |
| Login válido | 200 | | |
| /auth/me | 200 | | |
| /tasks sin token | 401 | | |
| CRUD con user | 2xx | | |
| DELETE con user | 403 | | |
| DELETE con admin | 204 | | |
| Token alterado | 401 | | |

### Cómo ejecutar cada caso

- **Registro 201 / 409:** `/register` con una cuenta nueva y luego con el
  mismo correo. Debe pasar a `/login` con el correo ya escrito y, en el
  segundo intento, mostrar "Ya existe una cuenta con ese correo electrónico".
- **Login 401 / 200:** contraseña incorrecta (mensaje con referencia, sin
  cerrar nada) y luego correcta (pasa a `/tasks`).
- **/auth/me 200:** recargar `/tasks` con sesión; en Network debe verse la
  solicitud a `/api/auth/me` antes que la de tareas.
- **/tasks sin token 401:** con Postman o Swagger, sin encabezado; en el
  navegador, abrir `/tasks` como visitante debe redirigir a `/login`.
- **CRUD con user:** crear, editar y completar una tarea; el botón Eliminar
  no debe aparecer.
- **DELETE con user 403:** solicitud manual a `DELETE /api/tasks/:id` con el
  token de un `user` (Postman). En la interfaz, el 403 muestra "No tienes
  permiso" y la sesión continúa.
- **DELETE con admin 204:** asignar `admin` con el script del Backend, iniciar
  sesión otra vez, comprobar que aparece Eliminar y eliminar una tarea.
- **Token alterado 401:** cambiar el valor de `task-manager.access-token` en
  DevTools y recargar `/tasks`; se elimina el token, se muestra `/login` con
  el aviso de sesión inválida y, tras iniciar sesión, vuelve a `/tasks`.

## Rutas y sesión

- Redirección a login:
- Recuperación de la ruta intentada:
- Restauración después de recargar:
- Cierre y botón Atrás:

## Calidad

- pnpm lint: sin errores (ejecutado el 2026-12-01).
- pnpm build: sin errores (ejecutado el 2026-12-01).
- Consola del navegador:

## Protección de datos

Confirmo que las evidencias no muestran contraseñas,
tokens completos, JWT_SECRET ni MONGODB_URI.
