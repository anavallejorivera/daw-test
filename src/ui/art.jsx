import React from "react";

// Pictogramas vectoriales por tema (48x48). Cada uno usa dos tintas:
//  P = color de la línea (currentColor), I = tinta de contraste (--art-ink), K = recorte (--art-knock).
const P = "currentColor";
const I = "var(--art-ink)";
const K = "var(--art-knock)";

const glyphs = {
  web: (
    <>
      <rect x="4" y="8" width="40" height="32" rx="5" fill={P} />
      <circle cx="10" cy="14" r="1.8" fill={K} />
      <circle cx="16" cy="14" r="1.8" fill={K} />
      <rect x="8" y="20" width="32" height="16" rx="3" fill={K} />
      <circle cx="24" cy="28" r="6" fill="none" stroke={P} strokeWidth="2.2" />
      <ellipse cx="24" cy="28" rx="2.6" ry="6" fill="none" stroke={P} strokeWidth="2" />
      <path d="M18 28h12" stroke={P} strokeWidth="2" />
    </>
  ),
  php: (
    <>
      <rect x="3" y="11" width="42" height="26" rx="13" fill={P} />
      <text x="24" y="30" textAnchor="middle" fontFamily="Overpass, sans-serif" fontWeight="800" fontSize="17" fill={K}>
        {"<?"}
      </text>
    </>
  ),
  form: (
    <>
      <rect x="6" y="5" width="36" height="38" rx="5" fill={P} />
      <rect x="11" y="12" width="26" height="6" rx="2" fill={K} />
      <rect x="11" y="22" width="26" height="6" rx="2" fill={K} />
      <rect x="11" y="32" width="14" height="6" rx="3" fill={I} />
    </>
  ),
  orders: (
    <>
      <rect x="9" y="7" width="30" height="37" rx="5" fill={P} />
      <rect x="17" y="3" width="14" height="8" rx="3" fill={I} />
      <rect x="14" y="18" width="20" height="3.2" rx="1.6" fill={K} />
      <rect x="14" y="25" width="20" height="3.2" rx="1.6" fill={K} />
      <rect x="14" y="32" width="12" height="3.2" rx="1.6" fill={K} />
    </>
  ),
  ajax: (
    <>
      <rect x="5" y="13" width="26" height="6" rx="3" fill={P} />
      <path d="M30 7l14 9-14 9z" fill={P} />
      <rect x="17" y="29" width="26" height="6" rx="3" fill={I} />
      <path d="M18 23L4 32l14 9z" fill={I} />
    </>
  ),
  orm: (
    <>
      <rect x="3" y="10" width="24" height="28" rx="4" fill={P} />
      <path d="M3 20h24M3 29h24M13 10v28" stroke={K} strokeWidth="2" />
      <path d="M29 24h8" stroke={I} strokeWidth="3.4" strokeLinecap="round" />
      <path d="M35 19l6 5-6 5z" fill={I} />
      <rect x="37" y="16" width="8" height="16" rx="3" fill="none" stroke={I} strokeWidth="2.6" />
    </>
  ),
  gears: (
    <>
      <circle cx="19" cy="28" r="9" fill={P} />
      <circle cx="19" cy="28" r="13" fill="none" stroke={P} strokeWidth="5" strokeDasharray="4.1 4.1" />
      <circle cx="19" cy="28" r="4" fill={K} />
      <circle cx="37" cy="13" r="5" fill={I} />
      <circle cx="37" cy="13" r="8" fill="none" stroke={I} strokeWidth="4" strokeDasharray="3.1 3.1" />
      <circle cx="37" cy="13" r="2" fill={K} />
    </>
  ),
  cloud: (
    <>
      <path d="M13 37a9 9 0 0 1-1-18 11 11 0 0 1 21-3 10 10 0 0 1 3 21z" fill={P} />
      <path d="M17 29l-4 4 4 4M31 29l4 4-4 4" fill="none" stroke={K} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="23" y="28" width="3" height="10" rx="1.5" fill={I} transform="rotate(18 24 33)" />
    </>
  ),
  wire: (
    <>
      <rect x="5" y="6" width="38" height="36" rx="5" fill="none" stroke={P} strokeWidth="3" />
      <rect x="9" y="10" width="30" height="7" rx="2" fill={P} />
      <rect x="9" y="21" width="12" height="17" rx="2" fill={I} />
      <rect x="25" y="21" width="14" height="4" rx="2" fill={P} />
      <rect x="25" y="28" width="14" height="4" rx="2" fill={P} />
      <rect x="25" y="35" width="14" height="3" rx="1.5" fill={P} />
    </>
  ),
  shapes: (
    <>
      <circle cx="15" cy="15" r="10" fill={P} />
      <rect x="27" y="6" width="16" height="16" rx="3" fill={I} />
      <path d="M8 43l15-22 15 22z" fill={P} />
    </>
  ),
  swatches: (
    <>
      <rect x="5" y="4" width="28" height="40" rx="4" fill={P} />
      <circle cx="13" cy="13" r="4" fill={K} />
      <circle cx="25" cy="13" r="4" fill={K} />
      <rect x="10" y="24" width="18" height="3" rx="1.5" fill={K} />
      <rect x="10" y="31" width="18" height="3" rx="1.5" fill={K} />
      <rect x="36" y="12" width="8" height="28" rx="3" fill={I} />
    </>
  ),
  css: (
    <>
      <rect x="4" y="8" width="40" height="32" rx="6" fill={P} />
      <text x="24" y="31" textAnchor="middle" fontFamily="Overpass, sans-serif" fontWeight="800" fontSize="20" fill={K}>
        {"{ }"}
      </text>
    </>
  ),
  target: (
    <>
      <circle cx="24" cy="24" r="16" fill="none" stroke={P} strokeWidth="4" />
      <circle cx="24" cy="24" r="6" fill={I} />
      <path d="M24 3v9M24 36v9M3 24h9M36 24h9" stroke={P} strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  sliders: (
    <>
      <rect x="5" y="9" width="38" height="5" rx="2.5" fill={P} />
      <circle cx="17" cy="11.5" r="5.5" fill={I} />
      <rect x="5" y="22" width="38" height="5" rx="2.5" fill={P} />
      <circle cx="32" cy="24.5" r="5.5" fill={I} />
      <rect x="5" y="35" width="38" height="5" rx="2.5" fill={P} />
      <circle cx="22" cy="37.5" r="5.5" fill={I} />
    </>
  ),
  image: (
    <>
      <rect x="4" y="8" width="40" height="32" rx="5" fill={P} />
      <circle cx="15" cy="18" r="4.5" fill={K} />
      <path d="M4 40l14-16 10 11 6-6 10 11z" fill={K} />
    </>
  ),
  play: (
    <>
      <rect x="4" y="9" width="40" height="30" rx="7" fill={P} />
      <path d="M20 17l13 7-13 7z" fill={K} />
      <path d="M40 42h-6" stroke={I} strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  access: (
    <>
      <circle cx="24" cy="24" r="20" fill="none" stroke={P} strokeWidth="3" />
      <circle cx="24" cy="12" r="3.6" fill={P} />
      <path d="M12 18h24" stroke={P} strokeWidth="4" strokeLinecap="round" />
      <path d="M24 19v10M24 29l-6 10M24 29l6 10" stroke={I} strokeWidth="4" strokeLinecap="round" fill="none" />
    </>
  ),
  network: (
    <>
      <path d="M24 12L10 36M24 12l14 24M10 36h28" stroke={P} strokeWidth="3" fill="none" />
      <circle cx="24" cy="10" r="6.5" fill={P} />
      <circle cx="9" cy="37" r="6.5" fill={P} />
      <circle cx="39" cy="37" r="6.5" fill={P} />
      <circle cx="24" cy="29" r="5" fill={I} />
    </>
  ),
  folder: (
    <>
      <path d="M4 14a3 3 0 0 1 3-3h12l4 5h18a3 3 0 0 1 3 3v18a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z" fill={P} />
      <path d="M24 18l9 9h-5v9h-8v-9h-5z" fill={K} />
    </>
  ),
  arch: (
    <>
      <rect x="6" y="5" width="36" height="10" rx="3" fill={P} />
      <rect x="6" y="19" width="36" height="10" rx="3" fill={I} />
      <rect x="6" y="33" width="36" height="10" rx="3" fill={P} />
      <circle cx="12" cy="10" r="1.8" fill={K} />
      <circle cx="12" cy="24" r="1.8" fill={K} />
      <circle cx="12" cy="38" r="1.8" fill={K} />
    </>
  ),
  server: (
    <>
      <rect x="6" y="7" width="36" height="15" rx="4" fill={P} />
      <rect x="6" y="26" width="36" height="15" rx="4" fill={P} />
      <circle cx="13" cy="14.5" r="2.2" fill={K} />
      <circle cx="13" cy="33.5" r="2.2" fill={K} />
      <rect x="20" y="13" width="16" height="3" rx="1.5" fill={K} />
      <rect x="20" y="32" width="16" height="3" rx="1.5" fill={K} />
    </>
  ),
  git: (
    <>
      <path d="M15 11v26" stroke={P} strokeWidth="4" fill="none" />
      <path d="M15 32c0-9 20-4 20-12" stroke={I} strokeWidth="4" fill="none" />
      <circle cx="15" cy="10" r="5.5" fill={P} />
      <circle cx="15" cy="38" r="5.5" fill={P} />
      <circle cx="35" cy="17" r="5.5" fill={I} />
    </>
  ),
  tools: (
    <>
      <rect x="4" y="8" width="40" height="32" rx="6" fill={P} />
      <path d="M17 18l-6 6 6 6M31 18l6 6-6 6" stroke={K} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M26 15l-4 18" stroke={I} strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  js: (
    <>
      <rect x="5" y="5" width="38" height="38" rx="6" fill={P} />
      <text x="39" y="38" textAnchor="end" fontFamily="Overpass, sans-serif" fontWeight="800" fontSize="20" fill={K}>
        JS
      </text>
    </>
  ),
  cube: (
    <>
      <path d="M24 5l17 9-17 9-17-9z" fill={P} />
      <path d="M7 14l17 9v20L7 34z" fill={I} />
      <path d="M41 14l-17 9v20l17-9z" fill={P} opacity=".62" />
    </>
  ),
  tree: (
    <>
      <path d="M24 12L12 28M24 12l12 16M12 28L7 40M12 28l7 12M36 28v12" stroke={P} strokeWidth="3" fill="none" />
      <circle cx="24" cy="9" r="5.5" fill={P} />
      <circle cx="12" cy="28" r="5" fill={I} />
      <circle cx="36" cy="28" r="5" fill={I} />
      <circle cx="7" cy="41" r="4" fill={P} />
      <circle cx="19" cy="41" r="4" fill={P} />
      <circle cx="36" cy="41" r="4" fill={P} />
    </>
  ),
  hourglass: (
    <>
      <path d="M11 6h26L24 24z" fill={P} />
      <path d="M24 24l13 18H11z" fill={I} />
      <rect x="8" y="3" width="32" height="5" rx="2.5" fill={P} />
      <rect x="8" y="40" width="32" height="5" rx="2.5" fill={P} />
    </>
  ),
  atom: (
    <>
      <ellipse cx="24" cy="24" rx="20" ry="8" fill="none" stroke={P} strokeWidth="3" />
      <ellipse cx="24" cy="24" rx="20" ry="8" fill="none" stroke={P} strokeWidth="3" transform="rotate(60 24 24)" />
      <ellipse cx="24" cy="24" rx="20" ry="8" fill="none" stroke={P} strokeWidth="3" transform="rotate(120 24 24)" />
      <circle cx="24" cy="24" r="4.5" fill={I} />
    </>
  ),
  flag: (
    <>
      <rect x="9" y="5" width="4.5" height="38" rx="2" fill={I} />
      <path d="M13.5 7h27l-7 8 7 8h-27z" fill={P} />
    </>
  ),
  plus: (
    <>
      <circle cx="24" cy="24" r="19" fill={P} />
      <rect x="21.5" y="13" width="5" height="22" rx="2.5" fill={K} />
      <rect x="13" y="21.5" width="22" height="5" rx="2.5" fill={K} />
    </>
  ),
  speech: (
    <>
      <path d="M12 8h20a8 8 0 0 1 8 8v6a8 8 0 0 1-8 8H21l-9 8v-8a8 8 0 0 1-8-8v-6a8 8 0 0 1 8-8z" fill={P} />
      <rect x="22" y="22" width="22" height="16" rx="7" fill={I} />
      <circle cx="29" cy="30" r="1.8" fill={K} />
      <circle cx="33" cy="30" r="1.8" fill={K} />
      <circle cx="37" cy="30" r="1.8" fill={K} />
    </>
  ),
  chart: (
    <>
      <rect x="6" y="26" width="9" height="16" rx="2" fill={P} />
      <rect x="19" y="16" width="9" height="26" rx="2" fill={I} />
      <rect x="32" y="6" width="9" height="36" rx="2" fill={P} />
    </>
  ),
  code: (
    <>
      <path d="M17 13L6 24l11 11M31 13l11 11-11 11" stroke={P} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M27 9l-6 30" stroke={I} strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  clock: (
    <>
      <circle cx="24" cy="24" r="20" fill={P} />
      <circle cx="24" cy="24" r="15.5" fill={K} />
      <path d="M24 12v12l8 5" stroke={I} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </>
  ),
  heart: (
    <>
      <path d="M24 42C8 30 5 21 5 15a9.5 9.5 0 0 1 19-3 9.5 9.5 0 0 1 19 3c0 6-3 15-19 27z" fill={P} />
      <circle cx="14" cy="14" r="3" fill={K} opacity=".55" />
    </>
  ),
  rewind: (
    <>
      <path d="M23 11L5 24l18 13z" fill={P} />
      <path d="M43 11L25 24l18 13z" fill={I} />
    </>
  ),
  forward: (
    <>
      <path d="M25 11l18 13-18 13z" fill={P} />
      <path d="M5 11l18 13L5 37z" fill={I} />
    </>
  ),
  fork: (
    <>
      <path d="M24 43V25M24 25L10 12M24 25l14-13" stroke={P} strokeWidth="4.5" strokeLinecap="round" fill="none" />
      <circle cx="9" cy="9" r="5.5" fill={I} />
      <circle cx="39" cy="9" r="5.5" fill={I} />
      <circle cx="24" cy="42" r="4.5" fill={P} />
    </>
  ),
  briefcase: (
    <>
      <path d="M17 15v-3a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3" stroke={P} strokeWidth="3.5" fill="none" />
      <rect x="4" y="15" width="40" height="27" rx="5" fill={P} />
      <rect x="4" y="26" width="40" height="4" fill={K} />
      <rect x="20.5" y="23" width="7" height="10" rx="2" fill={I} />
    </>
  ),
  laptop: (
    <>
      <rect x="8" y="7" width="32" height="24" rx="3.5" fill={P} />
      <rect x="12" y="11" width="24" height="16" rx="1.5" fill={K} />
      <path d="M3 35h42l-3.5 6h-35z" fill={I} />
    </>
  ),
  keyboard: (
    <>
      <rect x="3" y="11" width="42" height="26" rx="5" fill={P} />
      <path d="M8 17h4M16 17h4M24 17h4M32 17h4M40 17h0M10 23h4M18 23h4M26 23h4M34 23h4" stroke={K} strokeWidth="4" strokeLinecap="round" />
      <rect x="13" y="29" width="22" height="4" rx="2" fill={K} />
    </>
  ),
  shield: (
    <>
      <path d="M24 4l17 6v12c0 11-7 19-17 22C14 41 7 33 7 22V10z" fill={P} />
      <path d="M16 24l6 6 11-12" stroke={K} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </>
  ),
  coin: (
    <>
      <circle cx="24" cy="24" r="20" fill={P} />
      <circle cx="24" cy="24" r="14" fill="none" stroke={K} strokeWidth="2.5" />
      <text x="24" y="31" textAnchor="middle" fontFamily="Overpass, sans-serif" fontWeight="800" fontSize="19" fill={K}>
        €
      </text>
    </>
  ),
  people: (
    <>
      <circle cx="17" cy="14" r="6.5" fill={P} />
      <path d="M4 41c0-10 6-15 13-15s13 5 13 15z" fill={P} />
      <circle cx="34" cy="17" r="5.5" fill={I} />
      <path d="M27 41c0-6 3-11 8-11s9 5 9 11z" fill={I} />
    </>
  ),
  star: <path d="M24 4l6.2 13.6 14.8 1.6-11 10 3.1 14.6L24 36l-13.1 7.8L14 29.2 3 19.2l14.8-1.6z" fill={P} />,
  bug: (
    <>
      <path d="M13 22H5M13 31H5M35 22h8M35 31h8M15 39l-7 5M33 39l7 5M16 14l-6-5M32 14l6-5" stroke={P} strokeWidth="3" strokeLinecap="round" fill="none" />
      <ellipse cx="24" cy="29" rx="11.5" ry="13.5" fill={P} />
      <circle cx="24" cy="13" r="6.5" fill={I} />
      <path d="M24 18v24" stroke={K} strokeWidth="2.6" />
    </>
  ),
  array: (
    <>
      <rect x="3" y="15" width="12.5" height="18" rx="2.5" fill={P} />
      <rect x="17.5" y="15" width="12.5" height="18" rx="2.5" fill={I} />
      <rect x="32" y="15" width="12.5" height="18" rx="2.5" fill={P} />
      <circle cx="9.2" cy="24" r="2.2" fill={K} />
      <circle cx="23.7" cy="24" r="2.2" fill={K} />
      <circle cx="38.2" cy="24" r="2.2" fill={K} />
    </>
  ),
  alert: (
    <>
      <path d="M24 6L44 41H4z" fill={P} stroke={P} strokeWidth="4" strokeLinejoin="round" />
      <rect x="21.8" y="17" width="4.4" height="13" rx="2.2" fill={K} />
      <circle cx="24" cy="35" r="2.6" fill={K} />
    </>
  ),
  loop: (
    <>
      <path d="M38 25a14 14 0 1 1-5-10.7" stroke={P} strokeWidth="5.5" strokeLinecap="round" fill="none" />
      <path d="M29 4l14 9-15 7z" fill={I} />
    </>
  ),
  db: (
    <>
      <path d="M7 11v26c0 3.6 7.6 6.5 17 6.5S41 40.600 41 37V11z" fill={P} />
      <ellipse cx="24" cy="11" rx="17" ry="6.5" fill={I} />
      <path d="M7 22c0 3.600 7.600 6.500 17 6.500S41 25.600 41 22M7 31.500c0 3.600 7.600 6.500 17 6.500S41 35.100 41 31.500" stroke={K} strokeWidth="2.2" fill="none" />
    </>
  ),
  book: (
    <>
      <path d="M24 12c-6-4-14-4-20-2v28c6-2 14-2 20 2z" fill={P} />
      <path d="M24 12c6-4 14-4 20-2v28c-6-2-14-2-20 2z" fill={I} />
    </>
  ),
};

// Qué pictograma corresponde a cada test (por palabras del nombre) y por asignatura.
const byName = [
  [/semestral/, "flag"],
  [/^extras/, "plus"],
  // Entorno servidor
  [/introducci[oó]n al desarrollo de aplicaciones web/, "web"],
  [/lenguaje php/, "php"],
  [/desarrollo de aplicaciones web con php/, "form"],
  [/aplicaci[oó]n completa en php/, "orders"],
  [/pedidos/, "orders"],
  [/ajax/, "ajax"],
  [/objeto-relacional/, "orm"],
  [/symfony/, "gears"],
  [/servicios web|h[ií]bridas/, "cloud"],
  // Diseño de interfaces
  [/introducci[oó]n al dise[nñ]o/, "wire"],
  [/elementos para el dise[nñ]o/, "shapes"],
  [/gu[ií]as de estilo/, "swatches"],
  [/hojas de estilo css/, "css"],
  [/selectores/, "target"],
  [/propiedades css/, "sliders"],
  [/im[aá]genes/, "image"],
  [/interactivos|sonido|animaciones/, "play"],
  [/usabilidad|accesibilidad/, "access"],
  // Despliegue
  [/servicios de red/, "network"],
  [/transferencia|ftp/, "folder"],
  [/arquitecturas web/, "arch"],
  [/servidores web/, "server"],
  [/servidores de aplicaciones/, "gears"],
  [/control de versiones|documentaci[oó]n/, "git"],
  // Entorno cliente
  [/arquitecturas y herramientas/, "tools"],
  [/sintaxis/, "js"],
  [/objetos predefinidos/, "cube"],
  [/dom y el bom/, "tree"],
  [/as[ií]ncron/, "hourglass"],
  [/react/, "atom"],
  // Inglés
  [/living in the present/, "clock"],
  [/what do you like/, "heart"],
  [/exploring the past/, "rewind"],
  [/what's next/, "forward"],
  [/what would you do/, "fork"],
  [/work smarter/, "briefcase"],
  [/computers and peripherals/, "laptop"],
  [/operating systems/, "gears"],
  [/word processing|keyboards/, "keyboard"],
  [/internet and networks/, "network"],
  [/cyber/, "shield"],
  [/technology jobs/, "briefcase"],
  // Ampliación y planificación de empresas
  [/econom[ií]a/, "coin"],
  [/sistema fiscal/, "orders"],
  [/marketing y an[aá]lisis/, "chart"],
  [/plan de marketing/, "target"],
  [/recursos humanos/, "people"],
  [/liderazgo/, "star"],
  // Programación
  [/introducci[oó]n a la programaci[oó]n/, "code"],
  [/^poo$/, "cube"],
  [/^lenguajes$/, "tools"],
  [/^elementos$/, "shapes"],
  [/depuraci[oó]n/, "bug"],
  [/^campos$/, "form"],
  [/herencia/, "tree"],
  [/arrays/, "array"],
  [/colecciones/, "arch"],
  [/excepciones/, "alert"],
  [/recursividad/, "loop"],
  [/ficheros/, "folder"],
  [/^jpa$/, "orm"],
  [/^sql$/, "db"],
  [/interfaz gr[aá]fica/, "wire"],
  // Inglés y vocabulario
  [/vocabulary|vocabulario/, "book"],
];

const bySubject = {
  ingles: "speech",
  asignatura2: "chart",
  asignatura3: "code",
  asignatura4: "php",
  asignatura5: "wire",
  asignatura6: "server",
  asignatura7: "js",
};

export const glyphFor = (subjectKey, name = "") => {
  const n = name.toLowerCase();
  for (const [re, g] of byName) if (re.test(n.replace(/^unidad \d+:\s*/, ""))) return g;
  return bySubject[subjectKey] || "book";
};

export function Pictogram({ glyph, size = 48, className = "" }) {
  return (
    <svg
      className={`pictogram ${className}`}
      width={size}
      height={size}
      viewBox="0 0 48 48"
      role="img"
      aria-hidden="true"
      focusable="false"
    >
      {glyphs[glyph] || glyphs.book}
    </svg>
  );
}

export default Pictogram;
