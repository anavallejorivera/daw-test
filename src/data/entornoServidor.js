// Preguntas de "Desarrollo web en entorno servidor" (unidades U1-U10 + prueba semestral).
// Formato igual que el resto de asignaturas: { q, options, correct, explanation, image? }.
// Las opciones se prefijan automáticamente con "A. ", "B. "... y la explicación se
// genera como "La respuesta correcta es la X. <texto>" + el motivo.

const L = ["A", "B", "C", "D"];

const Q = (q, opts, correct, why, image) => {
  const item = {
    q,
    options: opts.map((o, i) => `${L[i]}. ${o}`),
    correct,
    explanation: `La respuesta correcta es la ${L[correct]}. ${opts[correct]}\n\n${why}`,
  };
  if (image) item.image = image;
  return item;
};

// ---------------------------------------------------------------- U1
const u1 = [
  Q("¿Qué es un framework?", [
    "Una plataforma creada para el desarrollo de aplicaciones, incluyendo librerías y metodologías.",
    "Un tipo de malware que secuestra de alguna manera la configuración del navegador pudiendo mostrar publicidad.",
    "Conjunto de reglas que establece la comunicación entre dos sistemas diferentes.",
    "Ninguna de las anteriores es correcta.",
  ], 0, "Un framework es una plataforma para desarrollar aplicaciones que incluye librerías y metodologías. La opción B describe un malware y la C define un protocolo."),
  Q("Common Gateway Interface:", [
    "Permite ejecutar código en un servidor web.",
    "Es un protocolo de HTTPS.",
    "Hace referencia a la arquitectura de tres capas.",
    "Todas las anteriores son incorrectas, CGI es un concepto matemático.",
  ], 0, "CGI es una de las formas de ejecutar código en un servidor web: la solicitud del cliente se transfiere a un ejecutable en el servidor, donde se genera la salida y el servidor se la envía al cliente."),
  Q("Django:", [
    "Es un framework.",
    "Es un IDE.",
    "Es un protocolo.",
    "Es un tipo de servidor.",
  ], 0, "Django es un framework basado en Python que sigue el modelo MVT."),
  Q("Eclipse PDT es:", [
    "La versión de Eclipse para HTML.",
    "La versión de Eclipse para Apdana.",
    "La versión de Eclipse para XAMPP.",
    "Ninguna de las anteriores es correcta.",
  ], 3, "Eclipse PDT es la versión de Eclipse para PHP, y esa opción no aparece entre las respuestas."),
  Q("En el sistema de tres capas la capa de apertura:", [
    "Hace referencia al cliente o navegador.",
    "Hace referencia al servidor web.",
    "Hace referencia al servidor BD.",
    "Ninguna de las anteriores, no existe esa capa.",
  ], 3, "Las tres capas son presentación, negocio y datos. No existe ninguna «capa de apertura»."),
  Q("En un servidor web en un modelo cliente-servidor suele tener como intermediario:", [
    "Un navegador.",
    "Un buscador.",
    "No posee intermediarios.",
    "Posee intermediarios, pero ninguno de los anteriores.",
  ], 0, "Según la retroalimentación del test, la respuesta dada por buena es «Un navegador»: en un servidor web los clientes son, en la mayoría de casos, los navegadores, que realizan las solicitudes en nombre del usuario."),
  Q("La arquitectura en tres partes se basa en las capas de:", [
    "Presentación, negocio y cliente.",
    "Apertura, negocio y cliente.",
    "Apertura, cierre y cliente.",
    "Ninguna de las anteriores.",
  ], 3, "La arquitectura a tres capas se compone de presentación, negocio y datos. Ninguna de las opciones lo recoge, porque «cliente» no es una capa."),
  Q("La generación dinámica de una página web se basa, principalmente en el empleo de:", [
    "HTML.",
    "XML.",
    "PHP.",
    "HTTP.",
  ], 2, "Con solo HTML la página es estática. Para generarla en función de la solicitud del cliente se usa un lenguaje de programación en el servidor, como PHP."),
  Q("La versión segura de HTTP es:", [
    "HTTPM.",
    "HTTPS.",
    "HTTPN.",
    "HTTPC.",
  ], 1, "El protocolo seguro para la comunicación entre clientes y servidores web es HTTPS."),
  Q("Servlets permite:", [
    "Permite ejecutar código en un servidor web.",
    "Es un protocolo de HTTPS.",
    "Hace referencia a la arquitectura de tres capas.",
    "Todas las anteriores son incorrectas.",
  ], 0, "Los servlets de Java son objetos que reciben una solicitud y generan una respuesta. Permiten ejecutar código en un servidor web y requieren un contenedor web."),
];

