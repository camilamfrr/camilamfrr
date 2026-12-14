# Hola, soy Camila Ferro

**Full-Stack Developer · TypeScript · Next.js · NestJS · PostgreSQL**

Desarrolladora Full-Stack radicada en Buenos Aires, Argentina, egresada de **IntegrarTEC 2026**. Me especializo en el desarrollo de APIs REST robustas, aplicaciones web modernas con TypeScript y soluciones potenciadas con IA (RAG), con foco en seguridad (JWT/RBAC), arquitectura limpia, accesibilidad web, testing automatizado y entornos Dockerizados.

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Conectar-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/TU-USUARIO-LINKEDIN)
[![Email](https://img.shields.io/badge/Email-Contactar-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:tu-email@ejemplo.com)
[![GitHub](https://img.shields.io/badge/GitHub-camilamfrr-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/camilamfrr)

---

## Proyectos Destacados

### PispIAr — Plataforma de Manuales de Operaciones con IA (RAG)
- **Repositorios:** [Repositorio principal](https://github.com/guillermina-gatti/manual-operaciones) · [Fork personal](https://github.com/camilamfrr/pispIAr)
- **Descripción:** Plataforma interactiva de manuales operativos con asistente de IA (RAG) que responde sobre documentación interna citando fuentes y filtrando permisos a nivel de base de datos. Proyecto integrador final de IntegrarTEC 2026 desarrollado en equipo bajo metodología *Spec-Driven Development*.
- **Mi aporte:** Co-responsable de **Autenticación, Usuarios y CI** — implementación de tokens JWT de corta duración con refresh tokens rotativos, control de acceso basado en roles (`ADMIN`, `SUPERVISOR`, `EMPLOYEE`) segmentado por área, rate limiting en login y pipeline de integración continua en GitHub Actions.
- **Stack:** `Next.js 16` · `React 19` · `NestJS 12` · `TypeScript` · `PostgreSQL 16 (pgvector)` · `Prisma 7` · `Redis` · `BullMQ` · `Google Gemini` · `Tailwind CSS 4` · `Docker` · `GitHub Actions`

### GymTrack API — API REST de Rutinas y Progreso de Entrenamiento *(Proyecto individual)*
- **Enlaces:** [Repositorio](https://github.com/camilamfrr/GymTrack) · [API desplegada](https://gymtrack-api-o597.onrender.com/api) · [Swagger Docs](https://gymtrack-api-o597.onrender.com/api/docs)
- **Descripción:** API REST *production-ready* para gestionar ejercicios, rutinas, entrenamientos registrados y métricas de progreso con estricto aislamiento de datos por usuario.
- **Destacados técnicos:** Autenticación completa con JWT + Passport (`register`, `login`, `refresh`, `logout`, `bcrypt`), guard global y control de ownership en servicios, validación con `class-validator`, hardening con Helmet, CORS y `@nestjs/throttler`, documentación interactiva OpenAPI/Swagger, tests unitarios y E2E con Vitest y build multi-stage en Docker.
- **Stack:** `NestJS 12` · `TypeScript` · `PostgreSQL 16` · `Prisma` · `JWT / Passport` · `Swagger` · `Vitest` · `Docker`

### SmartFlash — Aplicación Web de Flashcards de Estudio *(Proyecto colaborativo)*
- **Enlaces:** [Repositorio](https://github.com/FranciscoDevelopment/Flashcards-G7) · [Demo en vivo](https://flashcards-g7.vercel.app/)
- **Descripción:** Aplicación de estudio con gestión de tarjetas, filtrado por temas, modo repaso, modo quiz, métricas de racha y soporte light/dark mode, migrada de React + Vite a Next.js App Router.
- **Mi aporte:** **Accesibilidad y Semántica HTML** (`fix/accessibility-semantics`) — corrección de la jerarquía de encabezados (`<h1>` único y consistente por vista) y mejora de la estructura semántica para lectores de pantalla.
- **Stack:** `Next.js 16 (App Router)` · `React 19` · `TypeScript` · `Tailwind CSS` · `Zustand`

### CHUNKERO — The Fae Delivery Quest *(Proyecto individual — Hackathon 2026)*
- **Enlaces:** [Repositorio](https://github.com/camilamfrr/hackaton-integrar-2026) · [Demo jugable](https://hackaton-integrar-2026.vercel.app/)
- **Descripción:** Videojuego 2D pixel art *top-down* creado para la Hackathon 2026 (*La Feria de Soluciones Improbables*), 100% ejecutable offline en el navegador.
- **Destacados técnicos:** Arquitectura modular en ES Modules con Phaser 3, sprites procedurales, estado persistente entre escenas, accesibilidad con `prefers-reduced-motion` y generador de comprobantes en PDF 1.4 puro sin dependencias externas.
- **Stack:** `JavaScript (ES Modules)` · `Phaser 3` · `HTML5` · `CSS3`

---

## Stack Tecnológico

| Categoría | Tecnologías |
| :--- | :--- |
| **Lenguajes** | ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black) ![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white) ![SQL](https://img.shields.io/badge/SQL-4479A1?style=flat-square&logo=postgresql&logoColor=white) |
| **Frontend** | ![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white) ![React](https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white) ![Zustand](https://img.shields.io/badge/Zustand-433E38?style=flat-square&logo=react&logoColor=white) ![Phaser 3](https://img.shields.io/badge/Phaser_3-4F46E5?style=flat-square&logo=phaser&logoColor=white) |
| **Backend & APIs** | ![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=flat-square&logo=nestjs&logoColor=white) ![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white) ![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=flat-square&logo=prisma&logoColor=white) ![Swagger](https://img.shields.io/badge/Swagger%20%2F%20OpenAPI-85EA2D?style=flat-square&logo=swagger&logoColor=black) ![JWT](https://img.shields.io/badge/JWT-000000?style=flat-square&logo=jsonwebtokens&logoColor=white) |
| **Datos, IA & Colas** | ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white) ![pgvector](https://img.shields.io/badge/pgvector-336791?style=flat-square&logo=postgresql&logoColor=white) ![Redis](https://img.shields.io/badge/Redis-DC382D?style=flat-square&logo=redis&logoColor=white) ![BullMQ](https://img.shields.io/badge/BullMQ-D92B2B?style=flat-square&logo=redis&logoColor=white) ![Google Gemini](https://img.shields.io/badge/Google_Gemini-8E75B2?style=flat-square&logo=googlegemini&logoColor=white) |
| **Testing, DevOps & Deploy** | ![Vitest](https://img.shields.io/badge/Vitest-6E9F18?style=flat-square&logo=vitest&logoColor=white) ![Jest](https://img.shields.io/badge/Jest-C21325?style=flat-square&logo=jest&logoColor=white) ![Playwright](https://img.shields.io/badge/Playwright-2EAD33?style=flat-square&logo=playwright&logoColor=white) ![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white) ![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=flat-square&logo=githubactions&logoColor=white) ![Git](https://img.shields.io/badge/Git-F05032?style=flat-square&logo=git&logoColor=white) ![pnpm](https://img.shields.io/badge/pnpm-F69220?style=flat-square&logo=pnpm&logoColor=white) ![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white) ![Render](https://img.shields.io/badge/Render-46E3B7?style=flat-square&logo=render&logoColor=black) |

---

## Enfoque de Trabajo

- **Seguridad y arquitectura backend:** Diseño de APIs con autenticación JWT + refresh tokens rotativos, control de acceso por roles (RBAC), rate limiting y documentación contractual con Swagger/OpenAPI.
- **Calidad y entregas confiables:** Cobertura con tests unitarios y E2E (Vitest, Jest, Playwright), pipelines de integración continua en GitHub Actions y contenedores reproducibles con Docker.
- **Producto y accesibilidad:** Atención al detalle en experiencia de usuario, HTML semántico, soporte para lectores de pantalla y preferencias del sistema como `prefers-reduced-motion`.
- **IA aplicada a problemas reales:** Implementación de arquitecturas RAG con embeddings y `pgvector` junto con flujos de desarrollo asistidos por IA.

---

## Estadísticas de GitHub

<p align="left">
  <img src="https://github-readme-stats.vercel.app/api?username=camilamfrr&show_icons=true&theme=transparent&hide_border=true" alt="Estadísticas de GitHub de camilamfrr" height="165" />
  <img src="https://github-readme-stats.vercel.app/api/top-langs/?username=camilamfrr&layout=compact&langs_count=6&theme=transparent&hide_border=true" alt="Lenguajes más usados por camilamfrr" height="165" />
</p>

---

## Contacto

Estoy abierta a oportunidades como **Full-Stack Developer** o **Backend Developer**. Si te interesa conversar sobre proyectos o sumarme a tu equipo, podés escribirme por [LinkedIn](https://www.linkedin.com/in/TU-USUARIO-LINKEDIN) o por [correo electrónico](mailto:tu-email@ejemplo.com).
