# mellitus-ia

Diabetes Educa IA es una plataforma web educativa sobre Diabetes Mellitus Tipo 2. Su objetivo es organizar informacion clara y accesible sobre la enfermedad, su cuidado y conceptos generales de manejo, con la intencion de incorporar posteriormente un chatbot basado en IA como apoyo educativo y orientativo.

La plataforma no sustituye el diagnostico, tratamiento ni la atencion de profesionales de la salud.

## Objetivo

Construir una experiencia educativa publica, profesional y mantenible para comprender la Diabetes Mellitus Tipo 2. La integracion de IA se evaluara en una fase posterior y no forma parte de las funcionalidades actuales.

## Estado actual

- FASE 1 - COMPLETADA: design system y arquitectura base del frontend.
- FASE 2 - COMPLETADA: Home.
- FASE 3 - COMPLETADA: Diabetes Mellitus Tipo 2.
- FASE 4 - COMPLETADA: Tratamientos.
- FASE 5 - COMPLETADA: Alimentacion.

## Caracteristicas actuales

- Navegacion publica con React Router.
- Home con hero, introduccion, categorias, contenidos educativos, preview del chatbot, fuentes y CTA.
- Pagina educativa completa sobre Diabetes Mellitus Tipo 2.
- Pagina educativa sobre tratamiento integral y acompanamiento profesional.
- Componentes reutilizables para tarjetas, secciones, avisos, procesos, mitos y referencias.
- Responsive base y accesibilidad basica.
- Datos educativos separados en `frontend/src/data/`.
- Interfaz visual de chat con respuestas locales de prototipo; no utiliza IA real.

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
- CORS, dotenv, bcrypt, jsonwebtoken y pg estan declarados como dependencias del backend.
- Actualmente el backend expone un endpoint `/health`; autenticacion, persistencia y funcionalidades de negocio aun no estan implementadas.

## Arquitectura

```text
mellitus-ia/
├── frontend/
│   ├── src/components/   Componentes reutilizables de interfaz
│   ├── src/data/         Contenido educativo separado de la UI
│   ├── src/layouts/      MainLayout
│   ├── src/pages/        Paginas y rutas del frontend
│   ├── src/services/     Cliente base para API
│   └── src/styles/       Estilos de componentes
└── backend/
    └── src/
        ├── config/       Configuracion de base de datos, aun placeholder
        ├── controllers/  Controladores actuales
        ├── middlewares/  Middleware de autenticacion, aun placeholder
        ├── models/       Reservado para modelos
        ├── routes/       Rutas, actualmente `/health`
        └── services/     Reservado para servicios
```

## Componentes

- `Header`, `Footer`, `MainLayout`: estructura y navegacion global.
- `Button`, `Card`: controles y contenedores reutilizables.
- `ContentSection`, `SectionHeader`: organizacion semantica de contenido.
- `EducationalNotice`, `SourceReference`: avisos educativos y referencias.
- `FAQAccordion`: preguntas desplegables.
- `CategoryCard`, `LearningCard`, `ChatPreview`: bloques de Home.
- `ProcessSteps`, `MythReality`: procesos y comparacion de mitos con realidades.
- `ChatInterface`, `Placeholder`: soporte visual del prototipo.

## Paginas y rutas

| Ruta | Pagina | Estado |
|---|---|---|
| `/` | Home | Completada |
| `/diabetes` | Diabetes Mellitus Tipo 2 | Completada |
| `/tratamientos` | Tratamientos | Completada |
| `/alimentacion` | Alimentacion | Completada |
| `/actividad` | Actividad fisica | Pendiente |
| `/prevencion` | Prevencion y cuidados | Pendiente |
| `/faq` | Preguntas frecuentes | Pendiente |
| `/chat` | Chatbot | Pendiente de integracion IA |
| `/register` | Registro visual | No funcional |

## Bitácora de desarrollo por fases

### Fase 1 — Base visual

- **Ruta/página:** Base compartida del frontend.
- **Objetivo de la fase:** Establecer una interfaz visual, accesible y reutilizable para la plataforma educativa.
- **Secciones/funcionalidades implementadas:** Design System, variables CSS, header, footer, layout principal, responsive base y foco visible.
- **Componentes reutilizados:** No aplica; corresponde a la base inicial.
- **Componentes nuevos:** `Header`, `Footer`, `MainLayout`, `Button`, `Card`, `ContentSection`, `SectionHeader`, `EducationalNotice`, `SourceReference`, `FAQAccordion`, `ChatInterface`.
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
- **Estado en Git:** Commit `d19e5f1`, pendiente de subir a `origin/main`.
- **Pendientes de la fase:** Incorporar fuentes verificadas; el chatbot continúa siendo una interfaz de prototipo sin IA.

## Design System

Los tokens actuales se encuentran en `frontend/src/index.css`:

- Colores: primario `#1976D2`, primario oscuro `#125EA8`, secundario `#26A69A`, fondo `#F7FAFC`, superficie `#FFFFFF`, texto `#172033`, texto secundario `#64748B`.
- Tipografia declarada: `Inter`, con fallbacks del sistema.
- Espaciado: escala de `4px` a `96px`.
- Border radius: `6px`, `12px`, `16px` y `9999px`.
- Sombras: `shadow-sm`, `shadow-md` y `shadow-lg`.
- Responsive: breakpoints principales en `600px`, `768px`, `800px` y `1024px`.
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

Desde `frontend/`:

```bash
npm run lint
npm run build
```

El build del frontend se encuentra validado correctamente. El backend dispone de un script `test` provisional que aun no ejecuta pruebas automatizadas.

## Estado de IA

La interfaz del chatbot existe como prototipo visual y utiliza respuestas locales simples. La integracion funcional con un modelo de IA, APIs externas, RAG e historial no esta implementada.

## Estado del backend

El backend Express esta estructurado y cuenta con `/health`. La conexion funcional a PostgreSQL, autenticacion, modelos, persistencia y endpoints de negocio permanecen pendientes.

## Alcance pendiente

- FASE 6 - Actividad fisica.
- FASE 7 - Prevencion y cuidados.
- FASE 8 - FAQ.
- FASE 9 - Chatbot.
- FASE 10 - Backend.
- FASE 11 - Integracion IA.
- FASE 12 - Fuentes/RAG.
- FASE 13 - Pruebas y refinamiento.

## Contribucion y flujo de trabajo

El proyecto se desarrolla fase por fase. Cada fase se revisa, compila y valida antes de iniciar la siguiente. Se priorizan cambios simples, claros y mantenibles, evitando agregar arquitectura o dependencias sin una necesidad concreta.