// ---------------------------------------------------------------- U2
const u2 = [
  Q("El operador “===!” Hace referencia a:", [
    "Elementos idénticos.",
    "Elementos no idénticos.",
    "Elementos iguales y relacionados.",
    "Ninguna de las anteriores, no existe ese operador.",
  ], 3, "Los operadores reales son === (idéntico) y !== (no idéntico). «===!» no existe."),
  Q("En PHP las excepciones aparecieron en:", [
    "PHP 4.",
    "PHP 5.",
    "PHP 6.",
    "PHP 7.",
  ], 1, "En PHP 5 se introdujo el sistema de excepciones con try, catch y finally. En PHP 7 aparecieron las excepciones de clase."),
  Q("En PHP los comentarios:", [
    "No existen.",
    "Existe solo un tipo.",
    "Existen dos tipos.",
    "Existen dos tipos, marcados con /* y */ o // y $ .",
  ], 2, "Hay comentarios de bloque (/* ... */) y de línea (// o #). La opción D es falsa porque $ no marca comentarios."),
  Q("error_reporting() es:", [
    "Una función que permite cambiar el valor de la directiva error_reporting en tiempo de ejecución.",
    "La devolución recibida al intentar cambiar el valor de la directiva error_reporting en tiempo de ejecución.",
    "Una función que devuelve TRUE si el valor de la directiva error_reporting posee datos booleanos.",
    "Ninguna de las anteriores es correcta.",
  ], 0, "error_reporting() es una función de PHP que cambia, en tiempo de ejecución, la directiva error_reporting de php.ini."),
  Q("La función predefinida isset($var):", [
    "Devuelve TRUE si $var es NULL, y FALSE en otro caso.",
    "Devuelve TRUE si $var ya ha sido declarada y no tiene valor NULL, FALSE en otro caso.",
    "Elimina la variable, dejará de estar como inicializada.",
    "Devuelve TRUE si $var no ha sido inicializada o su valor es FALSE, devolverá FALSE en cualquier otro caso.",
  ], 1, "isset() comprueba que la variable exista y no sea NULL. La opción C describe unset()."),
  Q("La sintaxis de PHP es muy similar a:", [
    "Java y C.",
    "HTML y XML.",
    "IDE y XML.",
    "Ninguna de las anteriores.",
  ], 0, "PHP tiene una sintaxis muy similar a Java y C, pero más sencilla."),
  Q("Las constantes se definen con:", [
    "cons()",
    "define()",
    "boolean()",
    "Ninguna de las anteriores es correcta.",
  ], 1, "Las constantes se declaran con la función define(), indicando el nombre y el valor: define(\"CONSTANTE\", 50);"),
  Q("Los datos resource:", [
    "Son un tipo de dato especial utilizado para representar funciones de callback.",
    "Se utilizan para representar recursos externos, como, por ejemplo, una conexión a una base de datos.",
    "Son un tipo de dato basado en objetos.",
    "Se utilizan para representar una variable que no ha sido inicializada.",
  ], 1, "El tipo resource representa recursos externos, como una conexión a una base de datos. Las funciones de callback son el tipo callable."),
  Q("Para abrir un bloque en PHP se emplea la etiqueta:", [
    "<¿?php",
    "<¿php",
    "<¡!php",
    "<?php",
  ], 3, "Los bloques PHP se abren con <?php y se cierran con ?>."),
  Q("Un error de tipo E_NOTICE surge cuando:", [
    "Se produce una variable no inicializada.",
    "Se intenta cambiar una constante.",
    "Se inserta una variable sin valor.",
    "Ninguna de las anteriores.",
  ], 0, "E_NOTICE es un aviso que se genera, por ejemplo, al usar una variable que no ha sido inicializada."),
];

// ---------------------------------------------------------------- U3
const u3 = [
  Q("Cuando se trabaja con ficheros, la función rewind() sirve para:", [
    "Cerrar el fichero y guardar los cambios",
    "Situarse en el byte inmediatamente anterior",
    "Que el fichero se abra en modo solo lectura",
    "Situar el indicador al principio del fichero",
  ], 3, "rewind() devuelve el indicador de posición del fichero al principio."),
  Q("El método GET se utiliza para:", [
    "Solicitar páginas web a un servidor",
    "Enviar formularios",
    "Comprobar el usuario tiene la sesión iniciada",
    "Todas son correctas.",
  ], 0, "GET se usa para solicitar recursos (los parámetros van en la URL y se leen con $_GET). Los formularios se envían normalmente por POST."),
  Q("Los documentos que se almacenan en MongoDB son:", [
    "JSON",
    "BSON",
    "XML",
    "HTML",
  ], 1, "MongoDB guarda los datos en estructuras BSON, la representación binaria de JSON, con esquema dinámico."),
  Q("Para automatizar las pruebas de código en PHP se utiliza la librería:", [
    "PDO",
    "PHPUnit",
    "Twig",
    "Ninguna es correcta",
  ], 1, "PHPUnit automatiza las pruebas unitarias. PDO sirve para acceder a bases de datos y Twig es un sistema de plantillas."),
  Q("Para eliminar una cookie:", [
    "Se utiliza la función de deletecookie()",
    "Se utiliza la función de erasecookie()",
    "Se utiliza la función de setcookie()",
    "Ninguna es correcta",
  ], 2, "Una cookie se elimina con setcookie() indicando un periodo de caducidad pasado. No existen deletecookie() ni erasecookie()."),
  Q("Para transformar un documento XML en un documento HTML se utiliza:", [
    "Un archivo JSON",
    "Un archivo XSD",
    "Un archivo XSLT",
    "Un archivo",
  ], 2, "XSLT permite aplicar una transformación a un XML para obtener otro XML, HTML o texto plano. XSD solo valida."),
  Q("Para validar un fichero XML se utiliza:", [
    "Un esquema XSD",
    "Un transformador XSLT",
    "Un formulario HTML",
    "Ninguna es correcta.",
  ], 0, "Un esquema XSD establece las reglas de validación del XML. En PHP se usa DOMDocument con schemaValidate()."),
  Q("Si se desea añadir contenido al final del fichero, se utilizará el modo:", [
    "a",
    "a+",
    "w+",
    "A y B son correctas",
  ], 3, "Los modos a y a+ escriben al final del fichero (a+ además permite leer). w+ borra el contenido."),
  Q("Si se desea abrir un fichero para lectura y escritura, se utilizará el modo:", [
    "r",
    "w",
    "w+",
    "a",
  ], 2, "De las opciones, solo w+ permite lectura y escritura. Ten en cuenta que w+ vacía el fichero al abrirlo."),
  Q("Una transacción, en informática, corresponde a:", [
    "Conjunto de operaciones que, o se realizan todas, o no se realiza ninguna",
    "Operación que solo puede realizar un órgano gubernamental",
    "Solicitud de inicio de sesión",
    "Consulta a una base de datos relacional",
  ], 0, "Una transacción es un conjunto de operaciones que se hacen todas o ninguna. En PDO se gestiona con beginTransaction(), commit() y rollBack()."),
];

