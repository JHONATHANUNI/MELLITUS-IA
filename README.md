# mellitus-ia

Diabetes Educa es una plataforma web educativa sobre Diabetes Mellitus Tipo 2. El repositorio contiene actualmente un frontend educativo en desarrollo y un backend mínimo. La integración de IA/RAG es un objetivo futuro, no una funcionalidad disponible.

La plataforma no sustituye el diagnostico, tratamiento ni la atencion de profesionales de la salud.

## Objetivo

Construir una experiencia educativa publica, profesional y mantenible para comprender la Diabetes Mellitus Tipo 2. La integracion de IA se evaluara en una fase posterior y no forma parte de las funcionalidades actuales.

## Estado actual

- FASE 1 - COMPLETADA: design system y arquitectura base del frontend.
- FASE 2 - COMPLETADA: Home.
- FASE 3 - COMPLETADA: Diabetes Mellitus Tipo 2.
- FASE 4 - COMPLETADA: Tratamientos.
- FASE 5 - COMPLETADA: Alimentación.
- FASES 6-8 - CONTENIDO GENERAL IMPLEMENTADO: Actividad física, prevención y FAQ; pendiente curaduría clínica/editorial.

## Caracteristicas actuales

- Navegacion publica con React Router.
- Home con navegación a contenidos, tarjetas educativas y una vista previa estática del chat.
- Contenido educativo local sobre Diabetes Mellitus Tipo 2, tratamientos y alimentación.
- Páginas de actividad física, prevención y FAQ con información general pendiente de curaduría clínica/editorial.
- Componentes reutilizables para tarjetas, secciones, avisos, procesos, mitos y referencias.
- Diseño responsive, navegación móvil y avisos explícitos para prototipos.
- Datos educativos separados en `frontend/src/data/`.
- Chat prototipo con respuestas locales por reglas; no utiliza IA, RAG ni fuentes conectadas.
- Registro visual sin envío de datos ni creación de cuentas.

## Tecnologias

### Frontend

- React 19.
- TypeScript 6.
- Vite 8.
- React Router DOM 7.
- Axios 1, configurado como cliente base sin integracion de negocio.
- ESLint 10.

### Backend

- Node.js con TypeScript.
- Express 5.
- CORS y dotenv están conectados al servidor. No hay autenticación ni persistencia implementadas.
- El backend compila y expone `GET /health`; autenticación, persistencia y funcionalidades de negocio no están implementadas.

## Estructura actual

```text
mellitus-ia/
├── frontend/
│   ├── src/components/   Componentes reutilizables y avisos de estado
│   ├── src/data/         Contenido educativo local
│   ├── src/layouts/      Layout compartido
│   ├── src/pages/        Vistas y rutas, incluido 404
│   ├── src/services/     Cliente Axios configurable, aún sin llamadas de negocio
│   ├── src/styles/       Estilos de componentes
│   └── vercel.json       Rewrite SPA para Vercel
└── backend/
    └── src/
        ├── app.ts        Configuración de Express y CORS
        ├── controllers/ Controlador de health
        ├── routes/      Declara `GET /health`
        └── index.ts     Arranque del servidor
```

## Arquitectura objetivo (propuesta)

La estructura futura y el contrato propuesto están en [docs/architecture.md](docs/architecture.md). Son una dirección de diseño, no funcionalidades implementadas.

## Componentes

- `Header`, `Footer`, `MainLayout`: estructura y navegacion global.
- `Button`, `Card`: controles y contenedores reutilizables.
- `ContentSection`, `SectionHeader`: organizacion semantica de contenido.
- `EducationalNotice`, `SourceReference`: avisos educativos y referencias.
- `FAQAccordion`: preguntas desplegables.
- `CategoryCard`, `LearningCard`, `ChatPreview`: bloques de Home.
- `ProcessSteps`, `MythReality`: procesos y comparación de mitos con realidades.
- `StatusNotice`: identifica páginas en desarrollo y funciones de prototipo.

## Paginas y rutas

| Ruta | Pagina | Estado |
|---|---|---|
| `/` | Home | Completada |
| `/diabetes` | Diabetes Mellitus Tipo 2 | Completada |
| `/tratamientos` | Tratamientos | Completada |
| `/alimentacion` | Alimentacion | Completada |
| `/actividad` | Actividad física | Contenido general; pendiente de curaduría clínica/editorial |
| `/prevencion` | Prevención y cuidados | Contenido general; pendiente de curaduría clínica/editorial |
| `/faq` | Preguntas frecuentes | Respuestas informativas generales |
| `/chat` | Asistente educativo | Prototipo local; sin IA/RAG |
| `/register` | Registro visual | Prototipo; no envía datos ni crea cuentas |
| Otras rutas | No encontrada | Página 404 |

