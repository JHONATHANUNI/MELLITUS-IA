# Diabetes Educa IA / MELLITUS-IA

> **Anteproyecto universitario y prototipo educativo en desarrollo.** No existe un despliegue clínico en producción ni validación clínica ni recolección de datos reales de pacientes.

## Problema

Las personas con Diabetes Mellitus Tipo 2 necesitan comprender y aplicar el cuidado diario relacionado con glucosa, alimentación, actividad física, prevención y seguimiento. En ese contexto existen barreras como la baja alfabetización sanitaria y la exposición a fuentes abiertas o asistentes de propósito general que pueden entregar respuestas genéricas, imprecisas o poco contextualizadas.

## Solución

**Diabetes Educa IA** propone una plataforma web accesible desde el navegador que organice información educativa validable y la acompañe con un agente conversacional basado en IA. La evolución prevista del agente contempla una arquitectura **RAG** (_Retrieval-Augmented Generation_) sobre una base de conocimiento curada a partir de guías clínicas y literatura científica, con el objetivo de complementar —nunca reemplazar— la atención profesional.

### Aviso obligatorio

La plataforma y cualquier asistente asociado son recursos de orientación **educativa e informativa** para apoyar el autocuidado y la autogestión. Nunca sustituyen el diagnóstico, tratamiento, prescripción ni criterio de un profesional médico. Ante síntomas, cambios en la salud o dudas sobre un tratamiento, debe consultarse al equipo de salud correspondiente.

## Estado actual del repositorio

Este apartado separa lo confirmado en el código de lo proyectado en el anteproyecto.

| Componente | Implementado actualmente | Pendiente o diseñado para fases futuras |
|---|---|---|
| **Frontend** | React 19, TypeScript, Vite 8, React Router 7 y una biblioteca local de componentes. Hay páginas públicas para inicio, diabetes tipo 2, tratamientos y alimentación; estilos responsivos y datos educativos separados de la interfaz. | Completar actividad física, prevención y FAQ; integrar validaciones y estados reales de interacción. |
| **Chat** | Interfaz interactiva en `/chat` que clasifica palabras clave y devuelve respuestas locales predefinidas. También existe una vista previa visual en la página de inicio. | Modelo de lenguaje, recuperación de conocimiento, RAG, historial, trazabilidad de fuentes y manejo avanzado de conversaciones. |
| **Backend** | Node.js, Express 5 y TypeScript. `GET /health` devuelve `{"status":"ok"}` y el servidor usa CORS, JSON y dotenv. | PostgreSQL persistente, autenticación, modelos, servicios de negocio, endpoint de chat, pruebas automatizadas y configuración de despliegue. |
| **IA/RAG** | No existe integración activa. El archivo `.env.example` incluye una variable ilustrativa para Gemini y el proyecto declara dependencias de infraestructura, pero no hay código que las utilice para generar respuestas o consultar documentos. | Pipeline de ingesta, fragmentación, embeddings, recuperación, generación con fuentes, evaluación de respuestas y protección contra usos clínicos indebidos. |
| **Fuentes y calidad** | Las páginas cuentan con estructura para avisos y referencias. Algunas secciones contienen texto de demostración o indican que las fuentes siguen pendientes. | Incorporar una biblioteca curada y verificable de fuentes científicas/clínicas, enlazarlas desde la UI y establecer criterios de actualización y revisión. |
| **Registro y usuarios** | Existe únicamente un formulario visual en `/register`; no tiene envío ni persistencia. | Flujo real de autenticación, autorización, privacidad, consentimiento y administración de cuentas. |

No debe interpretarse como activos los elementos solo declarados en dependencias o variables de ejemplo.

## Tecnologías

### Frontend

- React 19
- TypeScript 6
- Vite 8
- React Router DOM 7
- Axios 1 como cliente base sin llamadas de negocio implementadas
- ESLint 10

### Backend

- Node.js con TypeScript
- Express 5
- CORS y dotenv
- Dependencias declaradas pero no integradas funcionalmente: bcrypt, JSON Web Token y PostgreSQL (`pg`)

## Estructura del repositorio

```text
MELLITUS-IA/
├── frontend/
│   ├── src/
│   │   ├── components/     componentes reutilizables
│   │   ├── data/           datos educativos de diabetes, tratamientos y alimentación
│   │   ├── layouts/        estructura principal de la aplicación
│   │   ├── pages/          páginas y rutas públicas
│   │   ├── services/       cliente Axios base
│   │   ├── styles/         estilos específicos
│   │   └── App.tsx         configuración de rutas
│   ├── index.html
│   └── package.json
├── backend/
│   ├── src/
│   │   ├── controllers/    controlador de salud
│   │   ├── routes/         registro de rutas
│   │   └── index.ts        arranque de Express
│   └── package.json
├── docs/
│   └── contexto-y-solucion.md
└── README.md
```

