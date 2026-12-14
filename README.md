# Camila Ferro

**Full-Stack Developer · TypeScript · Next.js · NestJS · PostgreSQL**

[LinkedIn](https://www.linkedin.com/in/camila-m-ferro/) · [camilaferro2013@gmail.com](mailto:camilaferro2013@gmail.com) · [GitHub](https://github.com/camilamfrr)

<p>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://readme-typing-svg.demolab.com?font=IBM+Plex+Mono&amp;weight=400&amp;size=15&amp;duration=3500&amp;pause=1400&amp;color=8FAEA0&amp;background=00000000&amp;vCenter=true&amp;width=680&amp;height=32&amp;lines=APIs+REST+seguras+con+NestJS%2C+TypeScript+y+PostgreSQL.;Aplicaciones+web+modernas+con+Next.js+y+foco+en+accesibilidad.;Soluciones+aplicadas+con+IA+(RAG)%2C+testing+automatizado+y+Docker." />
    <source media="(prefers-color-scheme: light)" srcset="https://readme-typing-svg.demolab.com?font=IBM+Plex+Mono&amp;weight=400&amp;size=15&amp;duration=3500&amp;pause=1400&amp;color=4A6658&amp;background=00000000&amp;vCenter=true&amp;width=680&amp;height=32&amp;lines=APIs+REST+seguras+con+NestJS%2C+TypeScript+y+PostgreSQL.;Aplicaciones+web+modernas+con+Next.js+y+foco+en+accesibilidad.;Soluciones+aplicadas+con+IA+(RAG)%2C+testing+automatizado+y+Docker." />
    <img src="https://readme-typing-svg.demolab.com?font=IBM+Plex+Mono&amp;weight=400&amp;size=15&amp;duration=3500&amp;pause=1400&amp;color=4A6658&amp;background=00000000&amp;vCenter=true&amp;width=680&amp;height=32&amp;lines=APIs+REST+seguras+con+NestJS%2C+TypeScript+y+PostgreSQL.;Aplicaciones+web+modernas+con+Next.js+y+foco+en+accesibilidad.;Soluciones+aplicadas+con+IA+(RAG)%2C+testing+automatizado+y+Docker." alt="APIs REST seguras con NestJS, TypeScript y PostgreSQL; Aplicaciones web modernas con Next.js y foco en accesibilidad; Soluciones aplicadas con IA (RAG), testing automatizado y Docker." />
  </picture>
</p>

Desarrolladora Full-Stack radicada en Buenos Aires, Argentina, egresada de **IntegrarTEC 2026**. Me especializo en el desarrollo de APIs REST robustas, aplicaciones web modernas con TypeScript y soluciones potenciadas con IA (`RAG`), con foco en seguridad (`JWT`/`RBAC`), arquitectura limpia, accesibilidad web, testing automatizado y entornos Dockerizados.

---

## Tecnologías

<p>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://skillicons.dev/icons?i=ts,js,html,css,nextjs,react,tailwind,nestjs,nodejs,prisma,postgres,redis,vitest,jest,docker,githubactions,git,pnpm,vercel&amp;perline=10&amp;theme=dark" />
    <source media="(prefers-color-scheme: light)" srcset="https://skillicons.dev/icons?i=ts,js,html,css,nextjs,react,tailwind,nestjs,nodejs,prisma,postgres,redis,vitest,jest,docker,githubactions,git,pnpm,vercel&amp;perline=10&amp;theme=light" />
    <img src="https://skillicons.dev/icons?i=ts,js,html,css,nextjs,react,tailwind,nestjs,nodejs,prisma,postgres,redis,vitest,jest,docker,githubactions,git,pnpm,vercel&amp;perline=10&amp;theme=light" alt="Stack principal: TypeScript, JavaScript, HTML5, CSS3, Next.js, React, Tailwind CSS, NestJS, Node.js, Prisma, PostgreSQL, Redis, Vitest, Jest, Docker, GitHub Actions, Git, pnpm y Vercel" />
  </picture>
</p>

<p>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/tech-extra-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="assets/tech-extra-light.svg" />
    <img src="assets/tech-extra-light.svg" alt="Tecnologías complementarias: SQL, Zustand, Phaser 3, Swagger / OpenAPI, JWT, pgvector, BullMQ, Google Gemini, Playwright y Render" width="554" height="48" />
  </picture>
</p>

---

## Proyectos destacados

### PispIAr — Plataforma de Manuales de Operaciones con IA (RAG)

[Repositorio principal](https://github.com/guillermina-gatti/manual-operaciones) · [Fork personal](https://github.com/camilamfrr/pispIAr)

Plataforma interactiva de manuales operativos con asistente de IA (`RAG`) que responde sobre documentación interna citando fuentes y filtrando permisos a nivel de base de datos. Proyecto integrador final de **IntegrarTEC 2026** desarrollado en equipo bajo metodología *Spec-Driven Development*.

- **Mi aporte:** Co-responsable de **Autenticación, Usuarios y CI** — tokens JWT de corta duración con refresh tokens rotativos, control de acceso basado en roles (`ADMIN`, `SUPERVISOR`, `EMPLOYEE`) segmentado por área, rate limiting en login y pipeline de integración continua en GitHub Actions.
- **Stack:** `Next.js 16` · `React 19` · `NestJS 12` · `TypeScript` · `PostgreSQL 16 (pgvector)` · `Prisma 7` · `Redis` · `BullMQ` · `Google Gemini` · `Tailwind CSS 4` · `Docker` · `GitHub Actions`

### GymTrack API — API REST de Rutinas y Progreso de Entrenamiento *(Proyecto individual)*

[Repositorio](https://github.com/camilamfrr/GymTrack) · [API desplegada](https://gymtrack-api-o597.onrender.com/api) · [Swagger Docs](https://gymtrack-api-o597.onrender.com/api/docs)

API REST *production-ready* para gestionar ejercicios, rutinas, entrenamientos registrados y métricas de progreso con estricto aislamiento de datos por usuario.

- **Destacados técnicos:** Autenticación completa con JWT + Passport (`register`, `login`, `refresh`, `logout`, `bcrypt`), guard global y control de ownership en servicios, validación con `class-validator`, hardening con Helmet, CORS y `@nestjs/throttler`, documentación interactiva OpenAPI/Swagger, tests unitarios y E2E con Vitest y build multi-stage en Docker.
- **Stack:** `NestJS 12` · `TypeScript` · `PostgreSQL 16` · `Prisma` · `JWT / Passport` · `Swagger` · `Vitest` · `Docker`

### SmartFlash — Aplicación Web de Flashcards de Estudio *(Proyecto colaborativo)*

[Repositorio](https://github.com/FranciscoDevelopment/Flashcards-G7) · [Demo en vivo](https://flashcards-g7.vercel.app/)

Aplicación de estudio con gestión de tarjetas, filtrado por temas, modo repaso, modo quiz, métricas de racha y soporte light/dark mode, migrada de React + Vite a Next.js App Router.

- **Mi aporte:** **Accesibilidad y Semántica HTML** (`fix/accessibility-semantics`) — corrección de la jerarquía de encabezados (`<h1>` único y consistente por vista) y mejora de la estructura semántica para lectores de pantalla.
- **Stack:** `Next.js 16 (App Router)` · `React 19` · `TypeScript` · `Tailwind CSS` · `Zustand`

### CHUNKERO — The Fae Delivery Quest *(Proyecto individual — Hackathon 2026)*

[Repositorio](https://github.com/camilamfrr/hackaton-integrar-2026) · [Demo jugable](https://hackaton-integrar-2026.vercel.app/)

Videojuego 2D pixel art *top-down* creado para la Hackathon 2026 (*La Feria de Soluciones Improbables*), 100% ejecutable offline en el navegador.

- **Destacados técnicos:** Arquitectura modular en ES Modules con Phaser 3, sprites procedurales, estado persistente entre escenas, accesibilidad con `prefers-reduced-motion` y generador de comprobantes en PDF 1.4 puro sin dependencias externas.
- **Stack:** `JavaScript (ES Modules)` · `Phaser 3` · `HTML5` · `CSS3`

---

## Enfoque de trabajo

- **Seguridad y arquitectura backend:** Diseño de APIs con autenticación JWT + refresh tokens rotativos, control de acceso por roles (RBAC), rate limiting y documentación contractual con Swagger/OpenAPI.
- **Calidad y entregas confiables:** Cobertura con tests unitarios y E2E (Vitest, Jest, Playwright), pipelines de integración continua en GitHub Actions y contenedores reproducibles con Docker.
- **Producto y accesibilidad:** Atención al detalle en experiencia de usuario, HTML semántico, soporte para lectores de pantalla y preferencias del sistema como `prefers-reduced-motion`.
- **IA aplicada a problemas reales:** Implementación de arquitecturas RAG con embeddings y `pgvector` junto con flujos de desarrollo asistidos por IA.

---

## Estadísticas y lenguajes

<p>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/camilamfrr/camilamfrr/output/github-stats-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/camilamfrr/camilamfrr/output/github-stats-light.svg" />
    <img src="https://raw.githubusercontent.com/camilamfrr/camilamfrr/output/github-stats-light.svg" alt="Estadísticas de GitHub de camilamfrr en repositorios públicos" width="420" />
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/camilamfrr/camilamfrr/output/top-languages-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/camilamfrr/camilamfrr/output/top-languages-light.svg" />
    <img src="https://raw.githubusercontent.com/camilamfrr/camilamfrr/output/top-languages-light.svg" alt="Lenguajes más usados por camilamfrr en repositorios públicos" width="420" />
  </picture>
</p>

---

## Actividad de contribuciones

<p>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/camilamfrr/camilamfrr/output/github-snake-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/camilamfrr/camilamfrr/output/github-snake-light.svg" />
    <img src="https://raw.githubusercontent.com/camilamfrr/camilamfrr/output/github-snake-light.svg" alt="Animación Snake del gráfico de contribuciones de camilamfrr" />
  </picture>
</p>

---

## Contacto

Abierta a oportunidades como **Full-Stack Developer** o **Backend Developer** — [LinkedIn](https://www.linkedin.com/in/camila-m-ferro/) · [camilaferro2013@gmail.com](mailto:camilaferro2013@gmail.com)