// ---------------------------------------------------------------- U4
const u4 = [
  Q("El siguiente código:", [
    "Verifica si el usuario tiene una sesión iniciada.",
    "Envía al usuario a la ventana de login pasando por GET el parámetro redirigido si no hay sesión iniciada.",
    "Comprueba qué tienda es la que ha iniciado sesión.",
    "Todas las respuestas son correctas.",
  ], 3, "La función arranca la sesión, comprueba si existe $_SESSION['tienda_id'] (verifica la sesión y la tienda) y, si no existe, redirige a login.php pasando por GET redirigido=true. La C solo se sostiene si se interpreta que tienda_id identifica la tienda; como A y B son ciertas, D es la opción que deja la pregunta con respuesta válida.", "/img/servidor_u4_p1.png"),
  Q("La siguiente ventana:", [
    "Aparece cuando el usuario introdujo mal sus credenciales.",
    "Aparece la primera vez que el usuario accede a la web.",
    "Incluye un formulario para enviar los parámetros email y contraseña por GET.",
    "Todas las respuestas son correctas.",
  ], 0, "Según la retroalimentación del test, esta ventana (login.php?redirigido=true) aparece cuando el usuario no se autentica correctamente: U4 indica que se redirige a la ventana de login indicando por GET que ha sido redirigido. La C es falsa porque el formulario envía los datos por POST.", "/img/servidor_u4_p2.png"),
  Q("El carrito de la compra:", [
    "Guarda la información en la variable $_POST.",
    "Guarda la información en la variable $_GET.",
    "Guarda la información en la variable $_SHOPPING_CART.",
    "Todas las respuestas son incorrectas.",
  ], 3, "El carrito se guarda en la variable de sesión $_SESSION['carrito'] (pares producto_id => cantidad)."),
  Q("El diagrama de entidad/relación:", [
    "Genera código SQL para la creación de tablas automáticamente.",
    "Se realiza en la fase de diseño.",
    "Incluye todas las tablas de la base de datos.",
    "Es el primer paso para desarrollar una base de datos.",
  ], 3, "El diagrama E-R se realiza en la fase de análisis, antes del diseño de la base de datos. No genera SQL y no incluye la tabla de unión, que se crea en el diseño. D es la opción que mejor encaja."),
  Q("El diagrama de flujo de pantallas:", [
    "Incluye el código html de cada sección, formularios, tablas, etc.",
    "Representa las entidades que modelan los datos a guardar.",
    "Representa las ventanas por las que se mueve el usuario y desde dónde se accede a cada una.",
    "Ninguna de las otras respuestas es correcta.",
  ], 2, "El diagrama de flujo de pantallas representa las pantallas (rectángulos) y las acciones (flechas) que llevan de una a otra."),
  Q("El diseño de la base de datos:", [
    "Se realiza en la segunda fase del proyecto.",
    "Incluye todas las entidades de la aplicación y las tablas de enlace.",
    "Se puede realizar en dos fases diseño lógico y diseño físico o utilizando un entorno integrado de forma simultánea.",
    "Todas las respuestas son correctas.",
  ], 3, "Las tres afirmaciones son ciertas: el diseño es la segunda fase (análisis, diseño, implementación), incluye las entidades y las tablas de enlace, y puede hacerse en diseño lógico y físico o con un entorno integrado."),
  Q("El orden correcto a la hora de abordar un proyecto web es:", [
    "Implementación, análisis de requisitos y diseño",
    "Análisis de requisitos, implementación y diseño",
    "Análisis de requisitos, diseño e implementación",
    "Es indiferente, porque hay que volver cíclicamente a todas.",
  ], 2, "El proyecto se divide en tres fases: análisis de requisitos, diseño e implementación."),
  Q("El sistema:", [
    "Envía un email de confirmación a la tienda que realizó el pedido.",
    "Realiza un control de stock, de forma que no permite agregar productos al carrito si no hay stock.",
    "Implementa un sistema de registro de usuarios (tiendas) nuevos.",
    "Todas las respuestas son incorrectas.",
  ], 3, "La aplicación no envía emails, no gestiona la falta de stock y no tiene registro de tiendas (se crean a mano en la base de datos). Son limitaciones funcionales de U4."),
  Q("En el proceso de inserción de pedidos:", [
    "Se incluye una transacción para ejecutar 3 tipos de consultas.",
    "No es necesario especificar los ids de las tablas pedidos y pedidos_productos porque son autoincrementales.",
    "El sistema actualiza el stock de los productos, aunque tenga stock negativo.",
    "Todas las respuestas son correctas.",
  ], 3, "La función insertar_pedido() usa una transacción con 3 tipos de consulta (insertar en pedidos, insertar en pedidos_productos y actualizar el stock), las claves son autoincrementales y no se controla el stock negativo."),
  Q("La tabla pedidos:", [
    "Incluye información sobre productos que se han pedido.",
    "Incluye la fecha de realización del pedido.",
    "Incluye la categoría del pedido.",
    "Es una entidad de unión.",
  ], 1, "El pedido guarda la tienda, el estado del envío y la fecha de realización. Los productos pedidos están en pedidos_productos, que es la tabla de unión."),
];

