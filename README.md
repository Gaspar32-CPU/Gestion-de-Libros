# Bookly — Frontend

Interfaz web de **Bookly**, un sistema para gestionar préstamos de libros de una
biblioteca. Cada organización (liceo, instituto, biblioteca) tiene su propio
catálogo, usuarios y configuración.

La API vive en otro repositorio:
[backend---gestor-de-libros](https://github.com/Gaspar32-CPU/backend---gestor-de-libros).
Para usar la app necesitás tenerla corriendo.

## Qué incluye

- **Lectores:** catálogo con búsqueda y filtros, ficha del libro con reseñas,
  pedido de préstamos, extensiones y contador de libros pedidos.
- **Administradores de la organización:** gestión del catálogo (alta manual,
  búsqueda por ISBN, escaneo e importación desde Excel), préstamos y
  devoluciones, usuarios, reportes de problemas y configuración (logo, colores,
  horarios, plazos y textos de los avisos).
- **Plataforma:** administración de organizaciones y planes, y páginas públicas
  (landing, precios).

## Stack

React 19 · Vite · Tailwind CSS 4 · Material UI (iconos) · React Router 7 · Axios ·
Zod · React Compiler.

## Empezar

Requisitos: Node.js 20.19 o superior y el backend corriendo en
http://localhost:3001 (ver su README).

```bash
# 1. Variables de entorno
cp .env.example .env     # VITE_API_URL apunta a http://localhost:3001/api

# 2. Instalar y arrancar
npm install
npm run dev              # http://localhost:5173
```

Con el seed del backend podés entrar con `mauro.aires@anima.edu.uy` y la
contraseña `password123` (es un lector; el README del backend explica cómo
convertirlo en admin para ver las pantallas de administración).

## Scripts

| Comando                                   | Qué hace                          |
| ----------------------------------------- | --------------------------------- |
| `npm run dev`                             | Servidor de desarrollo con HMR.   |
| `npm run build`                           | Build de producción en `dist/`.   |
| `npm run preview`                         | Sirve el build para probarlo.     |
| `npm run lint`                            | ESLint.                           |
| `npm run format` / `npm run format:check` | Prettier.                         |
| `npm test`                                | Tests unitarios (runner de Node). |

## Estructura

```
src/
├── features/     ← una carpeta por funcionalidad (auth, catalogo, prestamos,
│                   configuraciones, usuarios, landing...), cada una con sus
│                   páginas, componentes y servicios
├── components/   ← componentes compartidos (header, sidebar, select...)
├── layouts/      ← layouts por rol (usuario, admin, super admin)
├── routes/       ← rutas y protección por rol
├── context/      ← sesión (AuthProvider)
├── services/     ← cliente de la API (axios)
└── utils/        ← utilidades
```

## Contribuir

Los PRs son bienvenidos. Leé la [guía de contribución](CONTRIBUTING.md): `develop`
está protegido, así que se trabaja en una rama propia (o en un fork) y se abre un
pull request, que tiene que ser aprobado antes de mergear.