Las carpetas `config`, `middlewares`, `models` y `services` pueden existir como reservadas o estructura preparatoria; no representan una funcionalidad activa hasta que exista implementación funcional y verificable.

## Páginas actuales

| Ruta | Estado observado |
|---|---|
| `/` | Inicio desarrollado. |
| `/diabetes` | Módulo educativo desarrollado sobre concepto, proceso glucosa-insulina, factores, señales y seguimiento. |
| `/tratamientos` | Módulo educativo desarrollado sobre cuidado integral y tratamiento farmacológico general. |
| `/alimentacion` | Módulo desarrollado sobre principios, grupos de alimentos, hábitos, etiquetas y mitos. |
| `/actividad` | Placeholder con texto pendiente. |
| `/prevencion` | Placeholder con texto pendiente. |
| `/faq` | Acordeón con contenido de demostración pendiente de completar. |
| `/chat` | Prototipo local por reglas; no utiliza LLM ni RAG. |
| `/register` | Formulario visual sin persistencia ni autenticación. |

## Ejecución local

### Requisitos

- Node.js compatible con los paquetes utilizados
- npm

### Backend

```bash
cd backend
npm install
npm run dev
```

Por defecto escucha en `http://localhost:4000`. La ruta disponible es:

```text
GET http://localhost:4000/health
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Vite mostrará la URL local en la terminal. El cliente frontend no requiere actualmente servicios externos para mostrar las páginas implementadas.

### Validación disponible

Desde `frontend/`:

```bash
npm run lint
npm run build
```

El backend dispone de un script `test` provisional que no ejecuta pruebas; no debe presentarse como cobertura o suite existente.

## Alcance y desarrollo planteado

La planificación metodológica y técnica cubre, entre otros aspectos:

- completar las secciones de actividad física, prevención y FAQ;
- incorporar referencias científicas y clínicas verificables;
- diseñar e implementar el servicio de chat;
- construir una base de conocimiento curada y un pipeline RAG;
- evaluar calidad, trazabilidad y seguridad de las respuestas;
- implementar únicamente si se justifica autenticación, persistencia, administración o necesidades reales;
- realizar pruebas primero mediante escenarios simulados y/o con avales éticos adecuados antes de cualquier validación con usuarios.

## Criterios éticos y legales a considerar

El desarrollo debe contemplar:

- Resolución 8430 de 1993;
- Ley 1581 de 2012 y Decreto 1377 de 2013, para tratamiento y protección de datos personales;
- Ley 23 de 1981, para el rigor ético y científico en información relacionada con salud;
- minimización de datos y ausencia de historia clínica real en el prototipo;
- avisos visibles que distingan orientación educativa de atención clínica;
- trazabilidad de fuentes y revisión responsable del conocimiento;
- limitaciones claras para prevenir diagnóstico, prescripción o sustitución profesional.

Los lineamientos anteriores deben verificarse con asesores académicos, legales y/o éticos según el alcance del proyecto.

## Próximos pasos

1. Completar las páginas placeholder y marcar visualmente cualquier contenido de demostración.
2. Consolidar una biblioteca de fuentes verificadas y retirar referencias genéricas de la interfaz.
3. Diseñar contratos entre frontend y backend antes de implementar autenticación o chat.
4. Implementar una suite de pruebas para componentes, API y casos conversacionales.
5. Construir y evaluar RAG sobre conocimiento curado antes de hablar de integración activa con IA.
6. Documentar la metodología de evaluación, sin presentar escenarios simulados como evidencia clínica.

Para una descripción ampliada del problema y la solución propuesta, consulta [`docs/contexto-y-solucion.md`](docs/contexto-y-solucion.md). Para la documentación del frontend, consulta [`frontend/README.md`](frontend/README.md).

## Resumen de portafolio

**MELLITUS-IA** muestra el diseño de una plataforma educativa sobre Diabetes Mellitus Tipo 2 y el anteproyecto de un agente conversacional basado en conocimiento curado. El estado reproducible del repositorio incluye navegación pública, módulos educativos, componentes reutilizables y un servidor mínimo de salud; la integración de IA, RAG, persistencia, autenticación y despliegue son fases futuras y no deben presentar como funcionalidad existente.