// ---------------------------------------------------------------- U5
const u5 = [
  Q("¿Cuál es la diferencia entre una petición síncrona y asíncrona?", [
    "Que la síncrona bloquea la ejecución del script hasta que recibe la respuesta",
    "Que la asíncrona bloquea la ejecución del script hasta que se recibe la respuesta",
    "Que la síncrona produce un error si no recibe respuesta",
    "Que la asíncrona produce un error si no recibe respuesta",
  ], 0, "En la petición síncrona la ejecución se detiene hasta recibir la respuesta; en la asíncrona el script sigue y un listener (onreadystatechange) atiende la respuesta cuando llega."),
  Q("¿Cuándo se produce un evento?", [
    "Se produce cada vez que se registra un evento onclick",
    "Se produce cuando se reciben nuevos datos",
    "Se produce cuando se envían nuevos datos",
    "Se produce cada vez que el usuario interactúa con la página",
  ], 3, "Los eventos se producen cada vez que el usuario interactúa con la página. onclick es solo un tipo de evento."),
  Q("¿Qué es DOM?", [
    "Un lenguaje de programación en el lado del cliente",
    "Un lenguaje de programación en el lado del servidor",
    "Un lenguaje de programación en el lado del navegador",
    "Una interfaz para manipular documentos desde el lenguaje de programación",
  ], 3, "DOM (Document Object Model) es una interfaz que permite manipular el contenido de un documento, normalmente HTML. No es un lenguaje."),
  Q("¿Qué implementaciones desde el navegador son posibles gracias a AJAX?", [
    "Formulario de datos",
    "Chat de grupo",
    "Notificaciones de las tendencias de Twitter",
    "Todas son correctas",
  ], 3, "AJAX permite realizar peticiones al servidor de forma asíncrona, lo que hace posibles formularios, chats o notificaciones en tiempo real."),
  Q("¿Qué ocurre cuando una función JavaScript se le asocia un vínculo?", [
    "La función devuelve false para que el navegador no cargue el vínculo y envíe los datos al servidor",
    "La función devuelve true para que el navegador no cargue el vínculo y envíe los datos al servidor",
    "La función devuelve true para que el navegador cargue el vínculo y envíe los datos al servidor",
    "La función devuelve false para que el navegador cargue el vínculo y envíe los datos al servidor",
  ], 0, "Si la función de un evento devuelve false se cancela el evento: el navegador no carga el vínculo y los datos se envían al servidor por AJAX. Con true el navegador procede con el evento."),
  Q("AJAX realiza las peticiones al servidor. ¿Mediante qué lenguaje de programación lo realiza?", [
    "XML",
    "JavaScript",
    "HTML",
    "JSON",
  ], 1, "AJAX hace las peticiones desde JavaScript. XML y JSON son formatos de datos."),
  Q("AJAX realiza las peticiones al servidor. Los datos que se entregan por parte del servidor pueden ser de tipo:", [
    "Semiestructurado",
    "No estructurado",
    "Sin formato",
    "Cualquier formato",
  ], 3, "En la parte del servidor los datos se entregan en cualquier formato; pueden ser datos estructurados como XML o JSON."),
  Q("Cuando se procesa una petición asíncrona, por norma general:", [
    "Se comprueba el código de respuesta del servidor",
    "Se comprueba el estado de respuesta del servidor",
    "Se comprueban los datos enviados al servidor",
    "Todas las anteriores son correctas",
  ], 3, "Al procesar la respuesta se comprueba el estado de la petición (readyState, 4 = DONE) y el código de respuesta del servidor (status, 200 = OK). No hay una opción «A y B», por lo que D es la que deja la pregunta con respuesta válida."),
  Q("La ejecución de código JavaScript se ejecuta en la parte:", [
    "Cliente",
    "Servidor",
    "Únicamente de formulario de datos",
    "Todas las anteriores son correctas",
  ], 0, "JavaScript se ejecuta dentro del propio navegador, es decir, en el cliente."),
  Q("Las peticiones AJAX, ¿Qué objeto utilizan?", [
    "DOM",
    "XMLHTTPREQUEST",
    "HTTPREQUEST",
    "Las peticiones AJAX no utilizan objetos",
  ], 1, "Las peticiones AJAX se realizan con un objeto XMLHttpRequest: open(), setRequestHeader() (opcional) y send()."),
];

// ---------------------------------------------------------------- U6
const u6 = [
  Q("¿Cuál es la diferencia del lado del servidor?", [
    "Ahora los ficheros HTML devuelven los datos en formato JSON",
    "Todas las respuestas pasan directamente al servidor",
    "La forma síncrona produce un error si no recibe respuesta",
    "Que las funciones están optimizadas",
  ], 0, "En la versión con AJAX se modifican los ficheros del servidor para que la respuesta sea una entrega de datos en formato XML o JSON."),
  Q("¿Cuándo se produce un evento?", [
    "Se produce cada vez que se registra un evento onclick",
    "Se produce cuando se reciben nuevos datos",
    "Se produce cuando se envían nuevos datos",
    "Se produce cada vez que el usuario interactúa con la página",
  ], 3, "Los eventos se producen cada vez que el usuario interactúa con la página."),
  Q("¿Qué es un evento onclick?", [
    "Atributo HTML que ejecuta una función JavaScript sobre un elemento cuando se produce un evento onclick",
    "Atributo DOM que ejecuta una función JavaScript sobre un elemento cuando se produce un evento onclick",
    "Atributo HTML que ejecuta una función JavaScript sobre un elemento cuando se produce un evento onsubmit",
    "Ninguna respuesta es correcta",
  ], 0, "onclick es un atributo HTML que ejecuta una función JavaScript sobre un elemento cuando se produce el evento click."),
  Q("¿Qué es un evento onsubmit?", [
    "Atributo HTML que ejecuta una función JavaScript sobre un elemento cuando se produce un evento submit",
    "Atributo JSON que ejecuta una función JavaScript sobre un elemento cuando se produce un evento onsubmit",
    "Atributo JSON que ejecuta una función JavaScript sobre un elemento cuando se produce un evento onclick",
    "Ninguna respuesta es correcta",
  ], 0, "onsubmit es un atributo HTML que ejecuta una función JavaScript cuando se produce el evento submit. JSON no tiene atributos de este tipo."),
  Q("¿Qué es un Evento?", [
    "La representación de acciones que realiza el usuario cómo un envío de formulario",
    "La representación de acciones que realiza el servidor cómo un envío de formulario",
    "Acción realizada por un usuario al validarse en el login",
    "Acción que se produce únicamente cuando se hace click en el botón de la interfaz",
  ], 0, "Los eventos representan las acciones que realiza el usuario, como enviar un formulario o hacer click en un botón."),
  Q("¿Qué realiza la función iterator_to_array()?", [
    "Función PHP que convierte un array en cualquier objeto",
    "Función PHP que convierte un array en un documento JSON",
    "Función PHP que convierte un documento JSON a un objeto",
    "Función PHP que convierte un objeto a un array",
  ], 3, "iterator_to_array() es la función de PHP que convierte a un array cualquier objeto."),
  Q("¿Qué realiza la función json_encode()?", [
    "Función PHP que convierte un array en cualquier objeto",
    "Función PHP que convierte un array en un documento JSON",
    "Función PHP que convierte un documento JSON a un objeto",
    "Función PHP que convierte un objeto a un array",
  ], 1, "json_encode() convierte un array de PHP en un documento JSON."),
  Q("¿Qué realiza la función json_decode()?", [
    "Función PHP que convierte un array en cualquier objeto",
    "Función PHP que convierte un array en un documento JSON",
    "Función PHP que convierte un documento JSON a un objeto",
    "Función PHP que convierte un objeto a un array",
  ], 2, "json_decode() es la función contraria a json_encode(): convierte un documento JSON en un objeto."),
  Q("Al utilizar AJAX se realizan pequeñas automatizaciones. Cuando se realiza un login, por ejemplo, ¿Qué se automatiza?", [
    "El código JavaScript",
    "El código AJAX",
    "El formulario se oculta y se accede",
    "Todas las anteriores son correctas",
  ], 2, "Cuando el login es correcto, el formulario se oculta y se accede a la parte principal de la aplicación."),
  Q("Dentro de la aplicación, todas las peticiones que se realizan al servidor se realizan mediante:", [
    "JavaScript",
    "Cliente y Servidor",
    "HTML",
    "Todas las anteriores son correctas",
  ], 0, "En la aplicación de pedidos con AJAX, todas las peticiones al servidor se realizan mediante JavaScript."),
];

