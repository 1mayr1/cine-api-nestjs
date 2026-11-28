# API REST - Sistema de Gestión de Cine

El Backend fue desarrollado con **NestJS**, **TypeScript**, **TypeORM** y **PostgreSQL** siguiendo una arquitectura en capas (`Controller -> Service -> Repository`). Incluye borrado lógico en todas las entidades, validaciones con DTOs, documentación interactiva con **Scalar / Swagger** y autenticación **JWT**.

## Tecnologías principales
- **Framework:** NestJS + TypeScript
- **Base de datos:** PostgreSQL + TypeORM
- **Validación:** `class-validator` y `class-transformer`
- **Documentación API:** Swagger / Scalar (`/docs`)
- **Seguridad:** JWT (`@nestjs/jwt`) y encriptación con `bcrypt`

## Requisitos previos
- Node.js v20 o superior
- PostgreSQL ejecutándose localmente o en contenedor

## Instalación y ejecución
## Instalar
- npm install
## Configurar variables de entorno
- cp .env.example .env
## Ejecutar el servidor en modo desarrollo
- npm run start:dev

## Documentación de Endpoints (Scalar)
- Autenticación (/auth): POST /auth/register y POST /auth/login (devuelve access_token JWT).

- Salas (/salas): Gestiona las salas de proyección (2D, 3D) y su capacidad

- Géneros (/generos): Catálogo de géneros cinematográficos.

- Películas (/peliculas): Gestiona la cartelera y asignación N:M de géneros (POST /peliculas/:id/generos).

- Funciones (/funciones): Programa los horarios vinculando sala, película y precio.

- Clientes (/clientes): Registra clientes e historial de compras (protegido con JWT).

- Boletos (/boletos): Venta y anulación de entradas con validación de capacidad de sala, asientos únicos por función y herencia automática de precio (protegido con JWT).

## Rutas protegidas
1. Ejecuta POST/auth/register para crear un usuario y luego POST /auth/login para obtener el access_token.
2. En la sección Authentication de Scalar, selecciona Bearer y pega el token recibido.
3. Ejecuta las peticiones protegidas de /clientes y /boletos.

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/TU_USUARIO/TU_REPOSITORIO.git
   cd TU_REPOSITORIO