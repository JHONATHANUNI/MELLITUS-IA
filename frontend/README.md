# React + TypeScript + Vite

Esta plantilla ofrece una configuración mínima para usar React con Vite, con recarga en caliente (HMR) y algunas reglas básicas de ESLint.

Actualmente hay dos plugins oficiales disponibles (los nombres y enlaces se mantienen en inglés):

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) — usa [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) — usa [SWC](https://swc.rs/)

## React Compiler

El React Compiler no está habilitado en esta plantilla debido a su impacto en el rendimiento de desarrollo y compilación. Si quieres añadirlo, consulta la documentación oficial: [React Compiler installation](https://react.dev/learn/react-compiler/installation).

## Ampliar la configuración de ESLint

Si estás desarrollando una aplicación para producción, recomendamos actualizar la configuración para habilitar reglas de linting que aprovechen la información de tipos (type-aware):

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

## Objetivos del proyecto

**Objetivo general propuesto**

Diseñar e implementar una plataforma web con un chatbot basado en inteligencia artificial que permita brindar orientación e información interactiva sobre la Diabetes Mellitus Tipo 2.

**Objetivos específicos propuestos**

- Identificar los requisitos funcionales y no funcionales del sistema.
- Diseñar la arquitectura e interfaz de la plataforma web.
- Desarrollar e implementar la plataforma con chatbot.
- Realizar pruebas y validar el funcionamiento del sistema.


## Resumen del proyecto (Español)

Este repositorio contiene una aplicación full‑stack en desarrollo:

- **Backend**: TypeScript + Node.js (carpeta `backend/`). Proporciona API REST, autenticación y acceso a la base de datos.
- **Frontend**: React + TypeScript + Vite (carpeta `frontend/`). Interfaz basada en componentes, rutas para Chat, Home, Login y Registro.

Objetivo: construir una plataforma de comunicación/IA (MVP) con experiencia en tiempo real, manejo de usuarios y conexión segura al backend.

### Arquitectura y diseño

- Separación clara entre `frontend` y `backend` para facilitar despliegue y pruebas.
- Frontend con Vite para recarga rápida (HMR) y compilación eficiente.
- Backend modular con controladores, servicios y middlewares para mantener la lógica desacoplada.

### Proceso de diseño y desarrollo

- Fase actual: iteración inicial — estructura de carpetas, rutas y pantallas básicas implementadas.
- Diseño: componentes reutilizables en `frontend/src/components/` y páginas en `frontend/src/pages/`.
- Desarrollo: enfoque en pruebas locales rápidas, linters configurados y tipado fuerte con TypeScript.

### Estado de funcionalidades

- Autenticación de usuarios: en progreso (endpoints y pantallas básicas listas).
- Chat / Mensajería: prototipo en `frontend/src/pages/Chat.tsx` (interfaz inicial).
- Integración con servicios: servicios básicos en `frontend/src/services/api.ts` y `backend/services/`.

### Cómo ejecutar localmente (rápido)

1. Instalar dependencias en las dos carpetas:

```bash
cd backend
npm install

cd ../frontend
npm install
```

2. Levantar servidores en dos terminales:

```bash
cd backend
npm run dev

cd ../frontend
npm run dev
```

Nota: revisar `package.json` en cada carpeta para scripts exactos.

### Próximos pasos sugeridos

- Completar endpoints de autenticación y pruebas E2E.
- Implementar persistencia y migraciones en el backend.
- Mejorar UI/UX del chat y agregar manejo de errores y validaciones.
- Preparar scripts de despliegue y CI/CD.

---

Si quieres, ajusto el tono (más técnico o más orientado a producto), traduzco todo el README al español por completo, o preparo un `README.md` global en la raíz con instrucciones de monorepo.
