# Configuración de despliegue EC3 F3 A12

## Frontend

- Repositorio: https://github.com/gambit-git/task-manager-frontend
- Rama: ec3-a12-pruebas-despliegue
- Servicio: task-manager-frontend-gambit (sitio estático)
- URL prevista: https://task-manager-frontend-gambit.onrender.com
  (confirmar la que asigne Render)
- Build: `corepack enable && pnpm install --frozen-lockfile && pnpm verify`
- Publicación: dist
- VITE_API_URL: https://task-api-express-gambit.onrender.com/api
- Rewrite: `/*` hacia `/index.html`

## Backend relacionado

- Repositorio: https://github.com/gambit-git/task-api-express
- URL: https://task-api-express-gambit.onrender.com
- CORS_ORIGIN: el origen exacto del Frontend, sin ruta ni diagonal final
- Salud: /health
- Salud de Atlas: /health/database
- Documentación: /api-docs

`CORS_ORIGIN` admite un solo origen. Al cambiarlo por el de este Frontend, el
cliente mínimo del repositorio Backend deja de estar autorizado.

## Pasos en Render

1. New, Blueprint, y seleccionar el repositorio y la rama.
2. Escribir `VITE_API_URL` cuando Render lo solicite.
3. Esperar a que instalación, pruebas y build aprueben.
4. Copiar la URL del sitio y usarla como `CORS_ORIGIN` en el Backend.
5. Volver a desplegar el Backend.
6. Ejecutar la prueba de humo (PowerShell):

```powershell
$env:FRONTEND_URL = "https://task-manager-frontend-gambit.onrender.com"
$env:BACKEND_URL = "https://task-api-express-gambit.onrender.com"
pnpm smoke:production
Remove-Item Env:FRONTEND_URL
Remove-Item Env:BACKEND_URL
```

No copies MONGODB_URI, JWT_SECRET, tokens ni contraseñas.
