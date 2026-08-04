# Módulos y pruebas

1. `/api/auth/register` — registrar cliente.
2. `/api/auth/login` — iniciar sesión y obtener JWT.
3. `/api/auth/perfil` — probar ruta protegida.
4. `/api/auth/admin` — probar autorización ADMIN.
5. `/api/vehiculos` — CRUD autenticado.
6. `/api/parqueaderos` — CRUD; crear/editar/eliminar requiere ADMIN.
7. `/api/estacionamientos` — entrada/salida y disponibilidad.
8. `/api/reservas` — reservas por usuario; ADMIN puede consultar todas.
9. `/api/pagos` — registro de pago académico/simulado.

Para Postman, primero login y copia `token`; usa `Authorization → Bearer Token` en las rutas protegidas.
