# Estándares de codificación — IntelliPark

- JavaScript: camelCase para variables/funciones y PascalCase para modelos/componentes.
- Un módulo por responsabilidad: routes → controllers → services → database.
- Respuestas HTTP: 2xx para operaciones exitosas, 4xx para errores del cliente y 5xx para errores del servidor.
- Contraseñas: nunca se almacenan en texto plano; se usa bcrypt.
- Autenticación: JWT mediante encabezado `Authorization: Bearer <token>`.
- Base de datos: Prisma ORM y PostgreSQL.
- Frontend: Angular standalone components, TypeScript y formularios.
- Git: commits pequeños y descriptivos; no subir `.env` ni `node_modules`.
