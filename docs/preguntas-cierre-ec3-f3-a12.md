# Preguntas de cierre EC3 F3 A12

## 1. ¿Qué diferencia existe entre prueba automatizada, humo y aceptación?

La prueba automatizada ejecuta un escenario controlado y compara el resultado,
aquí con Vitest y Fetch simulado. La prueba de humo es una comprobación breve
después del despliegue: sitio, ruta profunda y salud de la API. La aceptación
recorre a mano los flujos reales como visitante, user y admin contra la API y
Atlas.

## 2. ¿Por qué Fetch simulado no demuestra que Atlas funciona?

Porque la solicitud nunca sale del proceso de pruebas: la respuesta la define
el propio test. Demuestra cómo reacciona el cliente, pero no la red, CORS, la
API ni la base de datos.

## 3. ¿Qué comprueba una guarda y qué seguridad continúa en el Backend?

La guarda comprueba el estado de sesión del navegador y decide si muestra la
ruta, espera o redirige. La validación del JWT, del rol y de los datos sigue en
Express, que rechaza cualquier solicitud no autorizada aunque se salte la
interfaz.

## 4. ¿Por qué VITE_API_URL es pública y JWT_SECRET no?

Vite incrusta las variables `VITE_` en el JavaScript que descarga el navegador,
así que cualquiera puede leerlas. Es solo una dirección. `JWT_SECRET` firma los
tokens: quien lo conozca puede fabricar identidades, por lo que vive solo en el
Backend.

## 5. ¿Por qué cambiar VITE_API_URL exige otro build?

Porque el valor se sustituye al compilar y queda escrito dentro de `dist`. El
sitio estático no lee variables de entorno mientras se ejecuta.

## 6. ¿Qué función cumple la reescritura hacia index.html?

Rutas como `/tasks` no son archivos. La reescritura hace que el proveedor
entregue `index.html` y React Router resuelva la dirección en el navegador. Sin
ella, recargar una ruta profunda daría un 404 del proveedor.

## 7. ¿Qué diferencia existe entre build, deploy y release?

Build transforma el código en los archivos de `dist`. Deploy publica esa
construcción en la infraestructura. Release es la versión aprobada e
identificada, aquí la etiqueta `v1.0.0` sobre un commit.

## 8. ¿Por qué CORS_ORIGIN debe ser exacto?

El navegador compara el origen (esquema, dominio y puerto). Una ruta o una
diagonal final no coinciden, y usar `*` permitiría que cualquier sitio leyera
las respuestas. CORS no autentica ni autoriza; solo limita qué páginas pueden
leer la API desde un navegador.

## 9. ¿Qué diferencia existe entre 401 y 403?

401: la identidad falta o no es válida; con token, el cliente cierra la sesión.
403: la identidad es válida pero sin permiso; se informa y la sesión continúa.

## 10. ¿Por qué ocultar Eliminar no sustituye la autorización?

Porque el botón es solo interfaz. Un `DELETE` enviado a mano seguiría llegando
a la API, que por eso exige el rol `admin`.

## 11. ¿Cómo demuestras que v1.0.0 corresponde al deploy?

Comparando el hash del commit que muestra Render en el despliegue con el de
`git rev-list -n 1 v1.0.0` y el de la etiqueta en GitHub. Los tres deben ser
iguales.

## 12. ¿Qué mejorarías para un sistema sensible?

Cookies HttpOnly o un BFF en lugar de `sessionStorage`, tokens de corta duración
con rotación y revocación, política de seguridad de contenido (CSP), propiedad
de las tareas por usuario, verificación de correo, segundo factor y pruebas de
extremo a extremo en una integración continua.
