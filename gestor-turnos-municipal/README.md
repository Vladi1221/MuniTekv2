# Gestor municipal de turnos

Base inicial para desarrollar en equipo un sistema de gestión de turnos municipales.

## Requisitos

- Node.js 22 o superior.
- Git.

El proyecto no necesita dependencias externas.

## Iniciar el proyecto

Desde la carpeta del repositorio:

```bash
npm install
npm run dev
```

Abrir http://localhost:3000 en el navegador.

La configuración predeterminada funciona sin un archivo .env. Para cambiarla, copiar .env.example como .env y editar los valores.

## Estructura

- `public/`: frontend (HTML, CSS y JavaScript).
- `src/server.js`: servidor HTTP y API inicial.
- `test/`: pruebas básicas.
- `.env.example`: configuración de ejemplo sin secretos.
- `.gitignore`: archivos locales que no deben subirse.

## API inicial

| Método | Ruta | Descripción |
|---|---|---|
| GET | /api/salud | Verifica el funcionamiento del servidor. |
| GET | /api/turnos | Devuelve una lista vacía de ejemplo. |

## Pruebas

```bash
npm test
```

## Desarrollo en equipo

Crear una rama por tarea y abrir un pull request para integrar cambios a la rama principal. Ejecutar las pruebas antes de integrar.

## Pendiente de implementar

- Base de datos y persistencia.
- Usuarios, autenticación y permisos.
- Gestión de servicios, disponibilidad y turnos.
- Validación, privacidad y protección de datos personales.

Esta es una base de desarrollo, no un sistema listo para producción. No utilizar datos reales de ciudadanos ni publicar credenciales en el repositorio.