## Bitácora de desarrollo por fases

### Fase 1 — Base visual

- **Ruta/página:** Base compartida del frontend.
- **Objetivo de la fase:** Establecer una interfaz visual, accesible y reutilizable para la plataforma educativa.
- **Secciones/funcionalidades implementadas:** Design System, variables CSS, header, footer, layout principal, responsive base y foco visible.
- **Componentes reutilizados:** No aplica; corresponde a la base inicial.
- **Componentes nuevos:** `Header`, `Footer`, `MainLayout`, `Button`, `Card`, `ContentSection`, `SectionHeader`, `EducationalNotice`, `SourceReference`, `FAQAccordion`.
- **Datos:** No aplica.
- **Validación:** lint OK, build OK, responsive verificado SÍ.
- **Estado en Git:** Consolidada en `c6dffd1`, subida a `origin/main`.
- **Pendientes de la fase:** El chatbot, las fuentes verificadas y la lógica de negocio permanecen pendientes para fases posteriores.

### Fase 2 — Home

- **Ruta/página:** `/` — Home.
- **Objetivo de la fase:** Crear la entrada principal de la plataforma y facilitar la navegación hacia los contenidos educativos.
- **Secciones/funcionalidades implementadas:** Hero, introducción, categorías educativas, aprendizaje, preview del chatbot, fuentes y CTA final.
- **Componentes reutilizados:** `ContentSection`, `Button`, `MainLayout` y componentes visuales base.
- **Componentes nuevos:** `CategoryCard`, `LearningCard`, `ChatPreview`.
- **Datos:** Contenido presentado directamente en `frontend/src/pages/Home.tsx`.
- **Validación:** lint OK, build OK, responsive verificado SÍ.
- **Estado en Git:** Consolidada en `c6dffd1`, subida a `origin/main`.
- **Pendientes de la fase:** Las fuentes verificadas y la integración funcional del chatbot siguen pendientes.

### Fase 3 — Diabetes Mellitus Tipo 2

- **Ruta/página:** `/diabetes` — Diabetes Mellitus Tipo 2.
- **Objetivo de la fase:** Presentar información educativa estructurada sobre la Diabetes Tipo 2 con una experiencia clara y accesible.
- **Secciones/funcionalidades implementadas:** Hero, aviso educativo, definición, proceso relacionado con la glucosa, factores asociados, señales, identificación, seguimiento, cuidado integral, mitos, preguntas, fuentes y CTA al chat.
- **Componentes reutilizados:** `Card`, `EducationalNotice`, `SectionHeader`, `SourceReference` y `Link`.
- **Componentes nuevos:** `ProcessSteps`, `MythReality`.
- **Datos:** `frontend/src/data/diabetes.ts`.
- **Validación:** lint OK, build OK, responsive verificado SÍ.
- **Estado en Git:** Consolidada en `c6dffd1`, subida a `origin/main`.
- **Pendientes de la fase:** Incorporar fuentes verificadas y mantener pendiente la integración real del chatbot.

### Fase 4 — Tratamientos

- **Ruta/página:** `/tratamientos` — Tratamientos.
- **Objetivo de la fase:** Explicar el tratamiento como un cuidado integral adaptado a cada persona, sin prescripción médica.
- **Secciones/funcionalidades implementadas:** Hero, aviso educativo, enfoque integral, hábitos, tratamiento farmacológico conceptual, seguimiento, adherencia, orientación profesional, mitos, preguntas, fuentes y CTA al chat.
- **Componentes reutilizados:** `Card`, `SectionHeader`, `EducationalNotice`, `ProcessSteps`, `MythReality`, `SourceReference`, `Button` y `Link`.
- **Componentes nuevos:** No se crearon componentes nuevos.
- **Datos:** `frontend/src/data/tratamientos.ts`.
- **Validación:** lint OK, build OK, responsive verificado SÍ.
- **Estado en Git:** Consolidada en `c6dffd1`, subida a `origin/main`.
- **Pendientes de la fase:** Incorporar fuentes verificadas y mantener pendiente cualquier integración de IA o backend.

### Fase 5 — Alimentación

