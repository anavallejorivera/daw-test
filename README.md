# Tests DAW

Aplicación de tests de autoevaluación para estudiar las asignaturas de DAW. Hecha con React, Vite y Tailwind CSS; se puede instalar como app (PWA) en iPhone, iPad y escritorio y funciona sin conexión.

## Asignaturas

- **Bloque 3:** Desarrollo web en entorno servidor, Diseño de interfaces web, Despliegue de aplicaciones web y Desarrollo web en entorno cliente.
- **Bloque 2:** Inglés, Ampliación y planificación de empresas y Programación.

Cada asignatura tiene sus unidades, una Prueba Semestral y, en algunas, tests Extras.

## Cómo se ve: mapa de metro de estudio

Cada asignatura es una línea con su color y cada test una estación con su propia ilustración. Superas la estación con un 50 % o más; la Prueba Semestral es el fin de línea. Hay modo claro y oscuro (botón arriba a la derecha).

## Funciones

- Test por unidad, con comprobación de cada respuesta y explicación.
- Test aleatorio de 20 preguntas de toda la asignatura.
- Repaso de las preguntas falladas y opción de mezclar el orden.
- Nota con penalización (−0,33 por fallo), como en los exámenes reales.
- Progreso guardado en el dispositivo: mejor nota, intentos y falladas.
- Etiqueta "Respuesta sin verificar" en las preguntas pendientes de confirmar.
- Instalable (PWA), con uso sin conexión y aviso cuando hay versión nueva.

## Instalación y desarrollo

```bash
npm install
npm run dev      # servidor de desarrollo en http://localhost:5173
npm run build    # compilación para producción
npm run preview  # vista previa de la compilación
```

## Estructura

```
public/
  fonts/                 Tipografías autoalojadas (Overpass y Source Sans 3)
  img/                   Imágenes que usan algunas preguntas
  manifest.webmanifest   Datos de la app instalable
  sw.js                  Service worker (uso sin conexión)
  icon-*.png             Iconos de la app
src/
  ExamTestApp.jsx        Pantallas y lógica de la app
  ThemeToggle.jsx        Botón de modo claro/oscuro
  index.css              Estilos y modo oscuro
  main.jsx               Entrada de React y aviso de versión nueva
  ui/
    art.jsx              Ilustraciones por tema (pictogramas vectoriales)
    lines.js             Color de cada asignatura (línea)
  data/                  Preguntas, un archivo por asignatura
PRODUCT.md, DESIGN.md    Contexto de producto y registro del diseño
```

## Añadir preguntas

Las preguntas están en `src/data/<asignatura>.js`. Cada test tiene este formato:

```js
unidad4: {
  name: "Unidad 4: Título de la unidad",
  questions: [
    {
      q: "Enunciado de la pregunta",
      options: ["A. Primera", "B. Segunda", "C. Tercera", "D. Cuarta"],
      correct: 1,                       // posición de la correcta (0 = A)
      explanation: "Por qué es correcta.",
      // unverified: true,              // si la respuesta aún no está confirmada
      // image: "/img/mi-imagen.png",   // imagen opcional
    },
  ],
}
```

Para que un test nuevo salga con su ilustración, añade una palabra de su nombre en `src/ui/art.jsx` (lista `byName`). Si no coincide con ninguna, usa el dibujo por defecto de la asignatura.

## Publicar

El proyecto se despliega en Vercel desde el repositorio de GitHub: al subir cambios a la rama `main`, Vercel publica la nueva versión. En iPhone o iPad, abre la dirección en Safari y usa **Compartir → Añadir a pantalla de inicio**.

## Licencia

Uso educativo libre.
