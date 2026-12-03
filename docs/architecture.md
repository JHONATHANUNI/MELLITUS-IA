# Arquitectura y alcance

Este documento separa el estado comprobado del repositorio de la arquitectura objetivo. Las secciones marcadas como propuesta no describen funcionalidades disponibles.

## Estado actual

- `frontend/`: React, TypeScript, Vite y React Router; contenido local y rutas educativas.
- `backend/`: Express y TypeScript; declara `GET /health`.
- El chat usa respuestas locales por reglas.
- No hay corpus documental curado, recuperación RAG, proveedor de IA, persistencia ni autenticación funcional.
- `frontend/src/services/api.ts` no está conectado a una llamada de negocio.
- Las dependencias actuales del backend se limitan a Express, CORS y dotenv; no se incluyen bibliotecas de base de datos o autenticación sin funcionalidad que las use.

## Estructura objetivo propuesta

```text
docs/
  architecture.md
  privacy-and-safety.md       # futuro: alcance, datos permitidos y revisión institucional
  knowledge-governance.md     # futuro: selección, metadatos y versionado del corpus
frontend/
  src/
    components/
    data/                      # contenido educativo presentado en la web
    layouts/
    pages/
    services/                  # cliente y funciones HTTP tipadas
    styles/
backend/
  src/
    config/                    # configuración validada desde entorno
    modules/
      assistant/               # futuro endpoint y orquestación del chat
      knowledge/               # futuro acceso al corpus/RAG
    shared/                    # futuro: errores, validación y contratos
    app.ts                     # actual: configuración de Express y CORS
    index.ts                   # arranque del servidor
```

Los documentos bajo `docs/` propuestos como futuros requieren decisiones y revisión institucional; no son evidencia de cumplimiento ni de que el corpus exista.

## Flujo futuro del asistente

1. Recibir una pregunta educativa sin solicitar datos identificables o historias clínicas.
2. Validar longitud y formato; rechazar entradas vacías o fuera del límite definido.
3. Recuperar fragmentos únicamente de documentos aprobados y versionados.
4. Construir una respuesta informativa limitada al contenido recuperado, incluyendo referencias verificables cuando existan.
5. Si la recuperación es insuficiente, declarar la limitación en vez de completar con una recomendación clínica inventada.
6. Aplicar límites explícitos: no diagnosticar, prescribir, cambiar tratamientos ni sustituir al equipo de salud.

Este flujo es una propuesta; no existe actualmente en el código.

## Contrato de API propuesto

Ruta existente declarada:

| Método | Ruta | Estado |
|---|---|---|
| `GET` | `/health` | Implementada y cubierta por prueba HTTP automatizada |

Contrato futuro del asistente: `POST /api/v1/assistant/messages`.

Solicitud propuesta:

```json
{
  "message": "¿Qué significa el término glucosa?"
}
```

Respuesta propuesta:

```json
{
  "answer": "Respuesta educativa basada en fragmentos recuperados.",
  "citations": [
    {
      "documentId": "id-interno-del-documento",
      "title": "Título verificado de la fuente",
      "locator": "Sección o página",
      "url": "URL pública verificada"
    }
  ],
  "disclaimer": "Información educativa; no reemplaza la atención profesional."
}
```

Los valores anteriores ilustran la forma, no son fuentes reales ni contenido clínico. El backend debe devolver citas solo si corresponden a documentos reales aprobados. Definir límites de entrada, códigos de error, rate limiting, autenticación (si se justifica) y política de logs antes de implementar el endpoint. No guardar preguntas asociadas a personas por defecto.

## Variables de entorno

Mantener secretos solo en archivos locales ignorados o en el gestor de secretos del entorno de despliegue. El frontend no debe recibir claves privadas de proveedores. Documentar nombres y valores de ejemplo únicamente en `.env.example`, con valores ficticios claramente no funcionales. No registrar tokens, preguntas con datos personales ni credenciales.

Variables actuales: backend `PORT`, `HOST`, `CORS_ORIGIN`; frontend `VITE_API_BASE_URL` y `API_PROXY_TARGET` (solo proxy local de Vite). En producción se debe configurar el origen público exacto del frontend en `CORS_ORIGIN`.