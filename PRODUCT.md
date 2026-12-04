# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Estudiantes de Desarrollo de Aplicaciones Web (DAW), con la creadora de la app como usuaria principal y público general de otros alumnos como audiencia prevista. Estudian con pruebas de autoevaluación tipo Moodle, sobre todo en el móvil en ratos sueltos y también sentados con iPad o PC en sesiones más largas de repaso.

## Product Purpose
Practicar los tests de autoevaluación de las asignaturas de DAW: elegir asignatura y unidad, responder, comprobar cada respuesta con su explicación y ver el resultado. Éxito: la usuaria repasa con constancia, localiza sus fallos y llega al examen real con las preguntas controladas.

## Positioning
Todos los tests de la asignatura, en el formato de los exámenes reales (incluida la nota con penalización de −0,33 por fallo), con repaso de falladas y sin necesidad de cuenta ni conexión.

## Operating Context
- App web React + Vite + Tailwind, publicada en Vercel y repositorio de GitHub; instalable como PWA en iPhone e iPad y con uso sin conexión.
- Preguntas organizadas por bloque (Bloque 2 y Bloque 3), asignatura, unidad, Prueba Semestral y Extras.
- El progreso (mejor nota, intentos, preguntas falladas) y el tema se guardan en el propio dispositivo; no hay cuentas ni servidor.

## Capabilities and Constraints
- Funciones existentes: test por unidad, test aleatorio de 20 preguntas, repaso de falladas, mezclar orden de preguntas, nota con penalización, modo claro y oscuro, aviso de versión nueva, etiqueta "Respuesta sin verificar".
- Cada pregunta tiene cuatro opciones, una correcta, explicación y a veces una imagen.
- Terminología en español; las explicaciones citan "la opción X", por lo que no se mezclan las opciones.
- Toda la lógica y los datos deben conservarse en cualquier rediseño.

## Brand Commitments
Sin marca previa. Interfaz y textos en español.

## Evidence on Hand
Preguntas reales de las asignaturas (unos 900 en las asignaturas del Bloque 3 y las del Bloque 2); sin testimonios ni métricas de uso.

## Product Principles
- Para estudiar, la pregunta y su explicación mandan; la interfaz no compite con ellas.
- Pensada para una mano y sesiones cortas en el móvil, sin perder utilidad en iPad o PC.
- Mostrar el progreso real de la usuaria sin gamificación vacía.
- Funcionar siempre, también sin conexión.

## Accessibility & Inclusion
Sin requisito formal declarado. Respetar contraste, tamaño táctil y modo oscuro.
