# IntelliPark — proyecto formativo SENA

Sistema de gestión de parqueaderos con API REST en Node.js/Express, PostgreSQL/Prisma y frontend Angular.

## Módulos
- Autenticación: registro/login con bcrypt y JWT.
- Autorización: roles ADMIN y CLIENTE.
- Vehículos: CRUD.
- Parqueaderos: CRUD.
- Estacionamientos: entrada/salida y control de cupos.
- Reservas: creación, consulta y cancelación.
- Pagos: registro académico/simulado de pagos y referencias.
- Frontend Angular conectado a la API.
- Git/GitHub para versionamiento.

## Arranque backend
```bash
npm install
npx prisma generate
npx prisma migrate dev
npm run db:seed
npm run dev
```

Admin de demostración creado por seed:
- correo: `admin@intellipark.com`
- contraseña: `Admin123*`

> Cambia esta contraseña si vas a publicar el proyecto.

API: `http://localhost:3000`

## Arranque frontend
En otra terminal:
```bash
cd intellipark-frontend
npm install
npm start
```

Angular: `http://localhost:4200`

## Evidencias sugeridas
- GA7-AA1: este README, estructura, Git/GitHub y estándares.
- GA7-AA2: módulos backend y pruebas.
- GA7-AA3: API web y servicios.
- GA7-AA4: `intellipark-frontend` con componentes/formularios.
- GA7-AA5: API REST, endpoints y pruebas en Postman.
