# Frontend — Diabetes Educa IA

Este paquete contiene la interfaz web de MELLITUS-IA, construida con React, TypeScript y Vite.

## Estado actual

- Implementado: navegación pública, diseño responsivo básico y páginas de inicio, diabetes tipo 2, tratamientos y alimentación.
- Prototipo: chat local en `/chat` que busca palabras clave y devuelve respuestas predefinidas.
- Placeholder: actividad física, prevención y FAQ tienen rutas, pero el contenido todavía no está desarrollado.
- No implementado: autenticación, persistencia, llamadas reales al backend y comunicación con un modelo de IA.
- Registro: el formulario de `/register` es solo una interfaz visual; no envía ni almacena datos.

## Ejecutar

```bash
npm install
npm run dev
```

Vite mostrará la URL local de desarrollo. Los módulos educativos pueden abrirse sin backend porque el chat actual no consume una API.

## Validación

```bash
npm run lint
npm run build
```

El script `build` compila el código de React y genera la salida de Vite. Estos comandos validan el frontend, pero no constituyen pruebas clínicas ni validación con usuarios.

## Organización

```text
src/
├── components/   componentes reutilizables
├── data/         contenido educativo de diabetes, tratamientos y alimentación
├── layouts/      cabecera, pie y estructura principal
├── pages/        rutas y páginas
├── services/     cliente Axios base
├── styles/       estilos específicos
├── App.tsx       configuración de React Router
└── main.tsx      punto de entrada
```

## Rutas

- `/`: inicio.
- `/diabetes`: diabetes Mellitus tipo 2.
- `/tratamientos`: cuidado integral y tratamiento general.
- `/alimentacion`: alimentación y cuidado.
- `/actividad`: placeholder.
- `/prevencion`: placeholder.
- `/faq`: contenido de demostración pendiente.
- `/chat`: chatbot local por reglas.
- `/register`: formulario sin persistencia.

## Consideraciones

- `src/services/api.ts` crea una instancia base de Axios, pero no contiene operaciones de negocio.
- `VITE_API_BASE_URL` puede configurar la URL base si se implementa una integración real.
- El asistente no debe presentarse como IA clínica ni sustituir la orientación médica.
- Las fuentes mostradas como pendientes deben reemplazarse por referencias verificadas antes de afirmar que el contenido está respaldado.

Para el objetivo del proyecto, el estado completo, la arquitectura futura y el contexto académico, consulta el [`README.md`](../README.md) de la raíz.