// ---------------------------------------------------------------- U7
const u7 = [
  Q("¿A qué van asociadas las tablas de las bases de datos?", [
    "A una entidad",
    "A una consulta",
    "A un repositorio",
    "A un atributo",
  ], 0, "Las tablas van asociadas a una entidad, y los atributos de la clase van asociados a las columnas de la tabla."),
  Q("¿En qué consiste el Mapeo objeto-relacional?", [
    "En establecer relación mediante asociaciones",
    "En establecer relación mediante clases",
    "Consiste en asociar clases sin simplificar acciones",
    "Consiste en asociar clases que se manejan en la aplicación y base de datos para simplificar acciones",
  ], 3, "El mapeo objeto-relacional asocia las clases de la aplicación con la base de datos para simplificar acciones."),
  Q("¿Qué es Doctrine?", [
    "Es la configuración de la base de datos",
    "Es un ORM extendido para PHP",
    "Es un objeto de la clase EntityManager",
    "Es una entidad",
  ], 1, "Doctrine es un ORM extendido para PHP, inspirado en Hibernate."),
  Q("¿Qué es DQL?", [
    "Lenguaje propio parecido a SQL",
    "Lenguaje SQL con una implementación",
    "Es una función del lenguaje SQL",
    "DOM Query Language",
  ], 0, "DQL (Doctrine Query Language) es un lenguaje propio, parecido a SQL, para hacer consultas completas."),
  Q("¿Qué es una anotación?", [
    "Metadatos que se añaden como comentarios al código fuente",
    "Entidades con claves ajenas",
    "Entidades en el modelo relacional",
    "Ninguna respuesta es correcta",
  ], 0, "Las anotaciones son metadatos que se añaden como comentarios en el código fuente (por ejemplo @Entity o @Route)."),
  Q("¿Qué son las entidades?", [
    "Son las clases asociadas a la base de datos",
    "Son atributos persistentes",
    "Son las clases no asociadas a la base de datos",
    "Son atributos persistentes sin estar asociado a Doctrine",
  ], 0, "Las entidades son las clases asociadas a la base de datos; sus atributos son persistentes."),
  Q("Dentro del patrón MVC, ¿De qué parte se encargan los ORM?", [
    "Se encargan del modelo",
    "Se encarga de la vista",
    "Se encarga del controlador",
    "Ninguna respuesta es correcta",
  ], 0, "Dentro del patrón MVC, los ORM se encargan únicamente de la parte del modelo."),
  Q("El objetivo de las ORM es:", [
    "Simplificar el código en general",
    "Simplificar el código PHP",
    "Evitar tareas repetitivas",
    "Unificar las bases de datos",
  ], 2, "El objetivo de los ORM es ahorrar tareas repetitivas al programador, con código genérico de conexión a la base de datos."),
  Q("Indica una ventaja de la abstracción", [
    "Permite integrar diferentes orígenes de datos",
    "Permite la reusabilidad del código",
    "Facilita la tarea de migración a otra aplicación",
    "Todas las anteriores son correctas",
  ], 3, "El ORM proporciona un nivel de abstracción para integrar diferentes datos con un lenguaje común, lo que facilita la reutilización del código incluso en otras aplicaciones."),
  Q("Mediante ORM asociamos los elementos de la base de datos con los objetos de:", [
    "Aplicación",
    "Entity-Manager",
    "PHP",
    "getRepository()",
  ], 0, "Mediante el ORM se asocian los elementos de la base de datos con los objetos de la aplicación."),
];

