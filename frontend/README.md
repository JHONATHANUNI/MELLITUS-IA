# Frontend

Aplicación React + TypeScript + Vite para presentar información educativa sobre Diabetes Mellitus Tipo 2.

## Estado real

- Rutas educativas con contenido local para diabetes, tratamientos y alimentación.
- Actividad física, prevención y FAQ tienen contenido informativo general pendiente de curaduría clínica/editorial.
- El chat es un prototipo de respuestas locales; no usa IA, RAG ni servicios remotos.
- El formulario de registro es visual y no crea cuentas ni envía datos.
- `src/services/api.ts` solo configura un cliente Axios base; actualmente no se consume.

La interfaz tiene propósito educativo. No diagnostica, prescribe ni sustituye la valoración de profesionales de salud.

## Desarrollo

```bash
npm install
npm run dev
```

En desarrollo, Vite reenvía `/health` y `/api` al backend local. Configura `API_PROXY_TARGET` en `.env.local` si el backend escucha en otra dirección.

## Validación

```bash
npm run lint
npm run build
```

No hay pruebas automatizadas configuradas actualmente en este paquete.

## Despliegue estático

El proyecto incluye `vercel.json` para que las rutas de React Router se resuelvan mediante la aplicación SPA. Configura `VITE_API_BASE_URL` con el origen del backend solo cuando frontend y backend se desplieguen en dominios distintos. Esta variable no debe contener secretos.