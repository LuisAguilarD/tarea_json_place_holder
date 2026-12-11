# AGENTS.md — tarea_json_place_holder

## Reglas del agente
- Haz solo lo que se pide. No agregues funcionalidades extra.
- Modifica solo los archivos que la tarea necesita.
- No instales dependencias sin pedir permiso primero.
- No leas archivos que no sean necesarios para la tarea.
- Respuestas cortas: qué cambiaste y dónde. Sin explicaciones largas.
- Si algo no está claro, pregunta antes de hacerlo.

## Stack
- React + Vite + JavaScript (`.jsx` / `.js`). NO TypeScript.
- CSS normal con variables. NO Tailwind ni librerías de UI.
- Gestor de paquetes: pnpm.
- API: JSONPlaceholder (`https://jsonplaceholder.typicode.com`).
  - Endpoints: `GET /users`, `GET /posts`, `GET /posts?userId={id}`, `POST /posts`, `PUT /posts/{id}`, `DELETE /posts/{id}`.
  - La API no guarda los cambios: después de crear, editar o eliminar, actualiza el estado local.

## Estructura
- `src/api/` — funciones `fetch` hacia JSONPlaceholder. Solo aquí se hacen las peticiones HTTP.
- `src/hooks/` — hooks personalizados (carga, error, datos). Usan `src/api/`.
- `src/components/` — componentes reutilizables (tarjetas, formulario, botones, mensajes).
- `src/pages/` — vistas: Inicio, Usuarios, Publicaciones, Detalle de usuario.
- `src/styles/` — `variables.css` (colores, fuentes, espaciados) y estilos globales.
- `references/` — capturas del diseño. No es código; no se importa desde `src/`.

## Funcionalidad (resumen)
- Inicio: diseño claro y enlaces a Usuarios y Publicaciones.
- Usuarios: nombre, correo, empresa y botón para ver sus publicaciones.
- Publicaciones: listar, crear, editar y eliminar.
- Detalle de usuario: publicaciones filtradas por usuario y un mensaje amigable si no tiene ninguna.

## Requisitos de la tarea
- Peticiones con `fetch` (no axios, salvo que se autorice).
- Datos con `useState` y `useEffect`. Sin librerías de estado.
- Formularios de crear y editar: no permiten enviar campos vacíos (ignorar solo espacios) y muestran el error junto al campo.
- Mensajes claros cuando se crea, se edita o se elimina una publicación, y cuando no hay datos.
- Siempre muestra estados de carga y de error.

## Checklist antes de entregar
- La navegación entre todas las vistas funciona.
- La API responde en todas las vistas.
- No hay errores ni advertencias en la consola.

## Uso de references/
- Abre una imagen solo si la tarea es de estilos o UI, y solo la de la vista que estás tocando:
  `inicio.png`, `usuarios.png`, `publicaciones.png`, `detalle_usuario.png`.
- Colores y fuentes se definen una sola vez en `src/styles/variables.css`.
- Los componentes usan `var(--...)`. No pongas colores ni fuentes fijos en otros archivos.