// ---------------------------------------------------------------- U8
const u8 = [
  Q("¿Dónde se definen las rutas de una aplicación?", [
    "En el fichero .env",
    "En el directorio de controladores",
    "En las anotaciones",
    "En las plantillas",
  ], 2, "Las URL se asocian a su controlador mediante la configuración de rutas, que se introducen mediante anotaciones (@Route o #[Route]) sobre el método del controlador."),
  Q("¿En qué directorio se guardan las entidades?", [
    "/src/Entity",
    "/src/Controller",
    "Mientras se especifique en .env, cualquiera es válido",
    "Todas son incorrectas",
  ], 0, "Las entidades del modelo se guardan en src/Entity."),
  Q("¿En qué fichero se modifican los servicios de bases de datos y de correo electrónico?", [
    ".evn",
    ".ven",
    ".env",
    "Todas son incorrectas.",
  ], 2, "La configuración de los servicios de base de datos y correo electrónico se modifica en el fichero .env."),
  Q("¿Qué es una plantilla en Symfony?", [
    "Un patrón de diseño de aplicaciones",
    "Un framework usado para desarrollo web",
    "Un fichero usado para la salida de código PHP",
    "Un modo de asociación de URL con controladores",
  ], 2, "Una plantilla es un fichero usado para la salida del código PHP, con una parte dinámica y otra estática (Twig, .html.twig)."),
  Q("¿Qué estructura tienen los proyectos creados en Symfony?", [
    "Una estructura de directorios marcada",
    "Una estructura de directorios débil",
    "No tienen ninguna estructura definida",
    "Una estructura jerárquica",
  ], 0, "Los proyectos de Symfony tienen una estructura de directorios marcada (bin, config, public, src, templates, test, var)."),
  Q("¿Qué función debemos usar para incluir una ruta en una plantilla?", [
    "path()",
    "url()",
    "A y B son correctas",
    "Todas las anteriores son incorrectas.",
  ], 2, "En Twig existen path() (ruta relativa) y url() (ruta absoluta) para incluir una ruta en una plantilla."),
  Q("¿Qué ORM puede usar Symfony?", [
    "Doctrine",
    "Varias",
    "A y B son correctas",
    "Todas son incorrectas",
  ], 2, "Symfony tiene por defecto Doctrine, pero permite el uso de otros ORM distintos. Por tanto A y B son correctas."),
  Q("¿Qué son los controladores?", [
    "Métodos usados para validar la información que introduce el usuario",
    "Métodos que se asocian a una ruta",
    "Objetos que permiten controlar los accesos",
    "Todas son correctas",
  ], 1, "Los controladores son métodos (normalmente de una clase) que se asocian a una o más rutas y reciben las peticiones del cliente."),
  Q("Con la configuración de rutas, se consigue...", [
    "Asociar las URL solicitadas por el cliente con su correspondiente controlador",
    "Asociar las URL solicitadas por el servidor con su correspondiente controlador",
    "Asociar las URL solicitadas por el cliente con cualquier controlador",
    "Asociar las URL introducidas por el cliente con cualquier controlador",
  ], 0, "Las rutas asocian las URL solicitadas por el cliente con su controlador correspondiente."),
  Q("Si queremos redireccionar, ¿qué método usamos?", [
    "redirectToRoute()",
    "header(\"Location:\")",
    "toURL()",
    "Para redireccionar no se usan métodos",
  ], 0, "En Symfony se redirecciona con redirectToRoute(\"nombre\"), usando el atributo name de la ruta."),
];

// ---------------------------------------------------------------- U9
const u9 = [
  Q("¿Cómo se realiza el control de acceso?", [
    "Configurando el fichero security.yaml",
    "Configurando el fichero config.yaml",
    "Configurando el fichero .env",
    "No se puede realizar ningún control de acceso",
  ], 0, "El control de acceso se configura en security.yaml (access_control) y en los controladores con @Security."),
  Q("¿De qué forma podemos manejar la base de datos?", [
    "Mediante Doctrine",
    "Mediante funciones de la aplicación original",
    "Mediante funciones de la aplicación original con algunas modificaciones",
    "Todas son correctas",
  ], 0, "En la aplicación de Symfony la base de datos se maneja con Doctrine; las funciones de la aplicación original se sustituyen."),
  Q("¿De qué forma se asocia el producto y la categoría?", [
    "No existe relación",
    "De forma direccional",
    "De forma bidireccional",
    "Todas las formas son posibles",
  ], 2, "Producto y Categoría se asocian de forma bidireccional, para no tener que hacer una consulta al buscar los productos de una categoría. El resto de asociaciones son unidireccionales."),
  Q("¿De qué manera se utiliza el servicio para el envío de correo?", [
    "Se realiza mediante las funciones de la aplicación original",
    "Se utiliza el componente de Symfony",
    "Se realiza mediante una aplicación de terceros",
    "Hay que configurarlo previamente",
  ], 1, "Symfony usa su componente Mailer, que se configura con MAILER_DSN en el fichero .env."),
  Q("¿De qué tipo son los formularios de añadir y eliminar productos?", [
    "Normales con envío en JavaScript",
    "Utilizan el componente de Symfony",
    "Son formularios HTML normales",
    "A y B son correctas",
  ], 2, "Los formularios de añadir y eliminar productos son formularios HTML normales dentro de las plantillas Twig."),
  Q("¿En qué fichero se introduce la configuración de la base de datos?", [
    "Security.yaml",
    "Fichero login.php",
    "A y B son correctas",
    "Fichero .env",
  ], 3, "La cadena de conexión a la base de datos se introduce en DATABASE_URL, dentro del fichero .env."),
  Q("Dentro de las entidades, ¿Cuál representa a los usuarios de la aplicación?", [
    "Tienda",
    "Pedido",
    "Usuario",
    "Todas las anteriores son correctas",
  ], 0, "La entidad Tienda representa a los usuarios: implementa UserInterface y PasswordAuthenticatedUserInterface."),
  Q("En la aplicación, ¿Qué roles se utilizan?", [
    "ROLE_USER",
    "ROLE_ADMIN",
    "ROLE_USER y ROLE_ADMIN",
    "No se utilizan roles",
  ], 0, "La aplicación usa únicamente ROLE_USER, con la anotación @Security(\"is_granted('ROLE_USER')\")."),
  Q("La ruta eliminar, dentro de la aplicación, ¿Dónde redirige?", [
    "categorías",
    "cerrar sesión",
    "carrito",
    "Todas son correctas",
  ], 2, "Tras eliminar un producto, la ruta eliminar redirige al carrito."),
  Q("Si queremos hacer una asociación entre producto y categoría, se puede hacer mediante:", [
    "Forma Bidireccional",
    "Forma direccional",
    "Forma unilateral",
    "Se puede utilizar de cualquier manera",
  ], 0, "La asociación entre Producto y Categoría se implementa de forma bidireccional."),
];