- **Ruta/página:** `/alimentacion` — Alimentación y Diabetes Mellitus Tipo 2.
- **Objetivo de la fase:** Ampliar la plataforma educativa con información general, visual y no prescriptiva sobre alimentación y cuidado integral.
- **Secciones/funcionalidades implementadas:** Hero, aviso educativo, importancia de la alimentación, principios, grupos de alimentos, hábitos, lectura de etiquetas, planificación, bebidas, consejos diarios, mitos, FAQ, fuentes y CTA al chat.
- **Componentes reutilizados:** `Card`, `SectionHeader`, `EducationalNotice`, `MythReality`, `FAQAccordion`, `SourceReference` y `Link`.
- **Componentes nuevos:** No se crearon componentes nuevos.
- **Datos:** `frontend/src/data/alimentacion.ts`.
- **Validación:** lint OK, build OK, responsive verificado SÍ en 320, 390, 768 y 1440 px; sin overflow horizontal.
- **Estado en Git:** Commit `d19e5f1`, incluido en la rama `main` actual.
- **Pendientes de la fase:** Incorporar fuentes verificadas; el chatbot continúa siendo una interfaz de prototipo sin IA.

### Fases 6-8 — Contenido educativo general

- **Rutas:** `/actividad`, `/prevencion` y `/faq`.
- **Implementación:** datos locales, secciones informativas y reutilización de tarjetas, pasos, mitos/realidades y acordeones.
- **Límite:** contenido general pendiente de revisión editorial y curaduría de fuentes clínicas; no es orientación individual.

## Design System

Los tokens actuales se encuentran en `frontend/src/index.css`:

- Colores: primario verde profundo, acento terracota, fondo verde grisáceo claro y texto oscuro de alto contraste; tokens en `frontend/src/index.css`.
- Tipografia declarada: `Inter`, con fallbacks del sistema.
- Espaciado: escala de `4px` a `96px`.
- Border radius: `6px`, `12px`, `16px` y `9999px`.
- Sombras: `shadow-sm`, `shadow-md` y `shadow-lg`.
- Responsive: breakpoints principales en `600px`, `680px`, `800px`, `980px` y `1024px`.
- Accesibilidad: foco visible en enlaces, botones, inputs y textareas; se respeta `prefers-reduced-motion`.

## Seguridad

No subir `.env`, `.env.*`, API keys, tokens, contrasenas, certificados ni credenciales. Los secretos deben permanecer fuera del repositorio. Las variables del backend se mantienen en archivos locales ignorados por Git.

## Instalacion y desarrollo

Instalar dependencias por paquete:

```bash
cd backend
npm install

cd ../frontend
npm install
```

Iniciar el backend:

```bash
cd backend
npm run dev
```

Iniciar el frontend en otra terminal:

```bash
cd frontend
npm run dev
```

## Build y validacion

Validación desde cada paquete:

```bash
npm run lint
npm run build
```

En `backend/`, los scripts `build`, `start` y `test` están disponibles. `npm test` compila y prueba `GET /health` con un servidor HTTP temporal.

## Estado de IA

La interfaz del chat existe como prototipo y utiliza respuestas locales simples. No están implementados un modelo de IA, APIs externas, RAG, corpus curado, citas recuperadas ni historial.

## Estado del backend

El backend Express expone `GET /health`. La conexión funcional a PostgreSQL, autenticación, modelos, persistencia y endpoints de negocio permanecen pendientes.

## Variables de entorno

- Backend: `PORT`, `HOST`, `CORS_ORIGIN`.
- Frontend: `VITE_API_BASE_URL`, `API_PROXY_TARGET` (proxy de desarrollo de Vite).

No se necesitan credenciales para las funciones actuales. En producción, `CORS_ORIGIN` debe contener el origen exacto del frontend. Las claves de servicios futuros no deben enviarse al frontend ni guardarse en Git.

## Despliegue

- Frontend: ejecutar `npm run build` en `frontend/` y publicar `frontend/dist/` como sitio estático. `frontend/vercel.json` resuelve las rutas SPA en Vercel.
- Backend: ejecutar `npm run build` y luego `npm start` en `backend/`; asignar `PORT` desde el proveedor y configurar `CORS_ORIGIN` con el dominio frontend.
- El frontend todavía no llama endpoints de negocio. `VITE_API_BASE_URL` configura el cliente base existente.

## Alcance pendiente

- Revisión editorial y curaduría de fuentes para actividad física, prevención y FAQ.
- FASE 9 - Chatbot.
- FASE 10 - Backend.
- FASE 11 - Integracion IA.
- FASE 12 - Fuentes/RAG.
- FASE 13 - Pruebas y refinamiento.

## Contribucion y flujo de trabajo

El proyecto se desarrolla fase por fase. Cada fase se revisa, compila y valida antes de iniciar la siguiente. Se priorizan cambios simples, claros y mantenibles, evitando agregar arquitectura o dependencias sin una necesidad concreta.
