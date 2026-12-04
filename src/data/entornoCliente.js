// Tests de "Desarrollo web en entorno cliente".
// Cada test: { name, questions: [{ q, options: ["A. ..", ...], correct: índice, explanation, image? }] }

export const entornoClienteExams = {
 "semestral": {
  "name": "Prueba Semestral",
  "questions": [
   {
    "q": "¿Javascript es case-sensitive (Sensible a mayúsculas y minúsculas)?",
    "options": [
     "A. No. Es lo mismo var nombre; que var Nombre;",
     "B. Si. No es lo mismo var nombre; que var Nombre;",
     "C. Según el contexto, solo es case-sensitive para datos númericos",
     "D. Ningúna de las anteriores es correcta."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Si. No es lo mismo var nombre; que var Nombre;\n\nJavaScript distingue mayúsculas y minúsculas: nombre y Nombre son variables distintas."
   },
   {
    "q": "¿Qué característica tiene los componentes de React?",
    "options": [
     "A. Poseen un estado (state)",
     "B. Poseen propiedades (props)",
     "C. Su nombre empieza con la primera letra en mayúsculas",
     "D. Todas son correctas."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Todas son correctas.\n\nLos componentes de React tienen state, props y su nombre empieza por mayúscula."
   },
   {
    "q": "¿Qué elemento se tiene que cargar al principio de la aplicación de React?",
    "options": [
     "A. root",
     "B. menu",
     "C. layout",
     "D. button"
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. root\n\nEl HTML genera un div con id=\"root\" donde React monta la aplicación."
   },
   {
    "q": "¿Qué es jQuery?",
    "options": [
     "A. Es una biblioteca de Javascript con funciones de manipular el DOM.",
     "B. Es un lenguaje de base de datos.",
     "C. Es un elemento del DOM",
     "D. Ninguna de las anteriores."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Es una biblioteca de Javascript con funciones de manipular el DOM.\n\njQuery es una biblioteca de JavaScript con funciones para CSS, efectos, eventos, formularios, DOM y AJAX."
   },
   {
    "q": "¿Qué es localStorage?",
    "options": [
     "A. Cookies",
     "B. Almacenamiento local",
     "C. Un tipo de variable",
     "D. Una ubicación de memoria"
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Almacenamiento local\n\nlocalStorage es el almacenamiento local de HTML5. Se usa con setItem() y getItem()."
   },
   {
    "q": "¿Qué es un evento?",
    "options": [
     "A. Un acción concreta que se produce sobre un elemento",
     "B. Un cambio de valor en una variable en un momento dado.",
     "C. Una llamada a una función",
     "D. Un tipo de instrucción en javascript"
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Un acción concreta que se produce sobre un elemento\n\nUn evento es cualquier acción que puede ocurrir, como pulsar un botón, modificar un texto o cargar la página."
   },
   {
    "q": "¿Qué hace el método getElementById()?",
    "options": [
     "A. Obtiene un elemento según su identificador",
     "B. Obtiene un elemento según el nombre de su etiqueta",
     "C. Obtiene un elemento según el tipo de clase de estilo que utiliza",
     "D. Ninguno de los anteriores."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Obtiene un elemento según su identificador\n\ngetElementById() obtiene un elemento por su id. Por etiqueta es getElementsByTagName() y por clase getElementsByClassName()."
   },
   {
    "q": "¿Qué hace el objeto history del BOM?",
    "options": [
     "A. Muestra un histórico de cambios sobre la página HTML",
     "B. Permite cargar la página anterior o siguiente",
     "C. Muestra información del navegador",
     "D. Permite manejar la ventana del navegador."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Permite cargar la página anterior o siguiente\n\nhistory permite cargar la página anterior y la siguiente con back() y forward()."
   },
   {
    "q": "¿Qué hace la función alert(\"\");?",
    "options": [
     "A. Crea una alarma del reloj",
     "B. Muestra por el navegador un mensaje en un cuadro emergente.",
     "C. Genera código HTML.",
     "D. Muestra por el navegador la fecha y hora."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Muestra por el navegador un mensaje en un cuadro emergente.\n\nalert() muestra un mensaje en una ventana emergente."
   },
   {
    "q": "¿Qué hace la función load(url) de jQuery?",
    "options": [
     "A. Refresca la página web",
     "B. Carga datos del servidor",
     "C. Construye un objeto http",
     "D. Ninguna de las anteriores."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Carga datos del servidor\n\nload() de jQuery carga datos directamente del servidor."
   },
   {
    "q": "¿Qué objeto tenemos que utilizar en una petición de AJAX?",
    "options": [
     "A. XMLHttpRequest",
     "B. AJAXRequest",
     "C. JSONRequest",
     "D. DOMRequest"
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. XMLHttpRequest\n\nAJAX utiliza el objeto XMLHttpRequest para el intercambio asíncrono de datos."
   },
   {
    "q": "¿Qué resultado da la siguiente instrucción \"HOLA\".toLowerCase();?",
    "options": [
     "A. hola",
     "B. Hola",
     "C. HOLA",
     "D. HoLa"
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. hola\n\ntoLowerCase() convierte todo el texto a minúsculas."
   },
   {
    "q": "¿Qué significa la etiqueta <script>?",
    "options": [
     "A. El inicio de instrucciones de javascript",
     "B. Permite crear un enlace a otro fichero html",
     "C. El inicio de un archivo multimedia",
     "D. El inicio de una macro."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. El inicio de instrucciones de javascript\n\nLa etiqueta <script> delimita el código JavaScript dentro de un HTML."
   },
   {
    "q": "¿Qué tipo de componentes nos encontramos en React según su uso?",
    "options": [
     "A. Contenedor y Presentación.",
     "B. Stateful, Stateless, Container, Presentational",
     "C. Stateful y Container.",
     "D. No hay tipos de componentes todos son iguales."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Stateful, Stateless, Container, Presentational\n\nSegún su uso hay componentes stateful, stateless, container y presentational."
   },
   {
    "q": "¿Qué tipo es la siguiente línea de código? var contacto = {nombre:\"José\", edad:\"20\"}",
    "options": [
     "A. Es un array unidimensional",
     "B. Es un array multidimensional",
     "C. Es un objeto",
     "D. Es un enumerando"
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. Es un objeto\n\nLas llaves con pares clave:valor definen un objeto."
   },
   {
    "q": "AJAX es empleado por:",
    "options": [
     "A. JavaScript para la comunicación asíncrona con el servidor.",
     "B. XML como hoja de estilo.",
     "C. HTML para la comunicación entre servidores.",
     "D. W3C para la creación de estándares CSS."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. JavaScript para la comunicación asíncrona con el servidor.\n\nAJAX es la forma de JavaScript para la comunicación asíncrona con el servidor."
   },
   {
    "q": "Appendchild() nos permite:",
    "options": [
     "A. Crear nodo tipo Element.",
     "B. Crear nodo tipo Text.",
     "C. Asociar nodos Element y Text.",
     "D. Ninguna de las anteriores."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. Asociar nodos Element y Text.\n\nappendChild() asocia nodos Element y Text."
   },
   {
    "q": "Con JavaScript se pueden realizar diferentes funciones como:",
    "options": [
     "A. Modificar el contenido HTML de una web",
     "B. Cambiar atributos de objetos HTML",
     "C. Modificar el estilo de CSS",
     "D. Todas son correctas"
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Todas son correctas\n\nJavaScript modifica contenido HTML, atributos y estilos CSS."
   },
   {
    "q": "DOM hace referencia a:",
    "options": [
     "A. Development Of Model.",
     "B. Development Object Model",
     "C. Document Of Model.",
     "D. Document Object Model"
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Document Object Model\n\nDOM es Document Object Model."
   },
   {
    "q": "El código de javascript nos lo podemos encontrar",
    "options": [
     "A. En el mismo fichero HTML",
     "B. En ficheros separados",
     "C. La opción A y B son correctas.",
     "D. Ninguna es correcta."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. La opción A y B son correctas.\n\nEl código JavaScript puede ir dentro del HTML o en ficheros .js separados."
   },
   {
    "q": "El siguiente código que representa:",
    "options": [
     "A. Un XML.",
     "B. Un JSON.",
     "C. Instrucciones de javascript.",
     "D. Etiquetas HTML."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Un JSON.\n\nPares nombre/valor, objetos entre llaves y arrays entre corchetes: es la sintaxis de JSON.",
    "image": "/img/cliente_json.png"
   },
   {
    "q": "En AJAX, DOM permite:",
    "options": [
     "A. La interacción y manipulación dinámica de la presentación.",
     "B. Crear una presentación basada en estándares.",
     "C. El intercambio y la manipulación de información.",
     "D. Ninguna de las anteriores."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. La interacción y manipulación dinámica de la presentación.\n\nEn AJAX el DOM permite la interacción y manipulación dinámica de la presentación."
   },
   {
    "q": "Existen una serie de funciones globales en JavaScript como:",
    "options": [
     "A. setl().",
     "B. cedfer().",
     "C. eval().",
     "D. Ninguna de las anteriores."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. eval().\n\neval() es una función global."
   },
   {
    "q": "Indica que tipo de evento no es correcto",
    "options": [
     "A. Mover el ratón",
     "B. Pulsar una tecla",
     "C. Cerrar el navegador",
     "D. Cargar la página web"
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. Cerrar el navegador\n\nMover el ratón (onmousemove), pulsar una tecla y cargar la página (onload) son eventos. Cerrar el navegador no lo es."
   },
   {
    "q": "Indica si el objeto es un array:",
    "options": [
     "A. isArray().",
     "B. slice().",
     "C. push().",
     "D. shift()."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. isArray().\n\nArray.isArray() comprueba si el objeto es un array."
   },
   {
    "q": "JSON es:",
    "options": [
     "A. Una alternativa a XML.",
     "B. Un formato de texto para el intercambio de datos.",
     "C. Un formato de texto de JavaScript.",
     "D. Todas las anteriores son correctas."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Todas las anteriores son correctas.\n\nJSON cumple las tres descripciones."
   },
   {
    "q": "JSX:",
    "options": [
     "A. Crea elementos React mediante el manejo de eventos.",
     "B. No permite la valoración de datos.",
     "C. No posee mensajes de error.",
     "D. Solo la primera y segunda son correctas."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Crea elementos React mediante el manejo de eventos.\n\nJSX crea elementos React mediante el manejo de eventos."
   },
   {
    "q": "Las cookies se definen como:",
    "options": [
     "A. Función que recurre continuamente a ella misma hasta obtener una solución.",
     "B. Elementos que se definen e interactúan en la función.",
     "C. Almacenamiento de información generada por la navegación en una página web cuyas funciones consisten en recordar el acceso a una página web y la evaluación de los hábitos de navegación.",
     "D. Adquisición de la actividad en la web de forma diferente a las cookies."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. Almacenamiento de información generada por la navegación en una página web cuyas funciones consisten en recordar el acceso a una página web y la evaluación de los hábitos de navegación.\n\nLas cookies almacenan información generada por la navegación."
   },
   {
    "q": "Las instrucciones de JavaScript terminan en:",
    "options": [
     "A. Comillas",
     "B. Punto y coma",
     "C. Sin nada",
     "D. Coma"
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Punto y coma\n\nLas instrucciones terminan en punto y coma."
   },
   {
    "q": "Los comentarios se pueden definir en JavaScript como:",
    "options": [
     "A. //Comentario",
     "B. /*Comentario*/",
     "C. A y B son correctas",
     "D. <!--Comentario-->"
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. A y B son correctas\n\n// y /* */ son los comentarios de JavaScript."
   },
   {
    "q": "Los identificadores de las variables ¿Cómo deben empezar?",
    "options": [
     "A. Letra",
     "B. Barra baja (_)",
     "C. Símbolo dólar ($)",
     "D. Todas las anteriores son correctas"
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Todas las anteriores son correctas\n\nLos identificadores pueden empezar por letra, barra baja o símbolo de dólar."
   },
   {
    "q": "Nodo de cada etiqueta. Pueden tener atributos y otros nodos:",
    "options": [
     "A. Element.",
     "B. Browser.",
     "C. Location.",
     "D. Ninguna de las anteriores."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Element.\n\nElement es el nodo de cada etiqueta."
   },
   {
    "q": "Para eliminar un nodo podemos emplear:",
    "options": [
     "A. Eliminatechild().",
     "B. Ridchild()",
     "C. removechild().",
     "D. Ninguno de los anteriores."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. removechild().\n\nremoveChild() elimina un nodo desde su nodo padre."
   },
   {
    "q": "React es para JavaScript:",
    "options": [
     "A. Una librería.",
     "B. Una hoja de estilo.",
     "C. Un programa de compilación.",
     "D. Ninguna de las anteriores."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Una librería.\n\nReact es una librería de JavaScript."
   },
   {
    "q": "Si se quiere obtener solo la hora ¿Qué método emplearías?",
    "options": [
     "A. new Date()",
     "B. new Time()",
     "C. getHours()",
     "D. getHora()"
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. getHours()\n\ngetHours() extrae la hora de un objeto Date. new Date() da la fecha completa."
   },
   {
    "q": "Un comando para obtener un mensaje en la consola web desde JavaScript es:",
    "options": [
     "A. Console.log()",
     "B. Document.write()",
     "C. Windows.alert()",
     "D. Alert()"
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Console.log()\n\nconsole.log() escribe en la consola."
   },
   {
    "q": "Un lenguaje de programación que da dinamismo a la web y se combina con el código HTML es:",
    "options": [
     "A. CSS",
     "B. HTML",
     "C. JavaScript",
     "D. Ninguno"
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. JavaScript\n\nJavaScript da dinamismo a la web."
   },
   {
    "q": "Un objeto en JavaScript es:",
    "options": [
     "A. Una forma de organización de elementos en JS",
     "B. Un valor que no existe",
     "C. Un código definido por el elemento function",
     "D. Ninguna es correcta"
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Una forma de organización de elementos en JS\n\nUn objeto organiza los elementos en atributos y métodos."
   },
   {
    "q": "Una variable en JavaScript se puede definir con la/s etiqueta/s:",
    "options": [
     "A. Var",
     "B. Let",
     "C. Const",
     "D. Todas"
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Todas\n\nLas variables se definen con var, let y const."
   },
   {
    "q": "Virtual DOM es un concepto de:",
    "options": [
     "A. JavaScript.",
     "B. React.",
     "C. C++.",
     "D. Ninguna de las anteriores."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. React.\n\nEl Virtual DOM es un concepto de React."
   }
  ]
 },
 "unidad1": {
  "name": "Unidad 1: Selección de arquitecturas y herramientas de programación",
  "questions": [
   {
    "q": "Con JavaScript se pueden realizar diferentes funciones como:",
    "options": [
     "A. Modificar el contenido HTML de una web",
     "B. Cambiar atributos de objetos HTML",
     "C. Modificar el estilo de CSS",
     "D. Todas son correctas"
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Todas son correctas\n\nJavaScript puede modificar el contenido HTML, cambiar los atributos de los elementos y cambiar su estilo CSS."
   },
   {
    "q": "El comando innerHTML es:",
    "options": [
     "A. Permite leer un dato y asignarlo al contenido para modificar un elemento HTML",
     "B. Genera código HTML de forma directa y añade etiquetas",
     "C. Crea un cuadro emergente en el navegador con texto",
     "D. Genera datos en la consola"
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Permite leer un dato y asignarlo al contenido para modificar un elemento HTML\n\ninnerHTML lee y modifica el contenido de un elemento HTML. La B es document.write(), la C es alert() y la D es console.log()."
   },
   {
    "q": "El desarrollo front-end se define como:",
    "options": [
     "A. La creación del diseño visual de la web que requiere del uso de diversos lenguajes de programación y el uso de frameworks",
     "B. Desarrollo de la estructura, scripts y bases de datos, la parte no visible de la web",
     "C. Incluye el diseño y la estructura de la web al completo",
     "D. Requiere del uso de lenguajes de programación como PHP y bases de datos como MySQL"
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. La creación del diseño visual de la web que requiere del uso de diversos lenguajes de programación y el uso de frameworks\n\nEl front-end es la parte visible de la web (HTML, CSS, JS y frameworks). La B y la D describen el back-end."
   },
   {
    "q": "Es un ejemplo de entorno IDE (Integrated Development Environment):",
    "options": [
     "A. Visual Studio Code",
     "B. Brackets",
     "C. Atom",
     "D. Todas son correctas"
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Todas son correctas\n\nVisual Studio Code, Brackets y Atom son entornos de desarrollo integrados."
   },
   {
    "q": "HTML o Hypertext markup language es:",
    "options": [
     "A. El estilo y diseño gráfico de la web",
     "B. Un lenguaje de marcado que define el contenido de una página web",
     "C. Un lenguaje de programación que añade dinamismo a la web",
     "D. Un framework programado con TypeScript"
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Un lenguaje de marcado que define el contenido de una página web\n\nHTML es un lenguaje de marcado que define el contenido. La A es CSS y la C es JavaScript."
   },
   {
    "q": "Indica cuáles son las partes fundamentales del desarrollo web:",
    "options": [
     "A. Front-end",
     "B. Back-end",
     "C. Full stack",
     "D. Front-end y back-end"
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Front-end y back-end\n\nEl desarrollo web se divide en dos grandes bloques: front-end y back-end."
   },
   {
    "q": "La adaptación de la interfaz visual de la página web a diferentes dispositivos (móviles, tablets y ordenadores) se conoce como:",
    "options": [
     "A. Back-end",
     "B. Front-end",
     "C. Responsive web design o diseño responsivo de la web",
     "D. Design-end"
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. Responsive web design o diseño responsivo de la web\n\nEl diseño responsivo adapta la página a los distintos dispositivos."
   },
   {
    "q": "Para programar en JavaScript se pueden aplicar frameworks de JavaScript como son:",
    "options": [
     "A. Angular",
     "B. ReactJS",
     "C. Vue.js",
     "D. Todas son correctas"
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Todas son correctas\n\nAngular, ReactJS y Vue.js son frameworks de JavaScript."
   },
   {
    "q": "Un comando para obtener un mensaje en la consola web desde JavaScript es:",
    "options": [
     "A. Console.log()",
     "B. Document.write()",
     "C. Windows.alert()",
     "D. Alert()"
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Console.log()\n\nconsole.log() escribe el mensaje en la consola. alert() lanza una ventana emergente y document.write() genera HTML."
   },
   {
    "q": "Un lenguaje de programación que da dinamismo a la web y se combina con el código HTML es:",
    "options": [
     "A. CSS",
     "B. HTML",
     "C. JavaScript",
     "D. Ninguno"
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. JavaScript\n\nJavaScript añade dinamismo a la web y se combina con HTML."
   }
  ]
 },
 "unidad2": {
  "name": "Unidad 2: Sintaxis del lenguaje JavaScript",
  "questions": [
   {
    "q": "Las fechas usan el método:",
    "options": [
     "A. Date() o new Date()",
     "B. Fecha()",
     "C. Hours()",
     "D. Ninguna"
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Date() o new Date()\n\nLas fechas se manejan con el objeto Date(), creado con new Date()."
   },
   {
    "q": "Las instrucciones de JavaScript terminan en:",
    "options": [
     "A. Comillas",
     "B. Punto y coma",
     "C. Sin nada",
     "D. Coma"
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Punto y coma\n\nLas instrucciones de JavaScript terminan en punto y coma (;)."
   },
   {
    "q": "Los comentarios se pueden definir en JavaScript como:",
    "options": [
     "A. //Comentario",
     "B. /*Comentario*/",
     "C. A y B son correctas",
     "D. <!--Comentario-->"
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. A y B son correctas\n\n// es de una línea y /* */ de varias. <!-- --> es de HTML."
   },
   {
    "q": "Los datos en JavaScript se clasifican en:",
    "options": [
     "A. String, números, booleanos, arrays y objetos",
     "B. Únicamente cadenas de texto",
     "C. Valor null",
     "D. No hay tipos"
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. String, números, booleanos, arrays y objetos\n\nLos datos son string, números, booleanos, arrays, objetos y el valor null."
   },
   {
    "q": "Un bucle for que se define como:",
    "options": [
     "A. Ejecución de un bloque de código que se ejecuta un número concreto de veces",
     "B. Ejecución de un bloque de código que se ejecuta mientras se cumple la condición",
     "C. Ejecución de un bloque de código 2 veces",
     "D. Ninguna es correcta"
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Ejecución de un bloque de código que se ejecuta un número concreto de veces\n\nEl for repite un número concreto de veces. La B describe el while."
   },
   {
    "q": "Un bucle o loop se define como:",
    "options": [
     "A. Todo código cuya aplicación se repite un número finito o infinito de veces",
     "B. Hay dos tipos de bucles: for y while",
     "C. A y B son correctas",
     "D. Una definición de una condición que ejecuta un código siempre que se cumpla"
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. A y B son correctas\n\nUn bucle repite código un número finito o infinito de veces, y existen dos tipos: for y while."
   },
   {
    "q": "Un condicional se puede definir con los parámetros:",
    "options": [
     "A. If",
     "B. Else",
     "C. Else if",
     "D. Todas"
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Todas\n\nUn condicional se define con if, else, else if y también switch."
   },
   {
    "q": "Un conjunto de elementos organizados entre corchetes [ ] en JavaScript es:",
    "options": [
     "A. Array",
     "B. Objeto",
     "C. String",
     "D. Número"
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Array\n\nLos arrays se definen entre corchetes [ ] o con new Array()."
   },
   {
    "q": "Un objeto en JavaScript es:",
    "options": [
     "A. Una forma de organización de elementos en JS",
     "B. Un valor que no existe",
     "C. Un código definido por el elemento function",
     "D. Ninguna es correcta"
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Una forma de organización de elementos en JS\n\nUn objeto organiza los elementos en atributos y métodos. Un valor que no existe es null y el código definido con function es una función."
   },
   {
    "q": "Una variable en JavaScript se puede definir con la/s etiqueta/s:",
    "options": [
     "A. Var",
     "B. Let",
     "C. Const",
     "D. Todas"
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Todas\n\nLas variables se definen con var, let y const."
   }
  ]
 },
 "unidad3": {
  "name": "Unidad 3: Utilización de objetos predefinidos del lenguaje",
  "questions": [
   {
    "q": "clearInterval() nos permite:",
    "options": [
     "A. Ejecutar setinterval().",
     "B. Parar setinterval().",
     "C. Reiniciar setinterval().",
     "D. Ninguna de las anteriores."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Parar setinterval().\n\nclearInterval() para la ejecución de setInterval()."
   },
   {
    "q": "decodeURIComponent() permite:",
    "options": [
     "A. Codificar números en HTML.",
     "B. Decodificar caracteres especiales en HTML.",
     "C. Decodificar números en HTML.",
     "D. Ninguna de las anteriores."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Decodificar caracteres especiales en HTML.\n\ndecodeURIComponent() decodifica los caracteres especiales que encodeURIComponent() había codificado."
   },
   {
    "q": "Existen una serie de funciones globales en JavaScript como:",
    "options": [
     "A. setl().",
     "B. cedfer().",
     "C. eval().",
     "D. Ninguna de las anteriores."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. eval().\n\neval() es una función global, igual que encodeURI() o decodeURI()."
   },
   {
    "q": "Indica si el objeto es un array:",
    "options": [
     "A. isArray().",
     "B. slice().",
     "C. push().",
     "D. shift()."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. isArray().\n\nArray.isArray() comprueba si un objeto es un array. slice(), push() y shift() son métodos que operan sobre arrays."
   },
   {
    "q": "JavaScript es relativamente sencillo gracias a:",
    "options": [
     "A. Que no recarga el servidor y el objeto Date().",
     "B. Que emplea hojas de estilo.",
     "C. Al empleo de cookies.",
     "D. Ninguna de las anteriores es correcta."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Que no recarga el servidor y el objeto Date().\n\nTrabajar con el tiempo es sencillo y eficaz gracias a que no recarga el servidor y al objeto Date()."
   },
   {
    "q": "La fecha se muestra en formato:",
    "options": [
     "A. UTP.",
     "B. UTC.",
     "C. DD/MM/YYYY.",
     "D. DD/MM/YY."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. DD/MM/YYYY.\n\nLa fecha se muestra en formato DD/MM/YYYY."
   },
   {
    "q": "La recursividad se define como:",
    "options": [
     "A. Función que recurre continuamente a ella misma hasta obtener una solución.",
     "B. Elementos que se definen e interactúan en la función.",
     "C. Almacenamiento de información generada por la navegación en una página web cuyas funciones consisten en recordar el acceso a una página web y la evaluación de los hábitos de navegación.",
     "D. Adquisición de la actividad en la web de forma diferente a las cookies."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Función que recurre continuamente a ella misma hasta obtener una solución.\n\nUna función recursiva se llama a sí misma hasta obtener una solución."
   },
   {
    "q": "Las cookies se definen como:",
    "options": [
     "A. Función que recurre continuamente a ella misma hasta obtener una solución.",
     "B. Elementos que se definen e interactúan en la función.",
     "C. Almacenamiento de información generada por la navegación en una página web cuyas funciones consisten en recordar el acceso a una página web y la evaluación de los hábitos de navegación.",
     "D. Adquisición de la actividad en la web de forma diferente a las cookies."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. Almacenamiento de información generada por la navegación en una página web cuyas funciones consisten en recordar el acceso a una página web y la evaluación de los hábitos de navegación.\n\nUna cookie almacena información generada por la navegación en una página web."
   },
   {
    "q": "Las funciones principales de las cookies son:",
    "options": [
     "A. Acceso y hábitos de navegación.",
     "B. Acceso y seguridad.",
     "C. Recopilación de información y seguridad.",
     "D. Acceso y seguridad."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Acceso y hábitos de navegación.\n\nLas cookies sirven para recordar el acceso a una página web y evaluar los hábitos de navegación."
   },
   {
    "q": "Pop() nos permite:",
    "options": [
     "A. Añade un elemento al final del array.",
     "B. Elimina el primer elemento del array.",
     "C. Ordena los elementos del array.",
     "D. Ninguno de los anteriores."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Ninguno de los anteriores.\n\npop() elimina el último elemento del array. La A es push() y la B es shift()."
   }
  ]
 },
 "unidad4": {
  "name": "Unidad 4: El DOM y el BOM",
  "questions": [
   {
    "q": "Appendchild() nos permite:",
    "options": [
     "A. Crear nodo tipo Element.",
     "B. Crear nodo tipo Text.",
     "C. Asociar nodos Element y Text.",
     "D. Ninguna de las anteriores."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. Asociar nodos Element y Text.\n\nappendChild() asocia nodos Element y Text. Los nodos se crean con createElement() y createTextNode()."
   },
   {
    "q": "Atributos de las etiquetas asociados a un valor:",
    "options": [
     "A. Attr.",
     "B. Atr.",
     "C. Atri.",
     "D. Attri."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Attr.\n\nEl nodo de atributos del DOM es Attr."
   },
   {
    "q": "DOM hace referencia a",
    "options": [
     "A. Development Of Model.",
     "B. Development Object Model",
     "C. Document Of Model.",
     "D. Document Object Model"
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Document Object Model\n\nDOM es Document Object Model."
   },
   {
    "q": "Es un elemento del BOM:",
    "options": [
     "A. Dimensión de la ventana del navegador.",
     "B. Propiedades de la página y la pantalla de usuario.",
     "C. Gestión de cookies.",
     "D. Todas las anteriores son correctas."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Todas las anteriores son correctas.\n\nEl BOM incluye la dimensión de la ventana, la información del navegador, las propiedades de página y pantalla, y la gestión de cookies."
   },
   {
    "q": "Hace referencia al objeto que se representa en el navegador:",
    "options": [
     "A. Bom.",
     "B. Dom.",
     "C. Nodo.",
     "D. CDR."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Bom.\n\nEl BOM (Browser Object Model) hace referencia al objeto que se representa en el navegador."
   },
   {
    "q": "Método para capturar eventos:",
    "options": [
     "A. Document.onclick.",
     "B. Document.funcionclick.",
     "C. Document.inclick.",
     "D. Ninguna de las anteriores."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Document.onclick.\n\ndocument.onclick captura el evento de clic. Existen otros como onfocus, onchange o onload."
   },
   {
    "q": "Nodo de cada etiqueta. Pueden tener atributos y otros nodos:",
    "options": [
     "A. Element.",
     "B. Browser.",
     "C. Location.",
     "D. Ninguna de las anteriores."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Element.\n\nElement es el nodo de cada etiqueta."
   },
   {
    "q": "Objeto navigator permite:",
    "options": [
     "A. Permite manejar un navegador.",
     "B. Permite obtener información sobre el navegador.",
     "C. Eliminar las cookies del navegador.",
     "D. Ninguno de los anteriores."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Permite obtener información sobre el navegador.\n\nEl objeto navigator sirve para obtener información sobre el navegador."
   },
   {
    "q": "Para eliminar un nodo podemos emplear:",
    "options": [
     "A. Eliminatechild().",
     "B. Ridchild()",
     "C. removechild().",
     "D. Ninguno de los anteriores."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. removechild().\n\nremoveChild() se invoca desde el nodo padre indicando el nodo que se quiere borrar."
   },
   {
    "q": "resizeTo(x, y), permite:",
    "options": [
     "A. Redimensiona la ventana hasta que aumenta o disminuye su ancho y altura el número de valores definido por x e y. Se puede redimensionar para ampliar (valores positivos) o reducir (valores negativos) su tamaño.",
     "B. redimensiona la ventana hasta que su ancho es igual a x y su alto igual a y. No hay valores negativos.",
     "C. Mueve la ventana hasta la posición indicada.",
     "D. Ninguna de las anteriores."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. redimensiona la ventana hasta que su ancho es igual a x y su alto igual a y. No hay valores negativos.\n\nresizeTo() fija el ancho en x y el alto en y. La A describe resizeBy() y la C describe moveTo()."
   }
  ]
 },
 "unidad5": {
  "name": "Unidad 5: Mecanismos de comunicación asíncrona",
  "questions": [
   {
    "q": "AJAX es empleado por:",
    "options": [
     "A. JavaScript para la comunicación asíncrona con el servidor.",
     "B. XML como hoja de estilo.",
     "C. HTML para la comunicación entre servidores.",
     "D. W3C para la creación de estándares CSS."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. JavaScript para la comunicación asíncrona con el servidor.\n\nAJAX es la forma de JavaScript para la comunicación asíncrona con el servidor."
   },
   {
    "q": "AJAX son las siglas de:",
    "options": [
     "A. Asynchronous Java and XSLT.",
     "B. Asynchronous JavaScript and XSLT.",
     "C. Asynchronous JavaScript and XML.",
     "D. Ninguna de las anteriores."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. Asynchronous JavaScript and XML.\n\nAJAX es Asynchronous JavaScript and XML."
   },
   {
    "q": "AJAX suele acompañarse de:",
    "options": [
     "A. XPath.",
     "B. JQuery.",
     "C. Un archivo XMLH.",
     "D. Ninguna de las anteriores."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. JQuery.\n\nEs habitual combinar AJAX con jQuery, que incluye las funciones load(), get() y post()."
   },
   {
    "q": "Característica común entre JSON y XML.",
    "options": [
     "A. Autodescriptivo.",
     "B. Jerárquico.",
     "C. XMLHttpRequest.",
     "D. Todas de las anteriores son correctas."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Todas de las anteriores son correctas.\n\nEl temario lista como similitudes entre JSON y XML ser autodescriptivos, jerárquicos y el uso de XMLHttpRequest."
   },
   {
    "q": "En AJAX, DOM permite:",
    "options": [
     "A. La interacción y manipulación dinámica de la presentación.",
     "B. Crear una presentación basada en estándares.",
     "C. El intercambio y la manipulación de información.",
     "D. Ninguna de las anteriores."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. La interacción y manipulación dinámica de la presentación.\n\nEn AJAX el DOM permite la interacción y manipulación dinámica de la presentación."
   },
   {
    "q": "En JQuery $(\"p\"); permite:",
    "options": [
     "A. Permite manejar contenido.",
     "B. Permite obtener información de un contenido.",
     "C. Seleccionar contenido.",
     "D. Añadir contenido."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. Seleccionar contenido.\n\n$(\"p\") es un selector de jQuery y selecciona los elementos <p>."
   },
   {
    "q": "Esta función de JQuery permite enviar y cargar datos desde una URL externa de forma asíncrona con AJAX.",
    "options": [
     "A. xampp().",
     "B. send().",
     "C. onready().",
     "D. post()."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. post().\n\nLa función post() envía y carga datos desde una URL externa de forma asíncrona."
   },
   {
    "q": "JSON es:",
    "options": [
     "A. Una alternativa a XML.",
     "B. Un formato de texto para el intercambio de datos.",
     "C. Un formato de texto de JavaScript.",
     "D. Todas las anteriores son correctas."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Todas las anteriores son correctas.\n\nJSON es una alternativa a XML y un formato de texto de JavaScript para el intercambio de datos."
   },
   {
    "q": "JSON son las siglas de:",
    "options": [
     "A. Junction set object Note.",
     "B. Jects object Notation.",
     "C. Ejection seat object Note.",
     "D. Ninguna de las anteriores."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Ninguna de las anteriores.\n\nJSON es JavaScript Object Notation. Ninguna de las opciones lo escribe correctamente."
   },
   {
    "q": "XML son las siglas de:",
    "options": [
     "A. Extensible Markup Language",
     "B. Extensible Mark Law.",
     "C. Extensible Mark lawful.",
     "D. Todas las anteriores son incorrectas."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Extensible Markup Language\n\nXML es Extensible Markup Language."
   }
  ]
 },
 "unidad6": {
  "name": "Unidad 6: ReactJS: un framework de JavaScript",
  "questions": [
   {
    "q": "El estado o state es:",
    "options": [
     "A. Una librería de JavaScript.",
     "B. Un formato de texto para el intercambio de datos.",
     "C. Es la información local registrada controlada por el componente exclusivamente, no puede accederse por otros componentes.",
     "D. Todas las anteriores son correctas."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. Es la información local registrada controlada por el componente exclusivamente, no puede accederse por otros componentes.\n\nEl state es información local controlada exclusivamente por el componente."
   },
   {
    "q": "JSX son las siglas de:",
    "options": [
     "A. JavaScript Syntacsis eXtension.",
     "B. Java Syntax eXtension",
     "C. JavaScript Syntaxis eXtension",
     "D. Todas las anteriores son incorrectas."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Todas las anteriores son incorrectas.\n\nJSX es JavaScript Syntax eXtension (o JavaScript XML). Todas las opciones tienen errores."
   },
   {
    "q": "JSX:",
    "options": [
     "A. Crea elementos React mediante el manejo de eventos.",
     "B. No permite la valoración de datos.",
     "C. No posee mensajes de error.",
     "D. Solo la primera y segunda son correctas."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Crea elementos React mediante el manejo de eventos.\n\nJSX crea elementos React mediante el manejo de eventos y permite valorar el estado de los componentes."
   },
   {
    "q": "La sintaxis de componentes en React posee normas:",
    "options": [
     "A. Nombre con la primera letra en minúscula.",
     "B. Compilar con el método React.createElement().",
     "C. Etiquetas en mayúscula son etiquetas del DOM.",
     "D. Todas de las anteriores son correctas."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Compilar con el método React.createElement().\n\nLos componentes se compilan con React.createElement(). El nombre empieza en mayúscula y las etiquetas en minúscula son del DOM."
   },
   {
    "q": "Los parámetros que intercambian un componente principal con un componente subordinado son:",
    "options": [
     "A. Props.",
     "B. State.",
     "C. Info.",
     "D. Post."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Props.\n\nLas props son los parámetros que intercambian el componente principal y el subordinado."
   },
   {
    "q": "Los Presentational component son:",
    "options": [
     "A. Componentes que contiene un estado.",
     "B. Componente que no contienen estado.",
     "C. Componentes que se encargan de que la aplicación funcione.",
     "D. Ninguna de las anteriores."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Ninguna de las anteriores.\n\nLos presentational component son los componentes visuales. Ninguna de las opciones lo describe tal cual."
   },
   {
    "q": "React es para JavaScript:",
    "options": [
     "A. Una librería.",
     "B. Una hoja de estilo.",
     "C. Un programa de compilación.",
     "D. Ninguna de las anteriores."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Una librería.\n\nReact es una librería de JavaScript para construir interfaces de usuario."
   },
   {
    "q": "React nos permite:",
    "options": [
     "A. Crear aplicaciones.",
     "B. Depurar código.",
     "C. Ejecutar diagnósticos en nuestro equipo.",
     "D. Ninguna de las anteriores."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Crear aplicaciones.\n\nReact permite crear aplicaciones web con una arquitectura de componentes."
   },
   {
    "q": "Un componente React es un elemento de software visual:",
    "options": [
     "A. Esta afirmación es cierta.",
     "B. Esta afirmación es falsa.",
     "C. Esta afirmación es falsa, pues posee su propia lógica de uso.",
     "D. Esta afirmación es falsa, solo será verdadera si se combina React Native."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Esta afirmación es cierta.\n\nUn componente React es un elemento de software visual con propiedades y su propia lógica de uso."
   },
   {
    "q": "Virtual DOM es un concepto de:",
    "options": [
     "A. JavaScript.",
     "B. React.",
     "C. C++.",
     "D. Ninguna de las anteriores."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. React.\n\nEl Virtual DOM es un concepto de React."
   }
  ]
 },
 "extras": {
  "name": "Extras",
  "questions": [
   {
    "q": "¿Qué framework fue creado por Google y se programa con TypeScript?",
    "options": [
     "A. ReactJS",
     "B. Angular",
     "C. Vue.js",
     "D. jQuery"
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Angular\n\nAngular lo creó Google. En sus inicios se llamó AngularJS y hoy se programa con TypeScript, un conjunto de JavaScript que utiliza el patrón reactivo RxJS."
   },
   {
    "q": "Un framework que usa DOM virtual, igual que ReactJS, y es más sencillo de aprender que Angular:",
    "options": [
     "A. Angular",
     "B. Vue.js",
     "C. Node.js",
     "D. Brackets"
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Vue.js\n\nVue.js es más rápido y sencillo que Angular, y utiliza un DOM virtual igual que ReactJS."
   },
   {
    "q": "¿Qué versión de ECMAScript incorporó las constantes, los parámetros por defecto y las promesas?",
    "options": [
     "A. Versión 3",
     "B. Versión 5",
     "C. Versión 6 (2015)",
     "D. Versión 4"
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. Versión 6 (2015)\n\nLa versión 6, de 2015, incorpora constantes, parámetros por defecto y el concepto de promesas."
   },
   {
    "q": "¿En qué año JavaScript se convierte en estándar y pasa a llamarse ECMAScript?",
    "options": [
     "A. 1995",
     "B. 1997",
     "C. 1999",
     "D. 2004"
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. 1997\n\nJavaScript nace en 1995 (versión 1.1) y en 1997 se convierte en estándar con el nombre de ECMAScript."
   },
   {
    "q": "En una estructura switch, ¿qué elemento se añade entre casos para no seguir ejecutando los siguientes?",
    "options": [
     "A. continue",
     "B. stop",
     "C. break",
     "D. else"
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. break\n\nEn el switch se especifican los casos (case) y entre ellos se añade break."
   },
   {
    "q": "¿Qué método convierte un número en cadena de texto?",
    "options": [
     "A. toNumber()",
     "B. toString()",
     "C. parseString()",
     "D. toText()"
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. toString()\n\nLos números se pueden convertir a cadenas de caracteres con el método toString()."
   },
   {
    "q": "¿Qué método guarda información en el almacenamiento local de HTML5?",
    "options": [
     "A. localStorage.getItem()",
     "B. localStorage.setItem(clave, valor)",
     "C. document.cookie",
     "D. localStorage.saveItem()"
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. localStorage.setItem(clave, valor)\n\nsetItem(clave, valor) guarda la información y getItem(clave) la recupera."
   },
   {
    "q": "¿Por qué localStorage sustituye a las cookies?",
    "options": [
     "A. Porque es más antiguo",
     "B. Porque evita sobrecargar al servidor con envíos y recepciones constantes",
     "C. Porque guarda contraseñas cifradas",
     "D. Porque caduca antes"
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Porque evita sobrecargar al servidor con envíos y recepciones constantes\n\nLas cookies viajan al servidor en cada petición. El almacenamiento local evita ese envío y recepción constantes."
   },
   {
    "q": "¿Qué método se recomienda para codificar el valor de una cookie, ya que se envía en la cabecera HTTP?",
    "options": [
     "A. eval()",
     "B. toString()",
     "C. encodeURIComponent()",
     "D. setItem()"
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. encodeURIComponent()\n\nEl valor de la cookie debe estar bien codificado, por eso se recomiendan encodeURIComponent() y decodeURIComponent()."
   },
   {
    "q": "¿Con cuál de estas formas se crea una función en JavaScript?",
    "options": [
     "A. function nombre(a, b) { }",
     "B. const nombre = new Function(\"a\", \"b\", \"...\")",
     "C. A y B son correctas",
     "D. Ninguna"
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. A y B son correctas\n\nLas funciones se pueden crear con la palabra reservada function o con el constructor new Function()."
   },
   {
    "q": "¿Qué método de history carga la página anterior?",
    "options": [
     "A. history.next()",
     "B. history.back()",
     "C. history.previous()",
     "D. history.forward()"
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. history.back()\n\nhistory.back() carga la página anterior y history.forward() la siguiente."
   },
   {
    "q": "¿Qué objeto del BOM representa la URL de la página?",
    "options": [
     "A. window",
     "B. navigator",
     "C. location",
     "D. history"
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. location\n\nEl objeto location representa la URL de la página HTML y ofrece propiedades para manejarla."
   },
   {
    "q": "¿Qué propiedad de un elemento de formulario permite leer o modificar lo que escribe el usuario?",
    "options": [
     "A. type",
     "B. value",
     "C. name",
     "D. text"
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. value\n\nvalue permite leer y modificar la información escrita por el usuario o el texto del botón."
   },
   {
    "q": "En una expresión regular, ¿qué significa el cuantificador +?",
    "options": [
     "A. 0 o 1",
     "B. 0 o más",
     "C. 1 o más",
     "D. Exactamente 3"
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. 1 o más\n\nEl + indica una o más repeticiones. El * es 0 o más y el ? es 0 o 1."
   },
   {
    "q": "En una expresión regular, \\d representa:",
    "options": [
     "A. Una palabra",
     "B. Un espacio",
     "C. Un dígito",
     "D. Un salto de línea"
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. Un dígito\n\n\\d es un dígito. \\w es una palabra y \\s es un espacio."
   },
   {
    "q": "¿Qué indican ^ y $ en una expresión regular?",
    "options": [
     "A. Mayúsculas y minúsculas",
     "B. Comienzo y fin de cadena",
     "C. Cualquier carácter",
     "D. Negación"
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Comienzo y fin de cadena\n\n^ marca el comienzo de la cadena y $ el fin."
   },
   {
    "q": "¿Para qué sirven los Web Workers?",
    "options": [
     "A. Para dar estilo a la página",
     "B. Para validar formularios",
     "C. Para ejecutar código en segundo plano en un contexto distinto al de la ventana actual",
     "D. Para crear cookies"
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. Para ejecutar código en segundo plano en un contexto distinto al de la ventana actual\n\nLos web workers permiten ejecutar código en segundo plano dentro de un contexto global distinto al de la ventana actual."
   },
   {
    "q": "¿Qué tres documentos forman un servidor JSON?",
    "options": [
     "A. index.html, style.css, app.js",
     "B. db.json, package.json y package-lock.json",
     "C. data.xml, config.json, server.js",
     "D. db.sql, package.json, main.js"
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. db.json, package.json y package-lock.json\n\nUn servidor JSON se forma con db.json (base de datos), package.json y package-lock.json."
   },
   {
    "q": "¿Qué hay que instalar para poder trabajar con React y crear un servidor?",
    "options": [
     "A. Angular",
     "B. jQuery",
     "C. NodeJs",
     "D. PHP"
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. NodeJs\n\nPara usar React se instala NodeJs, que permite crear el servidor sobre el que trabajar."
   },
   {
    "q": "¿Qué método muestra la estructura visual de un componente de React?",
    "options": [
     "A. print()",
     "B. render()",
     "C. show()",
     "D. draw()"
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. render()\n\nLa estructura visual de la aplicación se muestra con el método render()."
   }
  ]
 },
 "extras2": {
  "name": "Extras 2",
  "questions": [
   {
    "q": "¿Cómo se enlaza un archivo JavaScript externo desde un HTML?",
    "options": [
     "A. <js src=\"archivo.js\"></js>",
     "B. <script src=\"archivo.js\"></script>",
     "C. <import src=\"archivo.js\">",
     "D. <link href=\"archivo.js\">"
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. <script src=\"archivo.js\"></script>\n\nEl archivo .js se indexa en el HTML con las etiquetas <script></script>, tanto en el <head> como en el <body>, usando el atributo src."
   },
   {
    "q": "¿Cuál es un ejemplo de IDE online para programar en JavaScript?",
    "options": [
     "A. Visual Studio Code",
     "B. Coding Ground de Tutorialspoint",
     "C. Brackets",
     "D. Notepad++"
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Coding Ground de Tutorialspoint\n\nCoding Ground es un IDE online. Visual Studio Code, Notepad++ y Brackets son editores que se instalan en el equipo."
   },
   {
    "q": "El método document.write() permite:",
    "options": [
     "A. Generar código HTML directamente y añadir etiquetas con JavaScript",
     "B. Mostrar un cuadro emergente",
     "C. Leer el contenido de un elemento",
     "D. Escribir un mensaje en la consola"
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Generar código HTML directamente y añadir etiquetas con JavaScript\n\ndocument.write() genera código HTML directamente. La consola es console.log(), el cuadro emergente es alert() y leer contenido es innerHTML."
   },
   {
    "q": "¿Qué separador se usa para los decimales en JavaScript?",
    "options": [
     "A. El punto y coma",
     "B. El punto",
     "C. La coma",
     "D. Los dos puntos"
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. El punto\n\nEn JavaScript los decimales usan el punto como separador."
   },
   {
    "q": "En JavaScript, el símbolo = es:",
    "options": [
     "A. El operador de suma",
     "B. El operador de asignación",
     "C. El operador de comparación",
     "D. El operador de negación"
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. El operador de asignación\n\nEl símbolo igual (=) es el operador de asignación."
   },
   {
    "q": "¿Qué hace setTimeout(función, milisegundos)?",
    "options": [
     "A. Ejecuta una función definida en el tiempo especificado en milisegundos",
     "B. Para la ejecución de un intervalo",
     "C. Devuelve la hora actual",
     "D. Ejecuta una función de forma periódica"
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Ejecuta una función definida en el tiempo especificado en milisegundos\n\nsetTimeout ejecuta una función en el tiempo indicado y devuelve un identificador del proceso. La ejecución periódica es setInterval."
   },
   {
    "q": "¿Qué diferencia a setInterval() de setTimeout()?",
    "options": [
     "A. setInterval ejecuta la función de forma periódica",
     "B. No hay ninguna diferencia",
     "C. setInterval no necesita milisegundos",
     "D. setInterval se ejecuta una sola vez"
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. setInterval ejecuta la función de forma periódica\n\nsetInterval ejecuta una función de forma periódica en el tiempo introducido en milisegundos."
   },
   {
    "q": "¿Qué método de objetos y arrays filtra los datos?",
    "options": [
     "A. .split()",
     "B. .find()",
     "C. .filter()",
     "D. .sort()"
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. .filter()\n\n.filter() filtra los datos y .find() permite buscar información dentro de ellos."
   },
   {
    "q": "¿Cuál es la forma más rápida y más utilizada de crear un objeto?",
    "options": [
     "A. Con new Object() y asignando atributos uno a uno",
     "B. Con new Function()",
     "C. Con un array",
     "D. Creando un objeto estructurado con llaves { }"
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Creando un objeto estructurado con llaves { }\n\nEl objeto estructurado, con llaves, es la opción más rápida y más utilizada. new Object() es más lenta y menos eficaz."
   },
   {
    "q": "Un constructor es:",
    "options": [
     "A. Una función global",
     "B. Un tipo de bucle",
     "C. Un método de los arrays",
     "D. El código que se ejecuta al crear un objeto"
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. El código que se ejecuta al crear un objeto\n\nUn constructor es el código que se ejecuta al crear un objeto."
   },
   {
    "q": "¿Qué devuelve document.querySelector()?",
    "options": [
     "A. Un array de nodos de texto",
     "B. Solo el último elemento",
     "C. Todos los elementos que concuerdan con el selector",
     "D. Solo el primer elemento que concuerda con el selector"
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Solo el primer elemento que concuerda con el selector\n\nquerySelector() devuelve solo el primer elemento que concuerda. Para obtener todos se usa querySelectorAll()."
   },
   {
    "q": "¿Qué método se usa para obtener todos los elementos que concuerdan con un selector?",
    "options": [
     "A. querySelector()",
     "B. getElementById()",
     "C. createElement()",
     "D. querySelectorAll()"
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. querySelectorAll()\n\nquerySelectorAll() devuelve todos los elementos que concuerdan con el selector."
   },
   {
    "q": "¿Qué método crea un nodo de tipo Element?",
    "options": [
     "A. appendChild()",
     "B. removeChild()",
     "C. createElement()",
     "D. createTextNode()"
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. createElement()\n\ncreateElement() crea un nodo Element, createTextNode() crea un nodo Text y appendChild() los asocia."
   },
   {
    "q": "¿Qué propiedad de location indica el protocolo usado (http, https o file)?",
    "options": [
     "A. window.location.href",
     "B. window.location.pathname",
     "C. window.location.protocol",
     "D. window.location.hostname"
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. window.location.protocol\n\nprotocol indica el protocolo. href es la URL, hostname es el dominio y pathname es el path y el fichero."
   },
   {
    "q": "¿Qué propiedad de location indica el dominio de la página web?",
    "options": [
     "A. window.location.hostname",
     "B. window.location.assign",
     "C. window.location.href",
     "D. window.location.protocol"
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. window.location.hostname\n\nhostname indica el dominio. assign carga una nueva página web."
   },
   {
    "q": "¿Qué hace el método window.moveTo(x, y)?",
    "options": [
     "A. Carga la página anterior",
     "B. Mueve la ventana hasta la esquina superior izquierda en la posición (x, y) de la pantalla",
     "C. Cierra la ventana",
     "D. Redimensiona la ventana"
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Mueve la ventana hasta la esquina superior izquierda en la posición (x, y) de la pantalla\n\nmoveTo mueve la ventana a la posición (x, y). Redimensionar es resizeTo o resizeBy."
   },
   {
    "q": "Al validar un campo de texto, ¿qué comprobación forma parte de la expresión?",
    "options": [
     "A. Que esté siempre en mayúsculas",
     "B. Que el valor no sea null",
     "C. Que tenga más de 100 caracteres",
     "D. Que contenga solo números"
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Que el valor no sea null\n\nSe comprueba que no sea null, que su longitud sea superior a 0 y, con una expresión regular, que no sean solo espacios en blanco."
   },
   {
    "q": "En una petición AJAX con XMLHttpRequest, ¿qué condición indica que la respuesta ha llegado correctamente?",
    "options": [
     "A. readyState == 4 y status == 200",
     "B. readyState == 2 y status == 100",
     "C. readyState == 0 y status == 404",
     "D. readyState == 1 y status == 500"
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. readyState == 4 y status == 200\n\nLa respuesta es correcta cuando readyState vale 4 (petición terminada) y status vale 200 (OK)."
   },
   {
    "q": "¿Para qué sirve xmlhttp.open() en una petición AJAX?",
    "options": [
     "A. Para cerrar la conexión",
     "B. Para crear el objeto XMLHttpRequest",
     "C. Para llamar a la página o servicio donde se reciben los datos",
     "D. Para enviar la petición"
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. Para llamar a la página o servicio donde se reciben los datos\n\nopen() indica la página o servicio donde se reciben los datos, send() envía la petición y new XMLHttpRequest() crea el objeto."
   },
   {
    "q": "XML es un metalenguaje basado en:",
    "options": [
     "A. SGML",
     "B. PHP",
     "C. JSON",
     "D. CSS"
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. SGML\n\nXML es un metalenguaje de formato de texto simple y flexible basado en SGML, un lenguaje de marcado estándar (ISO 8879)."
   },
   {
    "q": "¿Qué tres funciones de jQuery integran AJAX?",
    "options": [
     "A. load(), get() y post()",
     "B. alert(), prompt() y confirm()",
     "C. find(), filter() y map()",
     "D. open(), send() y close()"
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. load(), get() y post()\n\nAJAX se integra con jQuery mediante load(), get() y post()."
   },
   {
    "q": "¿Qué comando crea una aplicación React con npx?",
    "options": [
     "A. npx install react nombre",
     "B. npx new react nombre",
     "C. npx start-react nombre",
     "D. npx create-react-app nombre"
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. npx create-react-app nombre\n\nLa aplicación se crea con npx create-react-app [nombre]. También se puede con npm init react-app o yarn create react-app."
   },
   {
    "q": "Un componente stateless es:",
    "options": [
     "A. El componente que contiene un estado",
     "B. El que solo se usa con React Native",
     "C. El que se encarga de la lógica de la aplicación",
     "D. El componente que no contiene estado"
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. El componente que no contiene estado\n\nStateful es el que contiene estado y stateless el que no lo contiene."
   },
   {
    "q": "Los container component son:",
    "options": [
     "A. Los componentes visuales",
     "B. Los que no tienen props",
     "C. Los que solo contienen etiquetas del DOM",
     "D. Los que se encargan de que la aplicación funcione"
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Los que se encargan de que la aplicación funcione\n\nLos container component se encargan de que la aplicación funcione. Los presentational component son los visuales."
   },
   {
    "q": "¿Qué característica tiene React?",
    "options": [
     "A. Programación basada en componentes",
     "B. Programación declarativa",
     "C. Es una librería de JavaScript para crear interfaces de usuario",
     "D. Todas son correctas"
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Todas son correctas\n\nReact es una librería de JavaScript para crear interfaces de usuario, con programación declarativa y basada en componentes."
   }
  ]
 }
};