// ---------------------------------------------------------------- U10
const u10 = [
  Q("¿Cuál es el principal problema que presenta trabajar con la extensión SOAP de PHP?", [
    "Que no viene siempre implementada",
    "Que cuesta mucho implementarla",
    "Que su uso es muy complicado",
    "Que su uso es muy básico",
  ], 3, "La extensión SOAP de PHP tiene un uso muy básico, por eso se recurre a librerías como Laminas\\Soap."),
  Q("¿Cuál sería uno de los ejemplos más extendidos de API?", [
    "Google Maps",
    "Google Drive",
    "Apple Maps",
    "Google Fotos",
  ], 0, "Google Maps es el ejemplo más extendido de API, integrada en prácticamente cualquier página web."),
  Q("¿Dónde podemos usar la API de Google Maps?", [
    "En el servidor",
    "En el cliente",
    "A y B son correctas",
    "Todas son incorrectas",
  ], 1, "La API de Google Maps se carga con un script de JavaScript (maps.googleapis.com/maps/api/js) y un contenedor div con id map, es decir, se usa en el cliente."),
  Q("¿De qué otro modo podemos llamar a una aplicación híbrida?", [
    "API",
    "SOAP",
    "Mashup",
    "No existe ningún otro modo de referirnos a una aplicación híbrida",
  ], 2, "Una aplicación híbrida también se conoce como mashup: integra datos y funcionalidad de distinto origen en una interfaz común."),
  Q("¿Para qué sirven los canales RSS?", [
    "Para encontrar servicios web",
    "Para compartir distintos tipos de contenido",
    "Para publicar distintos servicios web",
    "Todas son correctas",
  ], 1, "Las fuentes o canales web (RSS, Atom) sirven para la sindicación: compartir distintos tipos de contenido para usarlo en otras aplicaciones o páginas."),
  Q("¿Qué usan numerosos organismos públicos para publicar información?", [
    "ATOM",
    "APIs",
    "RSS",
    "Ninguna es correcta",
  ], 2, "Numerosos organismos públicos se basan en el uso de RSS para la publicación de información (por ejemplo, los canales del Instituto Geográfico Nacional)."),
  Q("Indica cual de los siguientes no es un estándar del W3C:", [
    "SOAP",
    "WSDL",
    "SOA",
    "Todos son estándares del W3C",
  ], 2, "SOAP y WSDL son estándares del W3C. SOA es una arquitectura orientada a servicios, no un estándar."),
  Q("Indica cual de los siguientes no es un formato para fuentes o canales web:", [
    "ATOM",
    "UDDI",
    "RSS",
    "Todos son formatos para canales web",
  ], 1, "UDDI es un registro de servicios web, no un formato de canal. RSS y Atom sí lo son."),
  Q("Indica que afirmación es correcta respecto a los servicios:", [
    "Es un componente independiente",
    "Se pueden usar desde diferentes aplicaciones",
    "Se pueden usar desde diferentes sistemas",
    "Todas son correctas",
  ], 3, "Los servicios son componentes independientes que pueden ser usados desde diferentes aplicaciones o sistemas."),
  Q("Si tenemos la clase Laminas\\Soap\\Server, ¿qué afirmación de las siguientes es verdadera?", [
    "Esta clase predefine algunos endpoints susceptibles de ser sobrescritos",
    "Esta clase se asocia con otra clase que tenga métodos como endpoints del servicio",
    "Esta clase contiene unos métodos que son los endpoints del servicio",
    "Todas las anteriores son incorrectas.",
  ], 1, "El servidor Laminas\\Soap\\Server se asocia con una clase cuyos métodos funcionan como endpoints del servicio."),
];

