# Contexto y solución propuesta

## Propósito

Este documento describe el alcance del anteproyecto universitario **“Diseño de una plataforma web y un agente conversacional basado en Inteligencia Artificial para la autogestión de las personas con Diabetes Mellitus Tipo 2”**, desarrollado en el marco de Ingeniería de Sistemas de la Universidad de Boyacá.

El cronograma informado comprende agosto de 2026 a julio de 2027 y corresponde a un anteproyecto con desarrollo de prototipo educativo en curso. No constituye un sistema clínico aprobado ni un producto clínico desplegado en producción.

## Problema

La Diabetes Mellitus Tipo 2 exige aprendizaje continuado y decisiones cotidianas relacionadas con glucosa, alimentación, actividad física, prevención y seguimiento profesional.

Las dificultades principales consideradas por el anteproyecto son:

- alta prevalencia y carga de la condición;
- baja alfabetización sanitaria y dificultad para comprender indicaciones o conceptos;
- dispersión de información y dificultad para distinguir fuentes confiables;
- riesgo de obtener respuestas genéricas o imprecisas de asistentes de propósito general;
- necesidad de apoyo complementario que conserve límites claros frente a la atención médica.

## Solución propuesta

Se plantea una plataforma web educativa desde navegador que:

1. organiza información sobre Diabetes Mellitus Tipo 2, tratamientos generales, alimentación, actividad física y prevención;
2. ofrece contenidos trazables y presentados con avisos de alcance educativo;
3. integra un agente conversacional como complemento a la navegación;
4. utiliza una arquitectura RAG sobre conocimiento curado para relacionar las preguntas con guías clínicas y literatura científica verificadas;
5. muestra o referencia las fuentes utilizadas y comunica las limitaciones de una respuesta generada.

La solución propuesta no busca reemplazar al profesional de salud ni prescribir acciones clínicas. El desarrollo futuro debe permitir al usuario comprender conceptos, preparar preguntas para sus consultas y localizar información general.

## Alcance real del prototipo

El repositorio actual demuestra una primera capa funcional:

- una interfaz React con navegación pública;
- páginas desarrolladas para inicio, diabetes tipo 2, tratamientos y alimentación;
- componentes reutilizables y datos educativos separados de la interfaz;
- una experiencia de chat local que reconoce palabras clave simples;
- un servidor Express mínimo con `GET /health`;
- estructura preparada para autenticación, base de datos e integración de servicios, sin implementación funcional activa.

No están implementados:

- integración con LLM;
- ingesta o recuperación RAG;
- embeddings o base vectorial;
- persistencia de conversaciones o usuarios;
- autenticación funcional;
- conexión activa a PostgreSQL;
- endpoints de negocio y chat;
- despliegue clínico;
- recolección de historias clínicas o datos reales de pacientes;
- validación clínica o evidencia de desempeño clínico.

## Arquitectura objetivo

La arquitectura conceptual futura puede separarse en las siguientes responsabilidades:

```text
Navegador
  -> interfaz web
  -> validación de entrada y presentación de respuestas

Backend
  -> API de contenidos y chat
  -> autenticación, si posteriormente se considera necesaria
  -> control de sesión y minimización de datos

Conocimiento educativo
  -> guías clínicas y literatura científica seleccionadas
  -> normalización y control de versiones
  -> fragmentación y embeddings

RAG
  -> recuperación de fragmentos relevantes
  -> generación con modelo de lenguaje
  -> citas o referencias
  -> evaluación y rechazo seguro de solicitudes clínicas

Observabilidad
  -> registros técnicos sin datos sensibles
  -> métricas de disponibilidad y calidad
  -> trazabilidad de respuestas y fuentes
```

Esta arquitectura describe la dirección técnica; no afirma que estos componentes existan ya en el repositorio.

## Metodología y enfoque técnico

El desarrollo puede organizarse por incrementos verificables:

1. consolidar los módulos educativos y la experiencia de navegación;
2. curar y versionar una base de conocimiento con fuentes identificables;
3. definir criterios de inclusión, exclusión y actualización del conocimiento;
4. implementar primero una API y contratos reproducibles;
5. integrar recuperación y generación de respuestas, conservando citas;
6. evaluar respuestas con casos simulados y una rúbrica técnica;
7. incorporar mecanismos de seguridad, registro técnico y gestión de datos;
8. someter el prototipo a revisión académica o ética antes de cualquier prueba con usuarios;
9. separar explícitamente hallazgos de prototipo de resultados clínicos.

Las pruebas deben iniciar con escenarios sintéticos o simulados. No deben presentarse como validación clínica hasta contar con la aprobación ética correspondiente y un protocolo apropiado.

## Fuentes y calidad

La base de conocimiento futura debe registrar, como mínimo:

- institución, autores o entidad responsable;
- título y año;
- sección o fragmento utilizado;
- URL estable o identificador bibliográfico;
- fecha de revisión;
- criterios de vigencia;
- advertencia si la fuente no aplica a una población o contexto específico.

Las respuestas deberían indicar que son educativas, facilitar la consulta de fuentes y evitar afirmaciones diagnósticas o prescriptivas.

## Lineamientos éticos y legales

El diseño y la documentación deben considerar:

- **Resolución 8430 de 1993:** principios de investigación con seres humanos aplicables según el tipo de estudio y la revisión ética correspondiente.
- **Ley 1581 de 2012 y Decreto 1377 de 2013:** autorización, finalidad, limitación, confidencialidad, seguridad y derechos de titulares frente al tratamiento de datos personales.
- **Ley 23 de 1981:** rigor, responsabilidad ética y respeto en el manejo de información relacionada con salud.

Medidas mínimas recomendadas:

- no recolectar datos sensibles sin una finalidad definida y autorización;
- no almacenar historia clínica real en el prototipo;
- aplicar minimización de datos y cifrado según el sistema desplegado;
- evitar que el chat solicite diagnósticos, tratamientos personalizados o datos innecesarios;
- mostrar avisos visibles de orientación educativa;
- limitar el acceso a información técnica y a registros;
- someter cambios sustanciales a revisión académica y, cuando corresponda, ética.

## Aviso obligatorio

MELLITUS-IA es una herramienta de apoyo educativo e informativo. No reemplaza el diagnóstico, el tratamiento, la prescripción ni el criterio de profesionales de la salud. Cualquier síntoma, emergencia, modificación de tratamiento o decisión clínica debe atenderse con personal médico o de salud calificado.

## Estado documental

Este documento diferencia el diseño futuro de las funcionalidades actuales. Una integración, una base de datos, una cuenta de usuario o una respuesta basada en LLM solo debe describirse como implementada cuando exista código verificable, configuración segura y pruebas reproducibles.
