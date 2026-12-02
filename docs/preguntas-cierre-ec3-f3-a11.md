# Preguntas de cierre EC3 F3 A11

## 1. ¿Qué diferencia existe entre autenticación y autorización?

La autenticación responde quién hace la solicitud: el login comprueba las
credenciales y la API entrega un JWT. La autorización responde qué puede hacer
esa identidad: solo el rol `admin` puede ejecutar `DELETE /api/tasks/:id`. Un
usuario puede estar autenticado y aun así recibir un 403.

## 2. ¿Qué información guarda sessionStorage y qué información no debe guardar?

Solo guarda el `accessToken`, bajo la clave `task-manager.access-token`. No debe
guardar contraseñas, el usuario completo ni el correo: la identidad se vuelve
a pedir a `/auth/me` cuando hace falta. Tampoco hay refresh token.

## 3. ¿Por qué se consulta /api/auth/me al recargar?

Porque tener un token guardado no demuestra que siga siendo válido: pudo
expirar o alterarse. `AuthProvider` lee el token, entra en `checking` y solo
pasa a `authenticated` si `/auth/me` responde 200. Además, así el rol y los
datos son los actuales y no una copia vieja.

## 4. ¿Por qué el Frontend no debe confiar en decodificar un JWT sin verificarlo?

Un JWT se puede decodificar sin la clave, pero eso no comprueba la firma: el
navegador no tiene el secreto y cualquiera puede fabricar un token con el rol
que quiera. Solo la API puede verificar la firma, así que el Frontend toma la
identidad de `/auth/me` y no lee el contenido del token.

## 5. ¿Qué responsabilidad tiene AuthProvider?

Administra el estado de sesión (`status`, `user`, `accessToken`), restaura la
sesión al cargar, ejecuta login, registro y cierre, guarda y borra el token en
`sessionStorage` mediante `session.service.ts`, y registra el manejador que
cierra la sesión cuando el cliente HTTP recibe un 401 con token.

## 6. ¿Qué beneficio ofrece useAuth?

Da acceso al contexto sin pasar `user` y `accessToken` por propiedades en
muchos niveles, y lanza un error claro si se usa fuera de `AuthProvider`. Los
componentes dependen del hook y no de cómo se implementa el estado.

## 7. ¿Qué representa el estado checking?

Que hay un token guardado y `/auth/me` todavía lo está validando. Mientras
dura, `ProtectedRoute` y `PublicOnlyRoute` muestran "Validando la sesión..."
en lugar de redirigir, para no mandar al login a quien tiene una sesión válida
que aún no se ha confirmado.

## 8. ¿Qué diferencia existe entre 401 y 403?

El 401 dice que la solicitud no trae una identidad aceptable (falta el token,
está alterado o expiró); si había token, el cliente cierra la sesión local y
pide un nuevo login. El 403 dice que la identidad es válida pero sin permiso;
se informa "No tienes permiso para realizar esta acción" y la sesión se
conserva.

## 9. ¿Por qué ProtectedRoute no sustituye la seguridad del Backend?

Porque corre en el navegador, que controla el usuario: se puede saltar con
DevTools, con otro cliente HTTP o con una solicitud manual. Solo mejora la
experiencia al evitar mostrar páginas que fallarían. La API valida el JWT en
cada solicitud y es la frontera real.

## 10. ¿Por qué ocultar Eliminar a user no constituye autorización?

Ocultar el botón evita confusión, pero no impide enviar un `DELETE` armado a
mano. Por eso el Backend exige el rol `admin` y responde 403 aunque la
interfaz no ofrezca la opción.

## 11. ¿Por qué un cambio de rol exige iniciar sesión de nuevo?

El rol viaja dentro del JWT al momento de emitirlo y el token ya emitido no
cambia. Tras asignar `admin` en la base de datos, el token anterior sigue
diciendo `user` hasta que el usuario inicia sesión y recibe uno nuevo.

## 12. ¿Qué ocurre realmente al seleccionar Cerrar sesión?

El Frontend borra el token de `sessionStorage`, limpia `user` y `accessToken`
del estado y pasa a `anonymous`, y se redirige a `/login`. La API no revoca el
JWT, porque no hay lista de revocación: una copia del token seguiría siendo
válida hasta que expire.

## 13. ¿Qué riesgo conserva sessionStorage ante XSS?

Cualquier script que se ejecute en la página (por una vulnerabilidad XSS o una
dependencia comprometida) puede leer `sessionStorage` y robar el token. Las
cookies HttpOnly no son accesibles desde JavaScript y reducen ese riesgo, pero
requieren cambios en el Backend que esta actividad no incluye.

## 14. ¿Por qué las tareas todavía no pertenecen a un usuario específico?

Porque el modelo `Task` no tiene `userId`. La autorización actual se basa en
roles, no en propiedad: todas las cuentas autenticadas consultan y modifican la
misma colección. Por eso la interfaz dice "Tareas" y no "mis tareas".

## 15. ¿Qué dificultad encontraste al integrar la sesión y cómo la resolviste?

Con la regla `react-hooks/set-state-in-effect` de ESLint: la guía llama a
`validateSession` desde un efecto y esa función cambiaba el estado de forma
síncrona al empezar (`checking`), lo que el lint marca como error. Lo resolví
dejando el estado inicial en `checking` cuando ya hay token, sacando esos
cambios de `validateSession` (solo `retrySession` los hace antes de reintentar)
y llamando a una función asíncrona local desde el efecto. Otro ajuste fue en el
detalle de la tarea: un 403 al eliminar no debe reemplazar toda la página por
el error, así que muestra el mensaje y conserva la tarea visible.