// ---------------------------------------------------------------- Prueba semestral (40)
const semestral = [
  // Bloque 1 (1-10)
  Q("¿Cómo podemos conocer el tipo de petición de una URL?", [
    "No se puede saber.",
    "Mediante $_GET",
    "Mediante $_POST",
    "Mediante $_SERVER[\"REQUEST_METHOD\"]",
  ], 3, "El método con el que se ha accedido (GET, POST...) se consulta con $_SERVER[\"REQUEST_METHOD\"]. Es la comprobación habitual en el patrón de formulario y procesamiento en un mismo fichero."),
  Q("¿Cómo podemos evitar que se acceda a un controlador con el control de acceso?", [
    "Ocultando la URL para su acceso.",
    "Usando en cada ruta la función isLogged()",
    "Cambiando el controlador a otra carpeta de symfony",
    "Añadir en el controlador la funcionalidad @Security(\"is_granted(ROL)\")",
  ], 3, "El acceso a un controlador se restringe añadiendo en su cabecera @Security(\"is_granted('ROL')\"), que comprueba el rol del usuario."),
  Q("¿Cómo se realiza el control de acceso en un proyecto con Symfony?", [
    "Configurando el fichero security.yaml",
    "Configurando el fichero config.yaml",
    "Configurando el fichero .env",
    "No se puede realizar ningún control de acceso",
  ], 0, "La seguridad de Symfony (providers, access_control y firewalls) se configura en config/packages/security.yaml."),
  u5[0],
  u10[3],
  Q("¿En qué directorio de la estructura del proyecto se guardan los controladores?", [
    "/src/Entity",
    "/Controller",
    "/src/Controller",
    "Se pueden guardar en cualquier carpeta.",
  ], 2, "Los controladores son ficheros PHP ubicados en src/Controller."),
  u9[5],
  Q("¿Para qué sirve la etiqueta @ORM\\Id?", [
    "Define una entidad",
    "Define un campo",
    "Define una clave primaria",
    "Ninguna respuesta es correcta",
  ], 2, "La anotación @Id indica que el atributo es la clave primaria de la entidad."),
  Q("¿Qué diseño de página presenta la aplicación del carrito con AJAX?", [
    "Hay una página HTML por cada apartado de la aplicación.",
    "No hay estilos de formato CSS.",
    "Se usan plantillas.",
    "One page o diseño de una única página.",
  ], 3, "La aplicación de pedidos con AJAX tiene una vista única con las secciones Login y Principal: es una aplicación One Page."),
  Q("¿Qué es Symfony?", [
    "Un framework para usar AJAX",
    "Un framework para crear aplicaciones web usando el patrón MVC",
    "Un framework para ORM",
    "Un framework para usar base de datos.",
  ], 1, "Symfony es un framework de PHP para el desarrollo de aplicaciones web que aplica el patrón MVC."),
  // Bloque 2 (11-20)
  Q("¿Qué es TWIG?", [
    "Un tipo especial de controlador.",
    "Un sistema de plantillas HTML.",
    "Un framework para enviar correos electrónicos",
    "Ninguna de las anteriores",
  ], 1, "Twig es el sistema de plantillas por defecto de Symfony; las plantillas son ficheros .html.twig ubicados en la carpeta templates."),
  Q("¿Qué es un WSDL?", [
    "Un descriptor de un servicio web",
    "Es una extensión de un fichero html",
    "Un protocolo de comunicación",
    "Es un contenedor de servicios",
  ], 0, "WSDL (Web Services Description Language) es el descriptor de los servicios web, basado en XML."),
  Q("¿Qué hace la variable predefinida $_GET?", [
    "Obtiene parámetros enviados en una petición GET",
    "Obtiene parámetros enviados en una petición POST.",
    "Obtiene información de la petición.",
    "Obtiene información del servidor.",
  ], 0, "$_GET obtiene los parámetros enviados en la URL en una petición GET. Los de POST se obtienen con $_POST."),
  Q("¿Qué ORM es el más extendido en PHP?", [
    "Hibernate",
    "ORMa",
    "Doctrine",
    "Symfony",
  ], 2, "Doctrine es el ORM más extendido en PHP. Hibernate es el equivalente más extendido en JEE (Java)."),
  u6[6],
  Q("¿Qué sistema de control de acceso utiliza la aplicación de la tienda?", [
    "No hay ningún sistema de control de acceso.",
    "Con un formulario que solicita el usuario y la contraseña.",
    "Mediante un fichero de propiedades.",
    "La aplicación solo es accesible por un rango de ips.",
  ], 1, "La aplicación usa un formulario de login que solicita el email y la contraseña, y guarda la identificación en $_SESSION."),
  u7[5],
  u8[7],
  u5[5],
  Q("Al aplicar AJAX. ¿Qué parte soporta más carga de desarrollo?", [
    "El servidor y el cliente por partes iguales.",
    "El servidor.",
    "El cliente.",
    "Ninguna de las anteriores.",
  ], 2, "Con AJAX la mayor carga recae en el cliente y la menor en el servidor, que solo accede a la base de datos y controla la sesión."),
  // Bloque 3 (21-30)
  u6[8],
  u7[6],
  u4[2],
  u2[0],
  u4[6],
  u1[5],
  Q("En una página OnePage ¿Cómo se generan los documentos HTML?", [
    "Los genera el servidor directamente.",
    "Existen plantillas predefinidas.",
    "Los genera el cliente mediante el uso del DOM.",
    "Ninguna de las anteriores.",
  ], 2, "En una aplicación One Page el servidor solo envía datos (XML o JSON) y el cliente actualiza la interfaz con JavaScript mediante el DOM."),
  u10[8],
  Q("La capa de negocio se utiliza para:", [
    "La lógica propia de la aplicación.",
    "Mostrar la información y la interacción con el usuario.",
    "La gestión de los datos con la base de datos.",
    "Ninguna de las anteriores.",
  ], 0, "La capa de negocio contiene la lógica propia de la aplicación y se comunica con las otras dos capas."),
  Q("La capa de presentación se utiliza para:", [
    "La lógica propia de la aplicación.",
    "Mostrar la información y la interacción con el usuario.",
    "La gestión de los datos con la base de datos.",
    "Ninguna de las anteriores.",
  ], 1, "La capa de presentación es la interfaz de usuario: muestra la información y permite la interacción con el sistema."),
  // Bloque 4 (31-40)
  u1[7],
  Q("La información que hay en el carrito de la compra:", [
    "Está en la base de datos.",
    "Está en la sesión, aún no está en la base de datos.",
    "Una parte de la información está en la sesión y la otra en la base de datos.",
    "Ninguna de las anteriores.",
  ], 1, "El carrito vive en $_SESSION['carrito'] y solo se guarda en la base de datos al procesar el pedido."),
  Q("Las variables en php empiezan por:", [
    "El símbolo $.",
    "El símbolo #.",
    "Por cualquier dígito.",
    "Por cualquier carácter.",
  ], 0, "Los identificadores de variable van siempre precedidos por $ y deben empezar por una letra o un guion bajo."),
  Q("Mediante el uso de AJAX, ¿Qué conseguimos?", [
    "Hacer una sola petición de toda la página web completa.",
    "Hacer diferentes peticiones por cada parte de una página web.",
    "Modificar los estilos de la página web.",
    "Combinar Javascript y php en un solo lenguaje.",
  ], 1, "Con AJAX se hacen peticiones asíncronas de datos o pequeñas partes de la interfaz, en lugar de recargar la página completa."),
  u2[8],
  u3[3],
  Q("Para conectarnos a una base de datos ¿Qué clase necesitaremos?", [
    "PDO",
    "MySQL",
    "BBDD",
    "DATABASE",
  ], 0, "Para trabajar con bases de datos relacionales se usa un objeto de la clase PDO (PHP Data Objects)."),
  u3[4],
  Q("Para probar un servicio. ¿Qué necesitamos?", [
    "Conexión a internet",
    "La URL que genera el descriptor del servicio",
    "Un software especial",
    "La clase que tiene la lógica del servicio.",
  ], 1, "Para probar un servicio hace falta la URL que genera el descriptor (el WSDL, con ?wsdl): es la que se pasa al cliente Laminas\\Soap\\Client o a SoapUI."),
  u8[9],
];

export const entornoServidorExams = {
  semestral: { name: "Prueba Semestral", questions: semestral },
  unidad1: { name: "Unidad 1: Introducción al desarrollo de aplicaciones web", questions: u1 },
  unidad2: { name: "Unidad 2: Introducción al lenguaje PHP", questions: u2 },
  unidad3: { name: "Unidad 3: Desarrollo de aplicaciones web con PHP", questions: u3 },
  unidad4: { name: "Unidad 4: Ejemplo de aplicación completa en PHP", questions: u4 },
  unidad5: { name: "Unidad 5: Aplicaciones web dinámicas con AJAX", questions: u5 },
  unidad6: { name: "Unidad 6: Aplicación de pedidos con AJAX", questions: u6 },
  unidad7: { name: "Unidad 7: Mapeo objeto-relacional (ORM)", questions: u7 },
  unidad8: { name: "Unidad 8: Desarrollo de aplicaciones en Symfony", questions: u8 },
  unidad9: { name: "Unidad 9: Aplicación de pedidos en Symfony", questions: u9 },
  unidad10: { name: "Unidad 10: Servicios web y aplicaciones híbridas", questions: u10 },
};
