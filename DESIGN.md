# Design

## Concepto: mapa de metro de estudio
Cada asignatura es una **línea** de metro con su color; cada test (unidad, extras, prueba semestral) es una **estación**. Se supera una estación con un 50 % o más. La prueba semestral es el **fin de línea**. Cada tema tiene un pictograma vectorial propio.

## Color
- Neutros de la red: `--ground`, `--surface`, `--raised`, `--ink`, `--muted`, `--rule` (claro y oscuro en `src/index.css`).
- Color por línea (`src/ui/lines.js`, variables `--lc` claro / `--lcd` oscuro, aplicadas con la clase `.ls`): servidor violeta, diseño magenta, despliegue verde, cliente ámbar oscuro, inglés azul, empresas turquesa, programación rojo.
- Estados semánticos: `--ok`, `--bad`, `--warn` con su fondo. El estado nunca se codifica solo con el color: acierto = borde sólido + check, fallo = borde discontinuo + aspa, estación superada = círculo lleno + check.

## Tipografía
- Rótulos y números grandes: Overpass 700/800 (herencia de señalética de carretera).
- Texto de lectura: Source Sans 3 400/700, medida máxima de 62 caracteres en preguntas y explicaciones.
- Autoalojadas en `public/fonts/` para funcionar sin conexión.

## Componentes
- `.linecard`: tarjeta de línea con cabecera de color, pictograma, ruta de puntos (estado de cada estación).
- `.rail` / `.stn`: lista vertical de estaciones con carril de color; `.stn.terminus` con doble anillo.
- `.opt`: opción de respuesta con letra circular; estados `sel`, `ok`, `ko`.
- `.qtop` + `.seg`: cabecera fija con barra segmentada de progreso.
- `.dock`: barra inferior fija con las acciones, respeta el área segura de iOS.
- `.endline`: resultado con puntos por pregunta, nota y nota con penalización.
- Pictogramas: `src/ui/art.jsx`, 34 motivos en 48×48 con dos tintas (línea y contraste) más recorte.

## Movimiento
Un único momento orquestado: al entrar en una línea, el carril se dibuja de arriba abajo y las estaciones aparecen escalonadas. El resto son respuestas breves a la interacción (pulsación, selección). Respeta `prefers-reduced-motion`.

## Modo oscuro
Clase `dark` en `<html>` (botón flotante, se recuerda en el dispositivo). Los colores de línea usan su variante clara y el texto sobre ellos pasa a tinta oscura.
