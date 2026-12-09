# Gestión de Eventos Académicos

Aplicación web desarrollada para administrar eventos académicos conferencias, talleres y seminarios, registrar participantes y gestionar sus inscripciones.

## Tecnologías utilizadas
* **Frontend:** Angular 21, Standalone Components, Signals, Reactive Forms y Bootstrap 5.
* **Backend:** .NET 10 - ASP.NET Core Web API y Entity Framework Core.
* **Base de datos:** SQL Server 2022.
* **Pruebas y despliegue:** Jest, Angular Testing Library y Docker Compose.

## Requisitos previos
* Tener instalado **Docker Desktop** y que esté abierto antes de ejecutar los comandos.
* *Opcional, solo si se desea ejecutar sin Docker*: .NET 10 SDK y Node.js 22+.

## Levantar el proyecto con Docker

1. Clonar el repositorio y entrar a la carpeta del proyecto:
   git clone URL DEL PROYECTO
   cd gestion-eventos-academicos


2. Levantar todos los servicios, Base de datos, Backend y Frontend:
   docker compose up -d --build

3. Abrir en el navegador:
   * **Sistema Web, Frontend:** http://localhost:4200
   * **Documentación de la API, Swagger:** http://localhost:5000/swagger

4. Para detener los contenedores al terminar:
   docker compose down

## Cómo ejecutar en modo local sin Docker para Backend/Frontend


1. Levantar solo la base de datos en Docker:
   docker compose up -d sqlserver

2. En una terminal, iniciar el backend:
   cd backend
   dotnet run

3. En otra terminal, iniciar el frontend:
   cd frontend
   npm install
   npm start


## Ejecutar las pruebas automatizadas

El frontend cuenta con **14 suites de pruebas - 29 tests** que validan servicios, componentes e integración de pantallas:

cd frontend
npm test
npm run test:coverage
