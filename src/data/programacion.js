// Tests de "Programación".
// Cada test: { name, questions: [{ q, options: ["A. ..", ...], correct: índice, explanation, image? }] }

export const programacionExams = {
 "semestral": {
  "name": "Prueba Semestral",
  "questions": [
   {
    "q": "¿Como podemos cerrar una conexión de la base de datos?",
    "options": [
     "No hay mecanismos para cerrar la conexión.",
     "Haciendo uso del método .close() sobre el objeto Connection",
     "Estableciendo en la conexión que se autocierre cuando no se use.",
     "Todas las anteriores son incorrectas."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Haciendo uso del método .close() sobre el objeto Connection.\n\nSegún el material de estudio, dentro del procedimiento para establecer y manejar la conexión a una base de datos relacional mediante la API JDBC, el último paso obligatorio es cerrar la declaración y la conexión haciendo uso del método close().\n\nEn los diferentes ejemplos prácticos expuestos en el temario se aprecia explícitamente cómo, tras crear el objeto Connection y operar con la base de datos, se invoca la instrucción conexion.close(); para liberar los recursos y finalizar la comunicación de forma segura.\n\nLa opción A es falsa, ya que el temario detalla explícitamente que sí existen métodos integrados en la API para terminar la conexión con la base de datos, concretamente close().\n\nLa opción C es falsa, debido a que en ningún apartado del material sobre JDBC se menciona la posibilidad de configurar un autocierre por desuso. El cierre debe realizarse explícitamente mediante código o gestionándolo con estructuras de control adecuadas.\n\nAl ser correcta la opción B, la opción D queda lógicamente descartada."
   },
   {
    "q": "¿Como podemos comprobar si un fichero o directorio existe?",
    "options": [
     "Usando isFile()",
     "Usando isDirectory()",
     "Usando exists()",
     "Usando getPath()"
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. Usando exists().\n\nSegún el material de estudio, concretamente en la tabla de operaciones y métodos de la clase File, se establece explícitamente que el método exists() es el que comprueba si la ruta existe. Dado que una ruta puede apuntar tanto a un fichero como a un directorio, este es el método adecuado para verificar su existencia general.\n\nLa opción A es falsa, ya que el método isFile() no comprueba la existencia general, sino que determina específicamente si el elemento de la ruta es un fichero.\n\nLa opción B es falsa, debido a que isDirectory() se utiliza específicamente para comprobar si la ruta corresponde a un directorio.\n\nLa opción D es falsa, porque getPath() únicamente sirve para obtener la ruta en formato de texto y no realiza ninguna comprobación sobre si dicho archivo o directorio existe realmente en el sistema.\n\nAl ser correcta la opción C, las demás quedan descartadas."
   },
   {
    "q": "¿Cuál es la palabra reservada que convierte a un campo en común entre todos los objetos de una clase?",
    "options": [
     "Static.",
     "getter.",
     "setter.",
     "Todas las anteriores son incorrectas."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Static.\n\nSegún el material de estudio, concretamente en el apartado dedicado a los campos o atributos de una clase, se establece explícitamente que opcionalmente se puede incluir la palabra reservada static para hacer ese campo común entre todos los objetos de esa clase. A este tipo de campos se les denomina campos estáticos, campos de clase o variables de clase.\n\nEl resumen de la unidad también confirma que Static es la palabra reservada que convierte la visibilidad en un campo común entre todos los objetos de esa clase.\n\nLas opciones B y C son falsas, ya que getter y setter no son palabras reservadas para definir campos comunes, sino nombres habituales para los métodos observadores y modificadores.\n\nAl ser correcta la opción A, la opción D queda lógicamente descartada."
   },
   {
    "q": "¿Es posible cambiar el tamaño de un array durante su ejecución?",
    "options": [
     "Sí.",
     "Sí, solo cuando tenga un primer valor asignado.",
     "Sí, en cualquier momento.",
     "No, solo se puede indicar su tamaño en la declaración inicial."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. No, solo se puede indicar su tamaño en la declaración inicial.\n\nSegún el material de estudio, concretamente en el resumen dedicado a las estructuras de almacenamiento, se establece de forma explícita que los arrays son objetos estáticos y secuenciales, y no es posible cambiar su tipo de datos ni su tamaño para incrementarlo o decrementarlo en ejecución.\n\nEl temario define al array como una estructura que contiene un número fijo de valores. Por tanto, si durante el programa se necesita añadir o eliminar elementos superando esa capacidad, la única solución es crear un nuevo array con un tamaño distinto y copiar los datos del anterior.\n\nLas opciones A, B y C son falsas porque afirman que sí es posible cambiar dinámicamente el tamaño del mismo array, lo cual contradice su naturaleza estática.\n\nPara disponer de estructuras dinámicas, el temario indica que se deben usar colecciones como ArrayList o LinkedList."
   },
   {
    "q": "¿Qué es una colección?",
    "options": [
     "Una estructura estática que almacena elementos de forma secuencial con un tamaño ilimitado de valores.",
     "Una estructura estática que almacena elementos con un tamaño limitado de valores.",
     "Una estructura dinámica que almacena un grupo de elementos limitado.",
     "Una estructura dinámica que almacena un grupo de elementos ilimitado."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Una estructura dinámica que almacena un grupo de elementos ilimitado.\n\nSegún el material de estudio, concretamente en el resumen dedicado a las colecciones, se define textualmente que las colecciones son estructuras dinámicas de un tamaño ilimitado que facilitan el tratamiento de un conjunto de valores. La teoría destaca que permiten agrupar elementos de una misma tipología y variar su tamaño según las necesidades del programa en tiempo de ejecución.\n\nLas opciones A y B son falsas, ya que definen a la colección como una estructura estática. El temario especifica que la estructura estática corresponde a los arrays.\n\nLa opción C es falsa, debido a que indica que el grupo de elementos es limitado, cuando precisamente una de las principales ventajas de las colecciones es su tamaño dinámico e ilimitado.\n\nPor ello, la opción correcta es la D."
   },
   {
    "q": "¿Qué es una excepción?",
    "options": [
     "Un error producido en tiempo de ejecución y que altera el flujo normal del programa.",
     "Un evento producido en tiempo de compilación y que altera el flujo normal del programa.",
     "Un código excepcional que se usa cuando se produce un evento.",
     "Un código excepcional que se usa en casos especiales."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Un error producido en tiempo de ejecución y que altera el flujo normal del programa.\n\nSegún el material de estudio, concretamente en el resumen sobre el control y manejo de excepciones, se establece literalmente que las excepciones son eventos producidos por un error que alteran el flujo normal de ejecución. La teoría detalla además que se trata de eventos ante situaciones no previstas por errores funcionales o lógicos y que se producen en tiempo de ejecución.\n\nLa opción B es falsa, ya que indica que el error se produce en tiempo de compilación, cuando el temario subraya que las excepciones se manifiestan en tiempo de ejecución.\n\nLas opciones C y D son falsas porque definen la excepción como un código, cuando en realidad la excepción es el evento anómalo en sí. El código que utiliza el programador para manejarla es la estructura try/catch/finally.\n\nPor tanto, la respuesta correcta es la A."
   },
   {
    "q": "¿Qué tipo de colección hace uso de una clave como identificador?",
    "options": [
     "HashMap.",
     "ArrayList.",
     "HashSet.",
     "ArrayDeque."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. HashMap.\n\nSegún el material de estudio, concretamente en el apartado dedicado a la interfaz Map, se establece de forma explícita que este tipo de estructura requiere hacer uso de un identificador para cada elemento, denominado clave-valor. El temario detalla que HashMap es una de las principales colecciones que implementan esta interfaz, guardando los datos a modo de diccionario donde la clave asocia de forma única a cada elemento.\n\nLa opción B es falsa, ya que ArrayList pertenece a la interfaz List y su acceso es secuencial e indexado, sin claves.\n\nLa opción C es falsa, debido a que HashSet forma parte de Set, cuya principal característica es no permitir duplicados.\n\nLa opción D es falsa, porque ArrayDeque implementa Queue y se utiliza para estructuras tipo cola o pila, no para almacenar elementos mediante claves.\n\nPor ello, la respuesta correcta es la A."
   },
   {
    "q": "Al capturar una excepción que realiza este método printStackTrace()",
    "options": [
     "Imprime la causa del error.",
     "Obtiene el código de error de la excepción",
     "Obtiene el mensaje de la excepción",
     "Imprime el flujo de llamadas donde ocurrió el error."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Imprime el flujo de llamadas donde ocurrió el error.\n\nSegún el material de estudio, concretamente en el apartado sobre los miembros de una excepción, se detalla que la función del método printStackTrace() es imprimir todo el flujo de llamadas a los métodos hasta donde se ha producido el error.\n\nLa opción A es falsa, ya que para obtener la causa del error se utiliza el método getCause().\n\nLa opción C es falsa, debido a que el mensaje de la excepción se obtiene mediante getMessage().\n\nLa opción B es falsa, porque printStackTrace() no extrae un código de error, sino la traza o historial de llamadas.\n\nPor tanto, la respuesta correcta es la D."
   },
   {
    "q": "Código traducido para que pueda ser interpretado por el microprocesador:",
    "options": [
     "Código fuente.",
     "Código máquina.",
     "Código intermedio.",
     "Todas las anteriores son incorrectas."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Código máquina.\n\nSegún el material de estudio, concretamente en el apartado de conceptos fundamentales sobre lenguajes de programación, se define literalmente al código máquina o código objeto como el código traducido para que pueda ser interpretado por el microprocesador.\n\nLa opción A es falsa, ya que el código fuente es el programa escrito en un lenguaje de alto nivel, cercano al lenguaje humano, y no reconocido directamente por la computadora sin traducción.\n\nLa opción C es falsa, debido a que el código intermedio, como el bytecode en Java, no se puede ejecutar directamente en el sistema operativo y requiere una segunda traducción o interpretación mediante una máquina virtual.\n\nAl ser correcta la opción B, la opción D queda descartada."
   },
   {
    "q": "Coloca cada componente horizontalmente de izquierda a derecha. Si sobrepasa la fila comienza en la siguiente.:",
    "options": [
     "BorderLayout.",
     "CardLayout.",
     "FlowLayout.",
     "GridLayout."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. FlowLayout.\n\nSegún el material de estudio, concretamente en el apartado dedicado a los layouts o manejadores de componentes, se define de forma literal que FlowLayout coloca cada componente horizontalmente de izquierda a derecha y, si sobrepasa la fila, comienza en la siguiente.\n\nLa opción A es falsa, ya que BorderLayout permite colocar elementos en el centro y en los cuatro bordes.\n\nLa opción B es falsa, debido a que CardLayout gestiona los componentes en el mismo espacio mostrando uno cada vez.\n\nLa opción D es falsa, porque GridLayout distribuye los elementos en una tabla de filas y columnas, no con un flujo libre de línea.\n\nPor ello, la respuesta correcta es la C."
   },
   {
    "q": "Como podemos capturar una excepción",
    "options": [
     "Incluir el código que puede provocar una excepción dentro del bloque try.",
     "Incluir el código que puede provocar una excepción dentro del bloque catch.",
     "Incluir el código que puede provocar una excepción dentro del bloque finally.",
     "Incluir el código que puede provocar una excepción dentro de un método exclusivo."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Incluir el código que puede provocar una excepción dentro del bloque try.\n\nSegún el material de estudio, concretamente en el apartado de captura de excepciones, para capturar y tratar una excepción se debe hacer uso de la estructura try/catch/finally. La teoría especifica de forma literal que dentro de try se pondrá todo el código que puede producir el error.\n\nLa opción B es falsa, ya que el bloque catch está destinado al tratamiento del error una vez capturado, no a contener el código que lo provoca.\n\nLa opción C es falsa, debido a que finally se usa para el código que debe ejecutarse siempre, se produzca o no una excepción.\n\nLa opción D es falsa, porque incluir el código en un método exclusivo no forma parte del mecanismo de captura de excepciones en Java.\n\nPor ello, la respuesta correcta es la A."
   },
   {
    "q": "El código fuente en java se identifica por:",
    "options": [
     "Usar la extensión .class",
     "Usar la extensión .doc",
     "Usar la extensión .ear",
     "Usar la extensión .java"
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Usar la extensión .java.\n\nSegún el material de estudio, concretamente en el apartado dedicado a los tipos de archivos empleados, se establece de forma literal que cuando utilizamos Java, el código fuente debe ser almacenado en un archivo de texto plano cuya extensión sea .java.\n\nLa opción A es falsa, ya que la extensión .class identifica al código intermedio o bytecode generado tras compilar el código fuente.\n\nLa opción C es falsa, debido a que la extensión .ear se utiliza para empaquetar módulos en aplicaciones empresariales.\n\nLa opción B es falsa porque .doc es una extensión ajena a los archivos empleados para programar en Java.\n\nPor tanto, la respuesta correcta es la D."
   },
   {
    "q": "El código intermedio compilado en java se identifica por:",
    "options": [
     "Usar la extensión .class",
     "Usar la extensión .doc",
     "Usar la extensión .ear",
     "Usar la extensión .java"
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Usar la extensión .class.\n\nSegún el material de estudio, concretamente en el apartado dedicado a los tipos de archivos empleados, se establece de forma literal que al compilar con éxito un programa Java se devolverá un archivo que contenga código intermedio o bytecode cuya extensión será .class.\n\nLa opción B es falsa porque .doc no corresponde a ningún tipo de archivo de programación Java.\n\nLa opción C es falsa, ya que .ear se emplea para empaquetar módulos empresariales y no para identificar el código intermedio.\n\nLa opción D es falsa, debido a que .java se utiliza para identificar el código fuente original.\n\nPor ello, la respuesta correcta es la A."
   },
   {
    "q": "El Pseudocódigo es",
    "options": [
     "Un lenguaje de programación",
     "Un lenguaje descriptivo para desarrollar algoritmos.",
     "Código binario o hexadecimal.",
     "Una estructura de control."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Un lenguaje descriptivo para desarrollar algoritmos.\n\nSegún el material de estudio, concretamente en los apartados dedicados al pseudocódigo, se define como un lenguaje intermedio similar al lenguaje natural cuyo objetivo principal es desarrollar algoritmos. La teoría detalla que permite describir y estructurar de manera clara la lógica de un programa antes de pasarlo a un lenguaje de programación específico.\n\nLa opción A es falsa, ya que el temario especifica expresamente que el pseudocódigo no es un lenguaje de programación.\n\nLa opción C es falsa, debido a que el pseudocódigo no tiene una traducción directa a código binario y no se ejecuta por sí mismo.\n\nLa opción D es falsa, porque el pseudocódigo utiliza estructuras de control, pero no es una estructura de control en sí mismo.\n\nPor tanto, la respuesta correcta es la B."
   },
   {
    "q": "En la utilización de los sistemas de ficheros, ¿Qué hace el método listFiles()?",
    "options": [
     "Comprueba si la ruta existe.",
     "Comprueba si es un directorio",
     "Obtiene un listado de ficheros que hay en la ruta.",
     "Obtiene el directorio padre."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. Obtiene un listado de ficheros que hay en la ruta.\n\nSegún el material de estudio, concretamente en las tablas que detallan las operaciones y métodos de la clase File, se establece de forma explícita que el método listFiles() obtiene un listado de tipo File de los ficheros que hay en la ruta.\n\nLa opción A es falsa, ya que para comprobar si la ruta existe se utiliza exists().\n\nLa opción B es falsa, debido a que para comprobar si una ruta corresponde a un directorio se usa isDirectory().\n\nLa opción D es falsa, porque el método empleado para obtener el directorio padre es getParent().\n\nPor ello, la respuesta correcta es la C."
   },
   {
    "q": "En una aplicación en java:",
    "options": [
     "Tiene que haber una clase denominada .x",
     "Es obligatorio usar paquetes.",
     "Tiene que haber un método main.",
     "Puede no haber ninguna clase."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. Tiene que haber un método main.\n\nSegún el material de estudio, concretamente en el apartado dedicado al método main, se establece explícitamente que cualquier aplicación debe tener un método main en una clase para indicar el punto de inicio. La teoría detalla que todos los programas en Java necesitan este punto de entrada para comenzar su ejecución.\n\nLa opción A es falsa, ya que en ningún punto del temario se exige una clase denominada .x.\n\nLa opción B es falsa, debido a que aunque los paquetes son recomendables para organizar el proyecto, no son obligatorios para que una aplicación básica pueda ejecutarse.\n\nLa opción D es falsa, porque en Java todo el código debe estar dentro de una clase.\n\nPor ello, la respuesta correcta es la C."
   },
   {
    "q": "Es habitual trabajar directamente con ficheros de tipo de datos",
    "options": [
     "De bytes o caracteres.",
     "De enteros.",
     "De cadena de caracteres.",
     "De hexadecimal."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. De bytes o caracteres.\n\nSegún el material de estudio, concretamente en los apartados dedicados a los tipos de flujo y los tipos de ficheros, se establece de forma explícita que la clasificación principal de los flujos para el manejo de información se divide en flujos de bytes y flujos de caracteres.\n\nLa opción C es incompleta, ya que aunque menciona las cadenas de caracteres, omite los ficheros de bytes, que son igualmente fundamentales.\n\nLas opciones B y D son falsas, puesto que enteros y hexadecimal no representan la clasificación base de los ficheros o flujos, aunque dentro de un fichero binario puedan almacenarse datos enteros.\n\nPor tanto, la respuesta correcta es la A."
   },
   {
    "q": "Estos, char, int, boolean y double, son:",
    "options": [
     "Constantes.",
     "Tipos de datos primitivos.",
     "Operadores.",
     "Ninguna de las anteriores."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Tipos de datos primitivos.\n\nSegún el material de estudio, concretamente en los apartados dedicados a los tipos de datos primitivos, se establece de forma explícita que int, double, char y boolean pertenecen a esta categoría básica de datos definida en el lenguaje por defecto.\n\nLa opción A es falsa, ya que las constantes son elementos que mantienen un valor fijo y se declaran usando variables inmutables, pero no son tipos de datos en sí.\n\nLa opción C es falsa, debido a que los operadores sirven para realizar operaciones aritméticas, lógicas o relacionales, no para definir el tipo de la información.\n\nAl ser correcta la opción B, la opción D queda descartada."
   },
   {
    "q": "Indica que controlador permite introducir texto en un campo",
    "options": [
     "Button.",
     "Label.",
     "Checkbox.",
     "TextField."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. TextField.\n\nSegún el material de estudio, concretamente en los apartados dedicados a los controles de interfaces gráficas, se define de forma literal al componente TextField como un campo para introducir texto.\n\nLa opción A es falsa, ya que Button es un botón destinado a realizar acciones al hacer clic.\n\nLa opción B es falsa, debido a que Label es una etiqueta de información usada para mostrar texto, no para introducirlo.\n\nLa opción C es falsa, porque Checkbox es un botón de selección que permite marcar o desmarcar opciones, no escribir texto.\n\nPor tanto, la respuesta correcta es la D."
   },
   {
    "q": "La estructura basada en bucles es:",
    "options": [
     "Secuencial.",
     "Alternativa.",
     "Iterativa.",
     "Ninguna de las anteriores."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. Iterativa.\n\nSegún el material de estudio, concretamente en los apartados dedicados a las estructuras de control, se establece de forma explícita que la estructura iterativa es la que crea un bucle en el que se repetirán las diferentes instrucciones mientras se cumpla una condición propuesta. El temario también se refiere a ellas como estructuras de repetición o bucles, como for, while o do while.\n\nLa opción A es falsa, ya que la estructura secuencial consiste simplemente en ejecutar una instrucción tras otra siguiendo el orden preasignado.\n\nLa opción B es falsa, debido a que la estructura alternativa corresponde a las condicionales como if/else o switch, que seleccionan un camino pero no repiten código.\n\nAl ser correcta la opción C, la opción D queda lógicamente descartada."
   },
   {
    "q": "La estructura de una clase está compuesta por:",
    "options": [
     "Solo variables",
     "Solo métodos",
     "Campos y métodos.",
     "Métodos y funciones."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. Campos y métodos.\n\nSegún el material de estudio, concretamente en el apartado dedicado a la estructura y miembros de una clase, se establece explícitamente que las clases se componen de dos partes: campos y métodos. La teoría detalla que los campos o atributos permiten guardar la información y propiedades que debe contener la clase, mientras que los métodos dotan de acciones a esa clase haciendo uso de dichos datos.\n\nLas opciones A y B son falsas, ya que afirmar que una clase está compuesta solo por variables o solo por métodos es incompleto.\n\nLa opción D es falsa, debido a que métodos y funciones hacen referencia a la misma categoría de comportamiento y omiten la parte estructural de almacenamiento de datos."
   },
   {
    "q": "La estructura if",
    "options": [
     "Permite hacer saltos incondicionales",
     "Permite ejecutar una parte de código según una condición.",
     "Permite ejecutar varias veces una parte de código.",
     "Solo se ejecuta una vez."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Permite ejecutar una parte de código según una condición.\n\nSegún el material de estudio, concretamente en el apartado dedicado a las estructuras de selección, la sentencia if sirve para evaluar una condición y, dependiendo del resultado, actuar de una cierta manera. Solo si la condición se cumple se ejecutará el bloque de instrucciones correspondiente.\n\nLa opción A es falsa, ya que los saltos incondicionales corresponden a sentencias como break y continue.\n\nLa opción C es falsa, debido a que ejecutar varias veces una parte de código corresponde a estructuras iterativas como for, while o do while.\n\nLa opción D es falsa, porque aunque un if no sea una estructura repetitiva, su función no es simplemente ejecutarse una vez, sino evaluar una condición."
   },
   {
    "q": "La notación Big-0",
    "options": [
     "Es un tipo de dato",
     "Permite medir la complejidad algorítmica.",
     "Es una herramienta para calcular los usuarios que puede soportar una aplicación",
     "Es una estructura de programación"
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Permite medir la complejidad algorítmica.\n\nSegún el material de estudio, concretamente en los apartados dedicados a la recursividad y complejidad algorítmica, se establece de forma explícita que la notación Big-O es la unidad de medida para estudiar el consumo de recursos de la complejidad algorítmica. Esta notación se emplea para valorar cómo se comporta un algoritmo en función del tamaño de los datos de entrada.\n\nLa opción A es falsa, ya que un tipo de dato sirve para definir el formato de la información almacenada.\n\nLa opción C es falsa, debido a que Big-O no es una herramienta práctica para calcular usuarios concurrentes.\n\nLa opción D es falsa, porque no es una estructura de programación, sino una métrica."
   },
   {
    "q": "Las clases abstractas:",
    "options": [
     "Pueden ser instanciadas normalmente.",
     "Pueden ser instanciadas per requieren de la palabra reservada abstract.",
     "No puede ser instanciada ni empleada de otro modo.",
     "No puede ser instanciada, pero sí empleada para la herencia."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. No puede ser instanciada, pero sí empleada para la herencia.\n\nSegún el material de estudio, concretamente en los apartados dedicados a las clases y métodos abstractos, se establece explícitamente que de una clase abstracta nunca se generan instancias. La teoría detalla que este tipo de clases sirve exclusivamente para la herencia, actuando como plantilla o superclase para indicar cómo deben implementarse los métodos en las clases hijas.\n\nLas opciones A y B son falsas, ya que una clase abstracta no puede instanciarse bajo ninguna circunstancia.\n\nLa opción C es falsa, debido a que aunque no puede instanciarse, sí puede y debe emplearse como base para la herencia."
   },
   {
    "q": "No es una forma de polimorfismo:",
    "options": [
     "Asignación polimorfa.",
     "Ejecución polimorfa.",
     "Herencia polimorfa.",
     "Todas las anteriores son incorrectas."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. Herencia polimorfa.\n\nSegún el material de estudio, concretamente en los apartados dedicados al polimorfismo, se establece de forma explícita que solo existen dos formas de polimorfismo: la asignación polimorfa y la ejecución polimorfa. Aunque el polimorfismo está estrechamente relacionado con la herencia, el concepto de herencia polimorfa no existe como forma reconocida.\n\nLa opción A es falsa, ya que sí es una forma válida de polimorfismo.\n\nLa opción B es falsa, debido a que también es una forma válida.\n\nAl existir una opción inventada, la opción D queda descartada."
   },
   {
    "q": "Para establecer cualquier conexión a una base de datos desde Java, es necesario:",
    "options": [
     "Emplear un driver específico.",
     "Emplear el objeto statement.",
     "Emplear una librería con ficheros .iso.",
     "Todas las anteriores son incorrectas."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Emplear un driver específico.\n\nSegún el material de estudio, concretamente en el apartado dedicado al establecimiento de la conexión, se establece literalmente que para establecer cualquier conexión a una base de datos desde Java es necesario usar un driver específico dependiendo del tipo de base de datos y proveedor.\n\nLa opción B es falsa, ya que el objeto Statement no se utiliza para establecer la conexión inicial, sino para operar con la base de datos una vez conectados.\n\nLa opción C es falsa, debido a que el temario especifica que los drivers son librerías en ficheros .jar, no .iso.\n\nPor ello, la respuesta correcta es la A."
   },
   {
    "q": "Para indicar a una clase que se almacene a una base de datos orientada a objetos, usaremos la etiqueta.",
    "options": [
     "@Entity",
     "@Embedded",
     "@Transient",
     "@Id"
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. @Entity.\n\nSegún el material de estudio, concretamente en el apartado dedicado a las clases persistentes, se establece de forma literal que para que la clase sea almacenada se tendrá que indicar la etiqueta @Entity antes de la definición de la clase. Esta anotación sirve para definir una clase como persistente dentro de la base de datos.\n\nLa opción B es falsa, ya que @Embedded se utiliza para incrustar una clase dentro de otra como campo.\n\nLa opción C es falsa, debido a que @Transient indica que un campo no se guardará en la base de datos.\n\nLa opción D es falsa, porque @Id se usa para definir el identificador único o clave primaria de un campo."
   },
   {
    "q": "Para montar la cadena de conexión ¿Que datos necesitamos?",
    "options": [
     "Solo el nombre de la base de datos.",
     "La URL de la base de datos, el usuario y la contraseña.",
     "El nombre de la base de datos y la tabla que queremos consultar.",
     "No hace falta ningún dato, el driver ya dispone de los datos para conectarse."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. La URL de la base de datos, el usuario y la contraseña.\n\nSegún el material de estudio, tanto en bases de datos orientadas a objetos como en relacionales, se necesitan estos datos fundamentales para poder conectarse. La teoría especifica que la conexión se crea haciendo uso de la URL, el usuario y la contraseña.\n\nLa opción A es falsa, ya que solo el nombre de la base de datos es insuficiente.\n\nLa opción C es falsa, debido a que la tabla que queremos consultar no forma parte de los parámetros de conexión, sino de las sentencias SQL posteriores.\n\nLa opción D es falsa, porque el driver no conoce automáticamente los datos concretos de conexión del servidor."
   },
   {
    "q": "Podemos decir de la herencia:",
    "options": [
     "Es una relación jerárquica entre una clase padre y una clase hija.",
     "En java solo se puede heredar de una superclase o clase padre.",
     "Las clases hijas o subclases heredan toda la funcionalidad de la clase padre.",
     "Todas las anteriores son correctas"
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Todas las anteriores son correctas.\n\nSegún el material de estudio, concretamente en el apartado dedicado a la herencia, todas las afirmaciones expuestas son ciertas. La herencia se define como una relación jerárquica entre una clase padre y una clase hija, en Java solo es posible una herencia simple de una única clase, y las clases hijas heredan la funcionalidad de la clase padre.\n\nLa opción A es correcta porque describe la naturaleza jerárquica de la herencia.\n\nLa opción B es correcta ya que Java no permite herencia múltiple entre clases.\n\nLa opción C es correcta porque las subclases heredan la funcionalidad de la superclase.\n\nAl ser válidas las tres afirmaciones, la respuesta global correcta es la D."
   },
   {
    "q": "Que campos de una clase no se guardaran en una base de datos orientada a objetos",
    "options": [
     "Todos los campos se guardan siempre.",
     "Los campos que se declaren como final, static, transient o lleve la etiqueta @Transient",
     "Los que tengan visibilidad privada.",
     "Los que lleven la etiqueta @FieldNotIncluded."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Los campos que se declaren como final, static, transient o lleve la etiqueta @Transient.\n\nSegún el material de estudio, concretamente en el apartado dedicado a los campos persistentes, se establece de forma explícita que todos los campos de una clase se guardarán en la base de datos por defecto, a excepción de aquellos declarados como final, static o transient, o si llevan la etiqueta @Transient.\n\nLa opción A es falsa, ya que el propio temario contempla excepciones.\n\nLa opción C es falsa, debido a que tener visibilidad privada no impide que el campo se persista; de hecho, suele ser la convención recomendada.\n\nLa opción D es falsa, porque @FieldNotIncluded no es una anotación estándar válida en JPA."
   },
   {
    "q": "Que tipos de recursividad existen:",
    "options": [
     "Simple, multiple, cruzada o anidada.",
     "Simple, multiple, cruzada o anillada.",
     "Doble, unificada, indirecta o anillada.",
     "Doble, anillada, simple o cruzada."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Simple, multiple, cruzada o anidada.\n\nSegún el material de estudio, concretamente en el apartado dedicado a los tipos de recursividad, se estipula de forma explícita que existen cuatro tipos principales: recursividad simple, múltiple, cruzada o indirecta, y anidada.\n\nLas opciones B, C y D son falsas porque introducen clasificaciones inventadas o erróneas, como anillada, doble o unificada, que no forman parte de la clasificación oficial."
   },
   {
    "q": "Queremos realizar las acciones de un semáforo, Verde para continuar, Amarillo y Rojo para parar. ¿Cómo se puede hacer?",
    "options": [
     "Con una estructura switch",
     "Con una estructura if-else",
     "Con una estructura if-else if",
     "Todas las anteriores son correctas."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Todas las anteriores son correctas.\n\nSegún el material de estudio, concretamente en los apartados dedicados a las estructuras de selección o alternativa, cualquiera de las tres opciones propuestas sirve para implementar la lógica de un semáforo.\n\nLa opción A es correcta porque switch permite evaluar el valor de una variable y definir distintos casos.\n\nLa opción B es correcta porque if-else permite evaluar una condición principal y una alternativa.\n\nLa opción C es correcta porque if-else if permite encadenar varias condiciones específicas.\n\nAl ser válidas las tres estructuras, la respuesta correcta es la D."
   },
   {
    "q": "Queremos sumar los 10 primeros números para que dé como resultado 55 ¿Qué código es correcto?",
    "options": [
     "for (int i = 1; i <= 10; i++) { resultado += i; }",
     "int i=1; while(i<10) { resultado += i; }",
     "int i=1;do { i++; resultado +=i; } while(i<=10);",
     "Todas las anteriores son correctas."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. for (int i = 1; i <= 10; i++) { resultado += i; }.\n\nSegún el material de estudio y los ejemplos prácticos de sumas iterativas, esta es la única opción que implementa correctamente la lógica. El bucle for inicializa i en 1, continúa mientras i sea menor o igual a 10 y acumula correctamente los valores del 1 al 10.\n\nLa opción B es falsa porque el bucle while carece de incremento dentro del bloque, lo que provocaría un bucle infinito.\n\nLa opción C es falsa porque incrementa i antes de sumar, perdiéndose el valor 1 y alterando la lógica del resultado.\n\nAl ser erróneas B y C, la opción D queda descartada."
   },
   {
    "q": "Se considera la plantilla o estructura del elemento principal de POO:",
    "options": [
     "Clase.",
     "Campo.",
     "Objeto.",
     "Ninguna de las anteriores es correcta."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Clase.\n\nSegún el material de estudio, concretamente en los apartados dedicados al concepto de clase, se establece de forma explícita que la clase es el elemento principal de la programación orientada a objetos y funciona como la plantilla o estructura con la cual se crean e instancian los objetos.\n\nLa opción B es falsa, ya que el campo es solo un elemento interno de la clase.\n\nLa opción C es falsa, debido a que el objeto es la instanciación práctica de la clase, no su plantilla.\n\nAl ser correcta la opción A, la opción D queda descartada."
   },
   {
    "q": "Se puede decir de un constructor que...",
    "options": [
     "Se encarga de crear instancias de objetos.",
     "Se encarga de destruir instancias de objetos.",
     "Un método personalizado que realizar una función concreta, por ejemplo, una suma.",
     "Es un atributo de una clase."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Se encarga de crear instancias de objetos.\n\nSegún el material de estudio, un constructor se define como un tipo especial de método que pertenece a una clase concreta y se utiliza para instanciar objetos que pertenecen a esta. También se describe como la subrutina que permite instanciar objetos a partir de una clase.\n\nLa opción B es falsa, ya que destruir objetos corresponde al concepto de destructor, que en Java se sustituye en la práctica por el recolector de basura.\n\nLa opción C es falsa, porque eso describe a un método personalizado, no a un constructor.\n\nLa opción D es falsa, debido a que un constructor es un método especial, no un atributo."
   },
   {
    "q": "Si queremos acceder al primer elemento de un array, usaremos...",
    "options": [
     "array[1]",
     "array[array.length]",
     "array[0]",
     "array[1][1]"
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. array[0].\n\nSegún el material de estudio, concretamente en los apartados dedicados al acceso y recorrido de arrays, se establece de forma explícita que el primer elemento tiene la posición 0. El índice de un array siempre comienza en 0 y termina en la cantidad total de elementos menos uno.\n\nLa opción A es falsa, ya que array[1] accede al segundo elemento.\n\nLa opción B es falsa, debido a que array.length devuelve el tamaño total, pero el último índice válido es length - 1.\n\nLa opción D es falsa porque corresponde a la sintaxis de un array multidimensional y, aun así, no señalaría el primer elemento absoluto."
   },
   {
    "q": "Todas las excepciones deben de heredar de:",
    "options": [
     "La clase que contiene el método main o cualquier subclase.",
     "La clase Throwable o cualquier subclase.",
     "La clase System o cualquier subclase.",
     "Ninguna de las anteriores."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. La clase Throwable o cualquier subclase.\n\nSegún el material de estudio, concretamente en el apartado dedicado a la jerarquía de excepciones, se establece de forma explícita que todas las excepciones tienen una jerarquía usando como raíz java.lang.Throwable y por debajo Exception y Error. La teoría detalla que, si se necesita definir una nueva excepción, esta ha de heredar obligatoriamente de Throwable o cualquiera de sus hijos.\n\nLa opción A es falsa, ya que la clase que contiene el método main solo actúa como punto de entrada del programa.\n\nLa opción C es falsa, debido a que System se emplea para el manejo de entrada y salida estándar, no para la jerarquía de excepciones.\n\nAl ser correcta la opción B, la opción D queda descartada."
   },
   {
    "q": "TreeSet",
    "options": [
     "No existe este tipo de colección",
     "Es una colección que permite tener elementos duplicados",
     "Los datos se organizan en forma de árbol jerárquico",
     "Usa la interfaz map."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. Los datos se organizan en forma de árbol jerárquico.\n\nSegún el material de estudio, concretamente en el apartado dedicado a las colecciones, se establece de forma explícita que TreeSet es una estructura en árbol binario. La teoría detalla que este tipo de estructura organiza jerárquicamente sus elementos y los mantiene ordenados según sus valores o un criterio definido.\n\nLa opción A es falsa, ya que TreeSet es una colección existente y ampliamente descrita en Java.\n\nLa opción B es falsa, debido a que al pertenecer a Set no permite elementos duplicados.\n\nLa opción D es falsa, porque TreeSet no usa Map, sino la interfaz Set."
   },
   {
    "q": "Un caso base es",
    "options": [
     "Una plantilla para hacer recursividad",
     "Una condición de terminación de la recursividad.",
     "Un ejemplo de recursividad.",
     "Ninguna de las anteriores"
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Una condición de terminación de la recursividad.\n\nSegún el material de estudio, concretamente en los apartados dedicados a la recursividad, se establece de forma explícita que al dividir un problema recursivo en subproblemas más pequeños es necesario plantear una condición de terminación para esos casos más pequeños, denominada caso base. El glosario también lo define como la parte de la recursividad que hace que termine el flujo de llamadas para evitar bucles infinitos.\n\nLa opción A es falsa, ya que no es una plantilla, sino una condición lógica concreta.\n\nLa opción C es falsa, debido a que no es un ejemplo, sino un componente estructural obligatorio.\n\nAl ser correcta la opción B, la opción D queda descartada."
   },
   {
    "q": "Una aplicación...",
    "options": [
     "No necesita manejar información.",
     "Necesita el manejo de información dependiendo de la funcionalidad.",
     "Necesita el manejo de información existiendo solo una entrada de datos.",
     "Necesita el manejo de información existiendo una entrada y salida de datos."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Necesita el manejo de información existiendo una entrada y salida de datos.\n\nSegún el material de estudio, concretamente en el resumen sobre estructuras de control, se establece de forma literal que cualquier programa necesita del manejo de información, siendo necesaria una entrada por donde recibe los datos y una salida para mostrar los datos hacia el usuario. La teoría enfatiza que todo programa interactúa con elementos externos tanto para entrada como para salida de información.\n\nLa opción A es falsa, ya que contradice el principio básico de que cualquier programa necesita manejar información.\n\nLa opción B es falsa, debido a que el manejo de información no es opcional, sino general a cualquier programa.\n\nLa opción C es falsa, porque ignora que además de entrada debe existir una salida de datos.\n\nPor ello, la respuesta correcta es la D."
   }
  ]
 },
 "unidad1": {
  "name": "Unidad 1: Introducción a la programación",
  "questions": [
   {
    "q": "Acoplamiento patológico:",
    "options": [
     "Se produce siempre que entre dos o más módulos se usen las mismas fuentes externas de datos.",
     "Se produce siempre que los módulos usen los mismos datos globales.",
     "Se produce siempre que un módulo acceda a otro para leer o modificar los datos internos del último.",
     "Todas las anteriores son correctas."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. Se produce siempre que un módulo acceda a otro para leer o modificar los datos internos del último.\nSegún el material de estudio, concretamente en el apartado dedicado a la cohesión y el acoplamiento dentro de la programación modular, el acoplamiento patológico o por contenido se define explícitamente como aquel que \"se produce siempre que un módulo acceda a otro para leer o modificar los datos internos del último\".\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que describe el acoplamiento externo, el cual ocurre cuando dos o más módulos usan las mismas fuentes externas de datos.\nLa opción B es falsa, debido a que define el acoplamiento global, que se da siempre que los módulos usan los mismos datos globales.\nAl ser únicamente correcta la C para el término consultado, la opción D también es incorrecta."
   },
   {
    "q": "Dentro de la simbología de los diagramas de flujo cuál de estas afirmaciones es falsa:",
    "options": [
     "Las operaciones que se vayan realizando deben de seguir un orden en concreto, y este orden se indica con flechas.",
     "Las decisiones se indican en un rombo donde pondremos tantas líneas de flujo como alternativas finales tengamos.",
     "Las operaciones de cálculo interno del programa se describen con una bandera.",
     "Cada uno de los diagramas de flujo comienzan y terminan con terminal que se representa con un óvalo o elipse."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. Las operaciones de cálculo interno del programa se describen con una bandera.\nEsta afirmación es la falsa porque, según el material de estudio correspondiente a la simbología de los diagramas de flujo, \"las operaciones de cálculo interno del programa se describen con un rectángulo\", no con una bandera.\nA modo de aclaración:\nLa opción A es verdadera.\nLa opción B es verdadera.\nLa opción D es verdadera."
   },
   {
    "q": "El valor Booleano:",
    "options": [
     "Es numérico.",
     "Es secuencial.",
     "Es modular.",
     "Ninguna de las anteriores."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Ninguna de las anteriores.\nSegún el material de estudio, un valor Booleano se define como un tipo con dos valores: verdadero o falso.\nAclaraciones:\nLa opción A es falsa.\nLa opción B es falsa.\nLa opción C es falsa."
   },
   {
    "q": "En la cohesión comunicacional:",
    "options": [
     "Los elementos software que constituyen el módulo tienen una sola tarea definida.",
     "La salida de una instrucción debe de coincidir de manera estricta con la entrada.",
     "Conviven varias actividades paralelas que no siguen un orden específico y que comparten los mismos datos de entrada y salida.",
     "Ninguna de las anteriores es correcta."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. Conviven varias actividades paralelas que no siguen un orden específico y que comparten los mismos datos de entrada y salida.\nSegún el material de estudio, se define literalmente así.\nAclaraciones:\nLa opción A es cohesión funcional.\nLa opción B es cohesión secuencial.\nLa opción D es incorrecta."
   },
   {
    "q": "En la cohesión lógica:",
    "options": [
     "Los elementos software que constituyen el módulo tienen una sola tarea definida.",
     "La salida de una instrucción debe de coincidir de manera estricta con la entrada.",
     "Conviven varias actividades paralelas que no siguen un orden específico y que comparten los mismos datos de entrada y salida.",
     "Ninguna de las anteriores."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Ninguna de las anteriores es correcta.\nSegún el material de estudio, la cohesión lógica se define como aquella en la que los elementos están destinados a realizar actividades de la misma categoría general.\nAclaraciones:\nLa opción A es funcional.\nLa opción B es secuencial.\nLa opción C es comunicacional."
   },
   {
    "q": "Es una representación gráfica de elementos y sus relaciones:",
    "options": [
     "Paradigma.",
     "Diagrama.",
     "Iteración",
     "Ninguna."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Diagrama.\nSegún el material de estudio, un diagrama es la representación gráfica de elementos y sus relaciones.\nAclaraciones:\nLa opción A es falsa.\nLa opción C es falsa."
   },
   {
    "q": "La cohesión es una cualidad de la estructura:",
    "options": [
     "Secuencial.",
     "Alternativa.",
     "Iterativa.",
     "Ninguna de las anteriores."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D.\nSegún el material de estudio, la cohesión es una cualidad de los módulos, no de estructuras de control.\nAclaraciones:\nLas otras opciones son tipos de estructuras de control."
   },
   {
    "q": "La cohesión funcional, secuencial y comunicacional son cohesiones:",
    "options": [
     "Procedurales.",
     "Fuertes.",
     "Débiles.",
     "Ninguna."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Fuertes.\nSegún el material de estudio, estas cohesiones pertenecen al grupo fuerte.\nAclaraciones:\nLa opción A es incorrecta.\nLa opción C es incorrecta."
   },
   {
    "q": "La estructura basada en bucles es:",
    "options": [
     "Secuencial.",
     "Alternativa.",
     "Iterativa.",
     "Ninguna."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. Iterativa.\nSegún el material de estudio, los bucles son estructuras iterativas.\nAclaraciones:\nLas demás no usan bucles."
   },
   {
    "q": "La programación surgió como un intento para:",
    "options": [
     "Automatizar procesos.",
     "Dividir problemas.",
     "Usar paradigmas.",
     "Ninguno."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Automatizar procesos.\nSegún el material de estudio, surgió para automatizar tareas.\nAclaraciones:\nLa opción B es programación modular.\nLa opción C es paradigma."
   }
  ]
 },
 "unidad2": {
  "name": "Unidad 2: POO",
  "questions": [
   {
    "q": "De una clase podemos extraer las … que necesitemos:",
    "options": [
     "Instancias.",
     "Abstracciones.",
     "Propiedades.",
     "Ninguna de las anteriores."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Instancias.\nSegún el material de estudio, una clase actúa como un modelo o plantilla de la cual \"podemos obtener la cantidad de objetos instanciados que se requieran\".\nEl temario especifica textualmente que cada una de las instancias (u objetos) \"son los resultados específicos extraídos a partir de él\".\n\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción B es falsa, ya que la abstracción no es un elemento físico o lógico que se extraiga repetidamente de una clase, sino un mecanismo o concepto que permite reducir la complejidad de los objetos minimizando la información a representar, dejando solo los aspectos fundamentales.\nLa opción C es falsa, debido a que las propiedades son los elementos que definen los atributos y forman parte de la estructura interna (miembros) con la que se diseña la propia clase, no son el producto resultante (los objetos) que se instancian o extraen a partir de dicho modelo."
   },
   {
    "q": "De una clase podemos obtener la cantidad de objetos instanciados que se requieran:",
    "options": [
     "Es cierto.",
     "Es falso.",
     "Es cierto, pero el número de las instancias es limitado.",
     "Ninguno de los anteriores, las clases no se instancian."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Es cierto.\nSegún el material de estudio, el enunciado es literalmente correcto, ya que se especifica textualmente que \"De una clase podemos obtener la cantidad de objetos instanciados que se requieran\".\nPor este motivo, una clase es considerada como una plantilla o modelo con el cual se pueden crear y definir todos esos objetos.\n\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción B es falsa, ya que el enunciado es una afirmación verdadera dentro de los conceptos básicos de la Programación Orientada a Objetos.\nLa opción C es falsa, debido a que el temario no establece que exista un límite estricto o predeterminado.\nLa opción D es falsa, porque las clases sí se instancian."
   },
   {
    "q": "El encapsulamiento:",
    "options": [
     "Agrupación en un mismo elemento de los datos y las operaciones relacionadas con estos.",
     "Mecanismo que permite reducir la complejidad de los objetos minimizando la información a representar, dejando solo los aspectos más relevantes",
     "Permite reutilizar el código de forma sencilla.",
     "Ninguna de las anteriores."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Agrupación en un mismo elemento de los datos y las operaciones relacionadas con estos.\nSegún el material de estudio, el encapsulamiento se define como la \"agrupación en un mismo elemento de los datos y las operaciones relacionadas con estos\".\nSu propósito es ocultar los datos y acceder mediante interfaces.\n\nAclaraciones:\nLa opción B describe abstracción.\nLa opción C describe reutilización."
   },
   {
    "q": "Elementos que actúan como variables propias de cada instancia de una clase y que definen un atributo de un objeto:",
    "options": [
     "Propiedad.",
     "Método.",
     "Constructor.",
     "Ninguna de las anteriores."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D.\nSegún el material de estudio, el término correcto es \"campo\".\n\nAclaraciones:\nLa opción A es acceso indirecto.\nLa opción B son acciones.\nLa opción C instancia objetos."
   },
   {
    "q": "En el área intermedia de los diagramas de clase:",
    "options": [
     "Se encuentra el Nombre de la clase.",
     "Se encuentra el Campos de la clase.",
     "Se encuentran los Métodos.",
     "Ninguna de las anteriores."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B.\nSegún el material, el área intermedia contiene los campos.\n\nEstructura:\nSuperior → nombre\nIntermedia → campos\nInferior → métodos"
   },
   {
    "q": "Es el elemento principal de POO:",
    "options": [
     "Clase.",
     "Campo.",
     "Objeto.",
     "Ninguna."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Clase.\nSegún el material, la clase es el elemento principal.\n\nAclaraciones:\nCampo → atributo\nObjeto → instancia"
   },
   {
    "q": "Están formados por datos primitivos:",
    "options": [
     "Objetos primitivos.",
     "Objetos instanciados.",
     "Objetos simples y compuestos.",
     "Ninguna."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C.\nSegún el material, los objetos simples y compuestos contienen datos primitivos.\n\nAclaraciones:\nA es incorrecto.\nB es genérico."
   },
   {
    "q": "La forma de declarar propiedades en Java:",
    "options": [
     "Es sencilla y permite reutilizar el código",
     "No es sencilla, pero permite reutilizar el código.",
     "No es sencilla ni permite reutilizar el código.",
     "Todas las anteriores son incorrectas, Java no ofrece mecanismos para declararlas."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D.\nSegún el material, Java no tiene mecanismo específico.\n\nSe usan campos + getters/setters."
   },
   {
    "q": "La visibilidad pública se representa con:",
    "options": [
     "+.",
     "-.",
     "#.",
     "&."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. +.\nSegún el material:\n+ → público\n- → privado\n# → protegido"
   },
   {
    "q": "No es una forma de polimorfismo:",
    "options": [
     "Asignación polimorfa.",
     "Ejecución polimorfa.",
     "Herencia polimorfa.",
     "Ninguna."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C.\nSegún el material, solo existen asignación y ejecución polimorfa.\n\nHerencia polimorfa no existe."
   }
  ]
 },
 "unidad3": {
  "name": "Unidad 3: Lenguajes",
  "questions": [
   {
    "q": ".war es una extensión que:",
    "options": [
     "Almacena texto plano.",
     "Almacena bytecode.",
     "Es un archivo comprimido con ZIP.",
     "Ninguna de las anteriores es correcta."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Ninguna de las anteriores es correcta.\nSegún el material de estudio, concretamente en el apartado donde se explican los tipos de archivos empleados en Java, la extensión .war (Web Application Archive) se define explícitamente como archivos que \"contienen aquellos archivos que conforman una aplicación web que se haya desarrollado con Java (Servlets, JSP, etc.) y, además, facilitan su despliegue\".\nComo esta definición no aparece en ninguna de las opciones anteriores, la correcta es la D.\nA modo de aclaración sobre a qué extensiones corresponden las demás opciones:\nLa opción A es falsa, ya que los archivos que se utilizan para almacenar el código fuente en texto plano son los que tienen la extensión .java.\nLa opción B es falsa, debido a que los archivos que contienen el código intermedio o bytecode son los que se generan con la extensión .class tras la compilación.\nLa opción C es falsa, porque el temario asocia textualmente el \"algoritmo de compresión Zip\" a los archivos con extensión .jar (Java Archive), los cuales sirven para empaquetar los .class y otros recursos."
   },
   {
    "q": "Código traducido para que pueda ser interpretado por el microprocesador:",
    "options": [
     "Código fuente.",
     "Código máquina.",
     "Código intermedio.",
     "Todas las anteriores son incorrectas."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Código máquina.\nSegún el material de estudio, concretamente en los conceptos fundamentales de los lenguajes de programación, el código máquina (también llamado código objeto) se define de forma explícita como el \"código traducido para que pueda ser interpretado por el microprocesador\".\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que el código fuente se define como el \"programa en lenguaje de alto nivel, aquel cercano al lenguaje humano y no reconocido por la computadora sin pasar por traducción\".\nLa opción C es falsa, debido a que el código intermedio (como el bytecode en Java) es un código generado por el compilador que \"no se puede ejecutar directamente en el sistema operativo\", sino que requiere de un elemento especial (como una máquina virtual) para llevar a cabo una segunda traducción que la máquina finalmente pueda entender.\nAl ser correcta la opción B, la opción D queda lógicamente descartada."
   },
   {
    "q": "CIL o MSIL es una forma de .NET de llamar a:",
    "options": [
     "El código fuente.",
     "El código intermedio.",
     "El código máquina.",
     "Ninguno de los anteriores es correcto."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. El código intermedio.\nSegún el material de estudio, concretamente al explicar cómo funcionan los compiladores modernos, se especifica textualmente que \"CIL o MSIL es como se le denominaría al código intermedio en el mundo .NET y la máquina virtual que lo traduciría sería CLR (Common Language Runtime)\".\nEste código intermedio es el equivalente al bytecode que se utiliza en el ecosistema de Java.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa.\nLa opción C es falsa.\nAl ser correcta la opción B, la opción D queda lógicamente descartada."
   },
   {
    "q": "El compilador de basura se ejecuta en varios pasos, el último de ellos es:",
    "options": [
     "Compilar el código.",
     "Borrar los objetos no referenciados.",
     "Compactar el espacio usado.",
     "Marcar los objetos de eliminación."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. Compactar el espacio usado.\nSegún el material de estudio, el proceso se ejecuta en tres pasos: marcado, borrado y compactación.\nLa compactación es el último paso.\nAclaraciones:\nLa opción A es falsa.\nLa opción B es paso intermedio.\nLa opción D es el primer paso."
   },
   {
    "q": "El lenguaje informático de alto nivel es aquel que:",
    "options": [
     "El microprocesador lee.",
     "Es semejante al humano.",
     "Se encuentra compilado.",
     "Ninguna de las anteriores."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Es semejante al humano.\nSegún el material de estudio, son lenguajes cercanos al lenguaje humano.\nAclaraciones:\nLa opción A es código máquina.\nLa opción C no define el nivel."
   },
   {
    "q": "En la configuración de NetBeans Keymap permite:",
    "options": [
     "Podremos elegir el tipo de simbología y la tipografía que utiliza el editor.",
     "Permite establecer shortcuts.",
     "Permite configurar como se comportará el depurador.",
     "Todas las anteriores son incorrectas."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B.\nKeymap permite establecer shortcuts.\nAclaraciones:\nA es Fonts & Colors.\nC es configuración Java."
   },
   {
    "q": "Es una versión de Java:",
    "options": [
     "J2ME.",
     "J2SE.",
     "J2EE.",
     "Todas las anteriores son correctas."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D.\nJ2ME, J2SE y J2EE son versiones de Java."
   },
   {
    "q": "GNU General Public License, version 2 es la licencia de:",
    "options": [
     "JDK.",
     "Java.",
     "OpenJDK.",
     "JRE."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. OpenJDK.\nSegún el material de estudio, OpenJDK usa GPL v2.\nAclaraciones:\nOracle JDK usa otra licencia."
   },
   {
    "q": "Un compilador JIT:",
    "options": [
     "Permite compilar directamente lenguaje de alto nivel.",
     "Nos permite ahorrar tiempo al evitar que traduzcamos varias veces el mismo código.",
     "Permite codificar código intermedio.",
     "Ninguna de las anteriores"
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B.\nEl JIT mejora rendimiento evitando traducciones repetidas.\nAclaraciones:\nA es falso.\nC es incorrecto."
   },
   {
    "q": "Una desventaja del recolector de basura es:",
    "options": [
     "No se puede ejecutar regularmente.",
     "Consume recursos mientras se ejecuta.",
     "Solo se puede ejecutar cuando no queda memoria libre.",
     "Ninguna de las anteriores."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B.\nConsume recursos y afecta rendimiento.\nAclaraciones:\nA y C son falsas."
   }
  ]
 },
 "unidad4": {
  "name": "Unidad 4: Elementos",
  "questions": [
   {
    "q": "Estos ,continue, default, else y try, son:",
    "options": [
     "Palabras reservadas.",
     "Notaciones.",
     "Constantes.",
     "Secuencias de escape."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Palabras reservadas.\nSegún el material de estudio, los términos continue, default, else y try forman parte explícita de la lista de palabras reservadas del lenguaje de programación Java. Estas palabras cuentan con su propio significado reservado por el sistema, por lo que el temario advierte explícitamente que \"no se pueden utilizar como identificadores en los programas\".\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción B es falsa, ya que las notaciones hacen referencia a los sistemas de signos o convenciones de escritura (como lowerCamelCase, UpperCamelCase o SCREAMING_SNAKE_CASE) que se utilizan para nombrar o representar elementos específicos.\nLa opción C es falsa, debido a que las constantes son elementos que mantienen un valor fijo a lo largo de toda la ejecución del programa y, por recomendación, deben escribirse con todas las letras en mayúsculas separadas por guiones bajos.\nLa opción D es falsa, porque las secuencias de escape son combinaciones de caracteres que empiezan por una barra invertida (como \\n, \\t, \\b o \\\") y se utilizan en variables de texto para representar un retorno de carro, tabulaciones o comillas sin que interfieran en el código."
   },
   {
    "q": "Estos, <, %, !, y ||, son:",
    "options": [
     "Constantes.",
     "Tipos de datos primitivos.",
     "Operadores.",
     "Variables."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. Operadores.\nSegún el material de estudio, concretamente en el apartado dedicado a los operadores y expresiones, los símbolos <, %, ! y || se encuentran clasificados explícitamente dentro de la tabla de operadores. El temario especifica que los operadores sirven para realizar operaciones con las variables y clasifica a estos símbolos de la siguiente manera:\n< es un operador de relaciones (menor).\n% es un operador aritmético (resto o módulo).\n! es un operador unario (negación lógica).\n|| es un operador lógico (o lógico o disyunción).\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que las constantes son elementos que mantienen un mismo valor fijo a lo largo de toda la vida del programa.\nLa opción B es falsa, debido a que los tipos de datos primitivos (como byte, int, float, boolean, char, etc.) son los formatos predefinidos en el lenguaje para indicar qué tipo de valores podrá contener una variable.\nLa opción D es falsa, porque las variables son elementos que permiten almacenar valores en la memoria principal mientras el programa se está ejecutando, mientras que los símbolos por los que se pregunta sirven precisamente para operar o realizar cálculos lógicos y aritméticos con estas variables."
   },
   {
    "q": "Estos, char, int, boolean y double, son:",
    "options": [
     "Constantes.",
     "Tipos de datos primitivos.",
     "Operadores.",
     "Ninguna de las anteriores."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Tipos de datos primitivos.\nSegún el material de estudio, concretamente en el apartado dedicado a los tipos de datos, char, int, boolean y double se encuentran clasificados explícitamente dentro de la tabla de tipos de datos primitivos. El temario detalla que los datos primitivos \"son aquellos que ya están definidos en el lenguaje por defecto, por lo que, para referenciarlos, hay que utilizar una palabra reservada\".\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que las constantes se definen como elementos que mantienen un mismo valor fijo a lo largo de toda la vida de ejecución del programa y, por convención y recomendación, se nombran con todas las letras en mayúsculas separadas por guiones bajos.\nLa opción C es falsa, debido a que los operadores son los símbolos (como +, -, <, %, ||, etc.) que sirven para realizar operaciones lógicas, relacionales y aritméticas con las variables o valores, no los tipos de formato que definen a dichas variables.\nAl ser correcta la opción B, la opción D queda lógicamente descartada."
   },
   {
    "q": "Las palabras reservadas son:",
    "options": [
     "Palabras que cuentan con su propio significado, por lo que no se pueden utilizar como identificadores en los programas.",
     "Palabras que permiten realizar operaciones con las variables explicadas anteriormente.",
     "Palabras que, a lo largo de la vida del programa, mantienen un mismo valor.",
     "Ninguna de las anteriores."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Palabras que cuentan con su propio significado, por lo que no se pueden utilizar como identificadores en los programas.\nSegún el material de estudio, concretamente en el resumen de los elementos de un programa informático, las palabras reservadas se definen textualmente como aquellas \"palabras que cuentan con su propio significado, por lo que no se pueden utilizar como identificadores en los programas\".\nA modo de aclaración sobre a qué conceptos corresponden las demás opciones:\nLa opción B es falsa, ya que los elementos \"que permiten realizar operaciones con las variables\" son los operadores.\nLa opción C es falsa, debido a que los elementos \"que, a lo largo de la vida del programa, mantienen un mismo valor\" se denominan constantes.\nAl ser correcta la opción A, la opción D queda lógicamente descartada."
   },
   {
    "q": "Los comentarios pueden iniciarse con la marca:",
    "options": [
     "//.",
     "/*.",
     "/**.",
     "Todas las anteriores son correctas."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Todas las anteriores son correctas.\nSegún el material de estudio, concretamente en el apartado que explica los tipos de comentarios en Java, se establece que los comentarios pueden iniciarse de las tres formas mencionadas dependiendo de su propósito:\nOpción A (//): Se utiliza para dar inicio a los comentarios de una línea, los cuales sirven para añadir una explicación breve al código.\nOpción B (/*): Se utiliza para iniciar los comentarios de varias líneas (que terminan con */), los cuales también sirven para añadir explicaciones más extensas al código.\nOpción C (/**): Es la marca que inicia los comentarios de documentación (y terminan con */), que son aquellos de varias líneas utilizados por el programa javadoc para generar de forma automática la documentación del código.\nAl ser válidas las tres marcas para iniciar diferentes tipos de comentarios dentro del lenguaje, la opción correcta es la D que engloba a todas las anteriores."
   },
   {
    "q": "Los datos primitivos al realizar casting pueden ser:",
    "options": [
     "Declarados y no declarados.",
     "Implícitos y explícitos.",
     "Autoboxing y unboxing.",
     "Compilatorio y compilado."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Implícitos y explícitos.\nSegún el material de estudio, concretamente en el apartado dedicado a las conversiones de tipo (casting), se especifica explícitamente que estas pueden ser de dos tipos: implícitas (suceden cuando se lleva a cabo una operación de asignación sin declarar el tipo de conversión a realizar) y explícitas (se llevan a cabo colocando primero el tipo de variable destino y después el dato origen de la conversión).\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que los términos \"declarados y no declarados\" no corresponden a ninguna clasificación válida para el casting dentro del temario.\nLa opción C es falsa, debido a que el autoboxing y unboxing no definen el casting entre tipos de datos primitivos, sino que son los conceptos utilizados para referirse a la conversión automática que ocurre entre un dato de tipo primitivo y su correspondiente clase envoltorio (Wrapper Class).\nLa opción D es falsa, porque los términos relacionados con la compilación se refieren al proceso de traducción del código fuente o al tipo de lenguaje de programación (interpretado o compilado), no a la conversión de valores entre tipos de datos."
   },
   {
    "q": "Palabras que cuentan con su propio significado, por lo que no se pueden utilizar como identificadores en los programas:",
    "options": [
     "Constantes.",
     "Identificadores.",
     "String.",
     "Ninguna de las anteriores."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Ninguna de las anteriores.\nSegún el material de estudio, concretamente en la definición de los elementos de un programa informático, la frase \"Palabras que cuentan con su propio significado, por lo que no se pueden utilizar como identificadores en los programas\" es la definición exacta de las palabras reservadas. Como este concepto no aparece entre las opciones A, B y C, la opción correcta es la D.\nA modo de aclaración sobre a qué conceptos corresponden las demás opciones:\nLa opción A es falsa, ya que las constantes son elementos que, a lo largo de la vida del programa, mantienen un mismo valor fijo.\nLa opción B es falsa, debido a que los identificadores son precisamente las secuencias de caracteres (nombres o etiquetas) que el programador inventa y utiliza para denominar a los distintos elementos del programa (como variables, clases, métodos, etc.). Las palabras reservadas no pueden usarse como identificadores.\nLa opción C es falsa, porque un String es un tipo de objeto o clase que se utiliza en Java para almacenar y manejar de forma cómoda cadenas de caracteres (textos)."
   },
   {
    "q": "Sistemas de signos destinado a representar símbolos o conceptos especiales por pertenecer a campos específicos y por lo tanto no encontrarse en el lenguaje general:",
    "options": [
     "lowercase.",
     "UpperCamelCase.",
     "Datos primitivos.",
     "Notación."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Notación.\nEl material de estudio define explícitamente la notación como los \"sistemas de signos destinado a representar símbolos o conceptos especiales por pertenecer a campos específicos y por lo tanto no encontrarse en el lenguaje general\".\nA modo de aclaración sobre a qué conceptos corresponden las demás opciones:\nLa opción A es falsa, ya que lowercase hace referencia a una convención de escritura donde \"las palabras se juntan para evitar espacios y todo en minúsculas\".\nLa opción B es falsa, debido a que UpperCamelCase es otra convención de escritura en la que \"las palabras se juntan para evitar espacios y se distinguen entre ellas con mayúsculas en la primera letra de cada palabra\".\nLa opción C es falsa, porque los datos primitivos se refieren a los tipos de datos que \"ya están definidos en el lenguaje por defecto, por lo que, para referenciarlos, hay que utilizar las palabras reservadas\"."
   },
   {
    "q": "Un identificador puede emplear el símbolo:",
    "options": [
     "&.",
     "%.",
     "$.",
     "#."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. $.\nSegún el material de estudio, concretamente en el apartado de las reglas para formar identificadores (los nombres que se dan a variables, clases, métodos, etc.), se establece explícitamente que \"solo pueden usarse letras (a-Z), dígitos (0-9), el símbolo dólar ($) o el guion bajo (_)\".\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLas opciones A (&), B (%) y D (#) son falsas, ya que ninguno de estos caracteres especiales está permitido por las reglas de sintaxis de Java para nombrar un identificador. Únicamente el símbolo del dólar ($) y el guion bajo (_) son los símbolos especiales válidos para este propósito."
   },
   {
    "q": "Un paquete paquetes:",
    "options": [
     "Identifica las clases cuyas características sean comunes y las agrupa.",
     "Mantiene independientes las declaraciones que son realizadas en un paquete de las que existen en otros paquetes.",
     "Puede controlar la visibilidad de los elementos contenidos en él.",
     "Todas las anteriores son correctas."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Todas las anteriores son correctas.\nSegún el material de estudio, concretamente en el apartado dedicado a los paquetes como elementos de un programa informático en Java, se enumeran explícitamente estas tres características como las ventajas principales de este mecanismo para conseguir la encapsulación y la modularidad.\nA modo de aclaración sobre por qué las opciones A, B y C son afirmaciones verdaderas:\nLa opción A es correcta, ya que el uso de paquetes \"identifica las clases cuyas características sean comunes y las agrupa\".\nLa opción B es correcta, debido a que \"mantiene independientes las declaraciones que son realizadas en un paquete de las que existen en otros paquetes\", lo cual permite al programador utilizar los mismos identificadores en distintos paquetes si fuera necesario.\nLa opción C es correcta, porque mediante los paquetes se puede \"controlar la visibilidad de los paquetes, y esto afecta a aquello elementos contenidos en él\", facilitando de este modo un mecanismo de control de acceso."
   }
  ]
 },
 "unidad5": {
  "name": "Unidad 5: Depuración",
  "questions": [
   {
    "q": "La depuración:",
    "options": [
     "Es el proceso encargado de hacer pruebas unitarias.",
     "Permite inspeccionar el código para eliminar posibles errores.",
     "Determinar el resultado de la aplicación según la entrada de datos.",
     "Todas las anteriores son correctas."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D."
   },
   {
    "q": "La entrada de datos puede ser:",
    "options": [
     "Mediante argumentos.",
     "Por consola.",
     "Otros.",
     "Todas las opciones son correctas."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Todas las opciones son correctas.\nSegún el material de estudio, la entrada de información a un programa puede provenir de diversas fuentes y realizarse mediante distintas alternativas.\nA modo de aclaración sobre por qué las opciones A, B y C son afirmaciones verdaderas:\nLa opción A es correcta, ya que los datos pueden ser cargados y transferidos al programa en el momento de ejecutarse por primera vez la aplicación mediante el parámetro args del método main.\nLa opción B es correcta, debido a que se puede interactuar con el usuario para obtener datos a partir del teclado usando el flujo estándar de entrada System.in o clases facilitadoras como Scanner en tiempo de ejecución.\nLa opción C es correcta, porque el temario especifica en las unidades más avanzadas que cualquier entrada de información también puede realizarse mediante otros elementos externos, como por ejemplo a través de un fichero, una red, etc.\nPor lo tanto, al ser válidas y posibles todas las alternativas mencionadas, la opción D que las engloba a todas es la respuesta acertada."
   },
   {
    "q": "La estructura for:",
    "options": [
     "Es una estructura de repetición o iterativa.",
     "Es una estructura condicional.",
     "Es una estructura de salto incondicional.",
     "Es una estructura de flujo."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Es una estructura de repetición o iterativa.\nSegún el material de estudio, concretamente en el apartado dedicado a las estructuras de control, la sentencia for se clasifica de forma explícita como una estructura de repetición (iterativa) o bucle. El temario detalla que esta estructura se utiliza \"si queremos iterar sobre un rango de valores\" para ejecutar repetidamente un bloque de instrucciones.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción B es falsa, ya que las estructuras condicionales o de selección son aquellas que evalúan una condición para decidir qué camino tomar, como es el caso de if, else, else if y switch.\nLa opción C es falsa, debido a que las estructuras de salto incondicional corresponden a las sentencias break y continue, las cuales permiten interrumpir o saltar partes del código.\nLa opción D es falsa, porque aunque todas estas sentencias sirven para alterar el orden del flujo de ejecución del programa, la clasificación específica, exacta y formal para el for en el temario es la de estructura de repetición o iterativa."
   },
   {
    "q": "La estructura if:",
    "options": [
     "Permite hacer saltos incondicionales",
     "Permite ejecutar una parte de código según una condición.",
     "Permite ejecutar varias veces una parte de código.",
     "Solo se ejecuta una vez."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Permite ejecutar una parte de código según una condición.\nSegún el material de estudio, concretamente en el apartado dedicado a las estructuras de selección o condicionales, la sentencia if se define literalmente como aquella que \"sirve para evaluar una condición, y dependiendo del resultado, actuar de una cierta manera\". El resumen del temario corrobora esto indicando que el if \"aplica el código a ejecutar si se cumple una condición\".\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que las estructuras que permiten hacer saltos incondicionales para interrumpir el flujo natural de ejecución son las sentencias break y continue.\nLa opción C es falsa, debido a que ejecutar repetidamente un bloque de instrucciones es el propósito exclusivo de las estructuras de repetición o iterativas, como son el for, el while y el do while.\nLa opción D es inexacta y falsa, porque aunque un bloque if se evalúa al pasar por él secuencialmente, su función no es limitar la ejecución a solo una vez. De hecho, si un if está dentro de un bucle iterativo, se ejecutará múltiples veces. Su característica definitoria es condicionar si el código se ejecuta o no en base a un resultado booleano."
   },
   {
    "q": "La salida de datos por consola en Java se emplea:",
    "options": [
     "System.out por defecto.",
     "System.in por defecto.",
     "System.out por defecto y System.err para salidas de error.",
     "Todas las opciones son correctas."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. System.out por defecto y System.err para salidas de error.\nSegún el material de estudio, concretamente en el resumen sobre el manejo de información, se establece explícitamente que \"Para la salida de datos usaremos el flujo estándar de la consola con System.out por defecto o System.err para salidas de error\". El temario detalla que System.out es la pantalla por defecto para imprimir datos, mientras que System.err funciona de la misma manera pero está destinado a mostrar los mensajes de error.\nA modo de aclaración sobre por qué las demás opciones son incorrectas o inexactas:\nLa opción A es incompleta, ya que, aunque System.out es efectivamente la salida por defecto, la opción C refleja de forma mucho más precisa y completa la teoría al incluir la salida de errores.\nLa opción B es falsa, debido a que System.in es el flujo estándar de entrada de datos, no de salida.\nAl ser falsa la opción B, la opción D queda lógicamente descartada."
   },
   {
    "q": "La sentencia break permite:",
    "options": [
     "Parar la ejecución de un bucle para ejecutar la próxima instrucción fuera del bucle.",
     "Salta una interacción",
     "Rompe la ejecución y detiene la aplicación.",
     "Ninguna de las anteriores es correcta."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Parar la ejecución de un bucle para ejecutar la próxima instrucción fuera del bucle.\nSegún el material de estudio, concretamente en el apartado dedicado a las estructuras de salto incondicional, se establece literalmente que utilizando la sentencia break \"podemos parar la ejecución de un bucle para avanzar a la próxima instrucción que haya después del bucle\". Es decir, interrumpe la ejecución del bloque de código iterativo actual y hace un salto a la siguiente instrucción fuera de ese contexto.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción B es falsa, ya que la estructura que detiene solamente la iteración actual para saltar a la próxima iteración de un bucle es la sentencia continue.\nLa opción C es falsa, debido a que el break rompe únicamente la ejecución del bucle o del bloque switch en el que se encuentre anidado, pero no detiene la ejecución completa de la aplicación.\nAl ser afirmativa y exacta la opción A, la opción D queda lógicamente descartada."
   },
   {
    "q": "Qué hace el siguiente código:",
    "image": "/img/pregunta7.png",
    "options": [
     "Según el valor de la variable opciones ejecutara solo el código de uno de los valores ‘a’, ‘b’, ‘c’ o ‘d’.",
     "Según el valor de la variable opciones ejecutará solo el código de uno de los valores que no sean ni ‘a’, ‘b’, ‘c’ y ‘d’.",
     "Ejecutará el código de la opciones ‘a’, ‘b’, ‘c’ y ‘d’",
     "Si la variable opciones es verdadera, ejecutará cada parte de las opciones."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Según el valor de la variable opciones ejecutará solo el código de uno de los valores ‘a’, ‘b’, ‘c’ o ‘d’.\nComo no se ha incluido el fragmento de código en el enunciado, no es posible confirmarlo con certeza absoluta. Sin embargo, basándonos en el planteamiento de las opciones y en el contenido habitual del temario, lo más probable es que la pregunta haga referencia a una estructura de selección múltiple, concretamente a una sentencia switch o a un bloque if-else if que evalúa la variable opciones.\nSegún el material de estudio, si el código es un bloque switch bien formado que contiene la sentencia break al final de cada caso, o si se trata de una estructura if-else if, el programa evaluará la variable y ejecutará solo el bloque de instrucciones correspondiente al valor coincidente. El uso de break sirve precisamente para interrumpir la ejecución de ese bloque y evitar que se ejecuten los demás.\nA modo de aclaración sobre por qué las demás opciones serían incorrectas en ese escenario:\nLa opción B es falsa, ya que describe el comportamiento de un caso por defecto o default, no el funcionamiento general del bloque para los valores ‘a’, ‘b’, ‘c’ o ‘d’.\nLa opción C solo sería correcta si se tratara de una sentencia switch en la que se hubieran omitido los break, ya que en ese caso se produciría una ejecución en cascada de los casos siguientes.\nLa opción D es falsa, debido a que no depende de que la variable opciones sea verdadera o falsa, sino del valor concreto que contenga y de la estructura condicional utilizada.\nPor ello, y tomando como referencia la forma correcta y estándar de este tipo de estructuras en Java, la opción más probable es la A."
   },
   {
    "q": "Qué hace el siguiente código.",
    "image": "/img/pregunta8.png",
    "options": [
     "Solo se ejecutará la instrucción i++.",
     "Se imprimirá por pantalla 10 veces.",
     "Se ejecutará 10 veces la instrucción de imprimir y 10 veces la instrucción i++",
     "No hará nada."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la A. Se ejecutará i++."
   },
   {
    "q": "Qué método permite obtener una línea completa por teclado.",
    "options": [
     "Next().",
     "nextLine().",
     "hasNext().",
     "hasNextInt()."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. nextLine().\nSegún el material de estudio, concretamente en el apartado dedicado a la clase Scanner para la lectura de datos, el método nextLine() se define explícitamente como aquel que devuelve como un String la línea completa.\nA modo de aclaración sobre por qué las demás opciones son incorrectas, el temario detalla el funcionamiento exacto de cada uno de estos métodos:\nLa opción A es falsa, ya que next() no obtiene la línea completa, sino que únicamente devuelve como un String el siguiente token, es decir, normalmente una sola palabra hasta encontrar un espacio en blanco.\nLa opción C es falsa, debido a que hasNext() no sirve para extraer o leer un texto introducido por teclado, sino que es un método de comprobación que retorna true en caso de que el escáner pueda devolver otro token.\nLa opción D es falsa, porque hasNextInt() es también un método lógico de validación que devuelve true solo si se puede interpretar el siguiente token como un valor entero. No sirve para capturar líneas de texto."
   },
   {
    "q": "Una aplicación…",
    "options": [
     "No necesita manejar información.",
     "Necesita el manejo de información dependiendo de la funcionalidad.",
     "Necesita el manejo de información existiendo solo una entrada de datos.",
     "Necesita el manejo de información existiendo una entrada y salida de datos."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Necesita el manejo de información existiendo una entrada y salida de datos.\nSegún el material de estudio, concretamente en el resumen de la unidad sobre estructuras de control y el manejo de información, se establece de forma explícita que \"Cualquier programa necesita del manejo de información siendo necesario una entrada por donde recibe los datos y una salida para mostrar los datos hacia el usuario\".\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que el temario indica textualmente que cualquier programa necesita de este manejo de información.\nLa opción B es incompleta, debido a que aunque el manejo de información dependa de la funcionalidad, todas las aplicaciones sin excepción requieren una entrada y una salida de datos como mínimo.\nLa opción C es parcial e incorrecta, porque no solo necesita una entrada, sino que también requiere obligatoriamente una salida para que el usuario reciba los resultados del procesamiento."
   }
  ]
 },
 "unidad6": {
  "name": "Unidad 6: Campos",
  "questions": [
   {
    "q": "¿Cuál es la palabra reservada que convierte a un campo en común entre todos los objetos de una clase?",
    "options": [
     "Static.",
     "getter.",
     "setter.",
     "Todas las anteriores son incorrectas."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Static.\nSegún el material de estudio, concretamente en el apartado dedicado a los campos o atributos de una clase, se especifica que \"se puede incluir la palabra reservada static para hacer ese campo común entre todos los objetos de esa clase\". El glosario del temario también lo define textualmente como la palabra reservada que convierte la visibilidad en un campo común entre todos los objetos de esa clase. A estos elementos se les denomina campos estáticos, campos de clase o variables de clase.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción B es falsa, ya que un getter u observador no es una palabra reservada para declarar campos comunes, sino el tipo de método que permite consultar o leer el valor de un campo.\nLa opción C es falsa, debido a que un setter o modificador hace referencia al método utilizado para modificar o establecer el valor de un campo.\nAl ser correcta la opción A, la opción D queda lógicamente descartada."
   },
   {
    "q": "Garbage collector es un mecanismo de:",
    "options": [
     "C++.",
     "Delphi.",
     "Java.",
     "Ninguna de las anteriores."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. Java.\nSegún el material de estudio, concretamente en los apartados donde se explican las características de Java y el uso de destructores, se establece que el recolector de basura o garbage collector es un mecanismo fundamental y propio de Java. Este elemento se encarga de gestionar automáticamente la memoria, buscando y liberando el espacio de aquellos objetos que ya no están siendo utilizados o se han quedado sin referencias en la memoria.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLas opciones A y B son falsas, ya que el temario contrasta explícitamente a Java con estos dos lenguajes. Se menciona que, a diferencia de Java, en lenguajes como C++ o Delphi es necesario que el programador gestione la memoria de forma manual definiendo métodos destructores para liberar los recursos asignados.\nAl ser correcta la opción C, la opción D queda lógicamente descartada."
   },
   {
    "q": "Jfreechar es:",
    "options": [
     "Un tipo de libreria.",
     "Un tipo de dato.",
     "Un tipo de llamada para métodos.",
     "Un tipo de mecanismo de Java."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Un tipo de libreria.\nSegún el material de estudio, concretamente en el apartado donde se enumeran las librerías más usadas al programar en Java, Jfreechar se define explícitamente como una librería para graficar datos, permite hacer diferentes tipos de gráficos y pasarlos a imagen.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción B es falsa, ya que los tipos de datos en Java se clasifican en primitivos o estructurados, pero Jfreechar no es un formato de dato.\nLa opción C es falsa, debido a que las llamadas a métodos son las invocaciones a funciones o acciones concretas que puede realizar una clase, no el nombre de un conjunto de paquetes completo como lo es una librería.\nLa opción D es falsa, porque al hablar de un mecanismo de Java, el temario suele referirse a elementos estructurales o internos de gestión del propio lenguaje, como por ejemplo el recolector de basura, mientras que Jfreechar es un recurso externo que se integra para aportar una funcionalidad gráfica concreta."
   },
   {
    "q": "Los campos también pueden ser llamados:",
    "options": [
     "Atributos.",
     "Variables.",
     "Fields.",
     "Todas las anteriores son correctas."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Todas las anteriores son correctas.\nSegún el material de estudio, concretamente en el apartado que explica la estructura y los miembros de una clase, se establece de forma explícita que a los campos se les denomina también atributos, variables o fields.\nEstos elementos son los encargados de guardar la información o las propiedades que debe contener la clase y, por tanto, el objeto instanciado.\nAl ser válidas las opciones A, B y C como sinónimos reconocidos por el temario, la opción D es la respuesta acertada que las engloba a todas."
   },
   {
    "q": "Los métodos pueden operar devolviendo algún resultado o sin tener que devolver ningún valor, indicando ___ en la declaración del método.:",
    "options": [
     "Null.",
     "Void.",
     "0.",
     "000."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Void.\nSegún el material de estudio, concretamente en el apartado sobre la declaración de métodos y valores de retorno, se establece explícitamente que los métodos pueden operar sin tener que devolver ningún valor o devolviendo algún resultado. Para ello se indicará void en la declaración del método para que no devuelva nada.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que null es una palabra reservada en Java que se utiliza para indicar que una variable de tipo referencia está vacía o no apunta a ninguna dirección de memoria, pero no se usa en la cabecera de un método para definir su tipo de retorno.\nLas opciones C y D son falsas, porque son valores numéricos enteros y no palabras reservadas de la sintaxis de Java utilizadas para declarar la cabecera o el valor de retorno de un método. Si un método devolviera un 0, su tipo de retorno declarado debería ser int u otro tipo numérico, no el propio número cero."
   },
   {
    "q": "Para instanciar un objeto solo será necesario indicar este operador junto al nombre de clase:",
    "options": [
     "&.",
     "%.",
     "$.",
     "Ninguno de los anteriores."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Ninguno de los anteriores.\nSegún el material de estudio, concretamente en el apartado dedicado a los constructores y la instanciación de objetos, se establece de forma literal que para instanciar un objeto solo será necesario indicar el operador new junto al nombre de clase. Puesto que la palabra reservada new no se encuentra entre las alternativas dadas, la opción acertada es la D.\nA modo de aclaración sobre la función real en Java de los símbolos presentados en las demás opciones:\nLa opción A es falsa, ya que este símbolo actúa como operador lógico o como operador a nivel de bits.\nLa opción B es falsa, debido a que representa al operador aritmético destinado a obtener el resto o módulo de una división.\nLa opción C es falsa, porque el símbolo del dólar no es un operador. Aunque las reglas de Java permiten emplearlo válidamente como parte del nombre inventado para un identificador, no sirve en absoluto para instanciar objetos."
   },
   {
    "q": "Sobrecarga de métodos:",
    "options": [
     "Declaración de métodos diferentes en una misma clase con diferentes parámetros.",
     "Declaración de un mismo parámetro en una misma clase, en diferentes métodos.",
     "Declaración de un mismo método en una misma clase, pero con diferentes parámetros.",
     "Declaración de diferentes parámetros en una misma clase, en un mismo método."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. Declaración de un mismo método en una misma clase, pero con diferentes parámetros.\nSegún el material de estudio, concretamente en el apartado dedicado a la sintaxis y características de los métodos, la sobrecarga de métodos o overloading se define exactamente de esa forma: es la declaración de un mismo método en una misma clase, pero con diferentes parámetros. Esto significa que los métodos comparten el mismo nombre o identificador, pero se diferencian por tener un tipo de datos distinto o un número de parámetros diferente.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que menciona la declaración de métodos diferentes. La esencia de la sobrecarga es precisamente utilizar el mismo nombre para realizar acciones similares pero con distintos datos de entrada.\nLa opción B es falsa, debido a que usar un mismo nombre de parámetro en métodos completamente diferentes no tiene relación con la sobrecarga.\nLa opción D es falsa, porque la sobrecarga implica la existencia de múltiples declaraciones del método. Un único método solo puede tener una firma y un conjunto de parámetros definidos."
   },
   {
    "q": "También mencionado como getter. Permiten consultar un campo:",
    "options": [
     "Constructores.",
     "Observadores.",
     "Modificadores.",
     "Ninguna de las anteriores es correcta"
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Observadores.\nEl material de estudio clasifica los diferentes tipos de métodos en Java y define explícitamente a los observadores como aquellos métodos, también mencionados como getter, que permiten consultar un campo.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que los constructores son los métodos encargados de inicializar los objetos, pudiendo ser por defecto o con parámetros.\nLa opción C es falsa, debido a que los modificadores son aquellos métodos, también conocidos como setter, cuya finalidad exclusiva es modificar un campo.\nAl ser correcta y exacta la opción B, la opción D queda lógicamente descartada."
   },
   {
    "q": "Tipo de visibilidad, tendrá acceso a la clase desde el mismo paquete o subclases que estén en diferente paquete. Una clase externa en otro paquete no tendrá acceso:",
    "options": [
     "Public.",
     "Protected.",
     "Package o estándar.",
     "Private."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Protected.\nSegún el material de estudio, concretamente en el apartado dedicado a la encapsulación y visibilidad de las clases, el modificador Protected se define de forma literal como aquel en el que se tendrá acceso a la clase desde el mismo paquete o subclases que estén en diferente paquete. Una clase externa en otro paquete no tendrá acceso.\nA modo de aclaración sobre por qué las demás opciones son incorrectas según el temario:\nLa opción A es falsa, ya que es la visibilidad menos restrictiva y permite acceder a los elementos desde el exterior y cualquier parte del programa.\nLa opción C es falsa, debido a que, aunque permite el acceso desde el mismo paquete, no permite el acceso a subclases que se encuentren en otros paquetes distintos.\nLa opción D es falsa, porque es la visibilidad más restrictiva de todas y solo se puede acceder desde la misma clase, no desde el exterior."
   },
   {
    "q": "Tipos de paso al enviar un método: Envía una copia del valor original y por lo tanto no se puede modificar el valor original:",
    "options": [
     "Por referencia.",
     "Por frecuencia.",
     "Por constantes.",
     "Por valor."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Por valor.\nSegún el material de estudio, concretamente en el apartado donde se explica el comportamiento de los argumentos y parámetros al invocar un método, se establece literalmente que el paso por valor envía una copia del valor original y por lo tanto no se puede modificar el valor original. En Java, este tipo de paso se aplica siempre a todos los tipos de datos primitivos.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que el paso por referencia solo envía una copia de su dirección de memoria, pero no de su estructura, con lo cual puede ser modificado. En Java, esto ocurre cuando se envían objetos como argumentos.\nLas opciones B y C son incorrectas, debido a que no son mecanismos o tipos de paso reconocidos en la teoría de programación para el envío de argumentos a un método."
   }
  ]
 },
 "unidad7": {
  "name": "Unidad 7: Herencia",
  "questions": [
   {
    "q": "Al sobrescribir el método este se modificará para la clase concreta, el método original:",
    "options": [
     "Se eliminará de la clase padre.",
     "Seguirá estando disponible para la clase padre u otras clases que hereden.",
     "También se sobrescribirá.",
     "Cambiará su visibilidad a público."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Seguirá estando disponible para la clase padre u otras clases que hereden.\nSegún el material de estudio, concretamente en el apartado dedicado a la sobreescritura de métodos (Override), se establece de forma literal que al sobrescribir el método este se modificará para la clase concreta, pero el método original seguirá estando disponible para la clase padre u otras clases que hereden.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que la sobreescritura no elimina ni altera el código de la clase padre. La clase padre mantiene toda su funcionalidad original intacta.\nLa opción C es falsa, debido a que la modificación o sobreescritura se aplica de forma local y exclusiva a la clase hija concreta donde se está utilizando la anotación `@Override`, sin que esto cambie el comportamiento del método original en la clase padre.\nLa opción D es falsa, porque la sobreescritura no cambia automáticamente la visibilidad del método original a público. Lo que se exige es que la clase hija vuelva a crear el método con el mismo nombre, parámetros y retorno que la clase padre."
   },
   {
    "q": "El operador instaceof:",
    "options": [
     "Permite crear una instancia de una clase.",
     "Permite crear una instancia de una clase evitando que herede los métodos de esta.",
     "Permite comprobar si un objeto es instancia de un tipo concreto.",
     "Todas las anteriores son incorrectas."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. Permite comprobar si un objeto es instancia de un tipo concreto.\nSegún el material de estudio, concretamente en el apartado donde se explica la ejecución polimorfa, el operador instanceof se utiliza para solucionar el problema de no conocer la clase real que contiene una instancia, permitiendo comprobar si un objeto es instancia de un tipo concreto. Además, en la tabla de operadores del lenguaje, se clasifica como un operador especial cuya función es validar si un objeto es de un tipo determinado.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLas opciones A y B son falsas, ya que la herramienta utilizada para instanciar o crear un objeto de una clase es el operador `new`, el cual se indica junto al nombre de la clase e invoca a su constructor.\nLa afirmación de la opción B también es conceptualmente errónea, ya que al crear una instancia no se puede evitar que herede los métodos de la clase padre, puesto que la herencia forma parte del diseño de la clase.\nAl ser literal y exacta la opción C, la opción D queda lógicamente descartada."
   },
   {
    "q": "La interfaz permite:",
    "options": [
     "La organización y estructuración del código.",
     "La separación de la parte visual a su implementación.",
     "Las dos anteriores son correctas.",
     "Ninguna de las anteriores es correcta."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. Las dos anteriores son correctas.\nSegún el material de estudio, concretamente en el apartado dedicado a las interfaces dentro de la unidad de clases avanzadas, se definen literalmente como características principales de las interfaces la organización y estructuración del código y la separación de la parte visual respecto a su implementación.\nA modo de aclaración:\nLas opciones A y B son afirmaciones verdaderas, ya que el temario confirma que una interfaz, que actúa como un prototipo o plantilla de métodos sin implementar, cumple exactamente con esas dos funciones.\nSin embargo, al ser ambas ciertas, la opción C es la única respuesta válida que engloba toda la verdad.\nAl ser correctas la A y la B, la opción D queda lógicamente descartada."
   },
   {
    "q": "Las clases abstractas:",
    "options": [
     "Pueden ser instanciadas normalmente.",
     "Pueden ser instanciadas per requieren de la palabra reservada abstract.",
     "No puede ser instanciada ni empleada de otro modo.",
     "No puede ser instanciada, pero sí empleada para la herencia."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. No puede ser instanciada, pero sí empleada para la herencia.\nSegún el material de estudio, concretamente en el apartado dedicado a las clases y métodos abstractos, se establece de forma literal que una clase abstracta no se puede instanciar. Su propósito dentro de la programación se define indicando que sirve exclusivamente para la herencia, actuando como una plantilla o modelo superclase para indicar cómo pueden definirse sus métodos en las clases hijas.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLas opciones A y B son falsas, ya que el temario es tajante al afirmar que de las clases abstractas nunca se generan instancias. La palabra reservada `abstract` se utiliza en la definición de la clase, no como una herramienta para instanciar.\nLa opción C es falsa, debido a que, aunque es cierto que no puede ser instanciada, afirma erróneamente que no puede ser empleada de otro modo. Su uso fundamental es servir como base para la herencia."
   },
   {
    "q": "¿Qué afirmación es verdadera con respecto a los constructores en la herencia y clases abstractas?",
    "options": [
     "Existen en las clases abstractas para facilitar la construcción de objetos.",
     "Los constructores no pueden ser heredados directamente.",
     "Se pueden sobreescribir con Override",
     "Todas las anteriores son correctas."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Los constructores no pueden ser heredados directamente.\nSegún el material de estudio, concretamente en el apartado dedicado a constructores y herencia, se establece de forma explícita que en herencia los constructores no se pueden heredar directamente, sino de forma indirecta. Por este motivo, cada clase hija tiene la obligación de definir sus propios constructores e invocar al de la clase padre mediante la palabra reservada `super`.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que el temario señala expresamente que de una clase abstracta no se puede instanciar objetos. En todo caso, si una clase abstracta dispone de constructor, este se usa para inicializar la parte heredada cuando una subclase concreta se instancia, no para crear objetos directos de la clase abstracta.\nLa opción C es falsa, debido a que los constructores no se pueden sobrescribir. El texto detalla que se pueden sobrescribir métodos de la clase padre a excepción de los constructores.\nAl ser falsas las opciones A y C, la opción D queda lógicamente descartada."
   },
   {
    "q": "Los métodos sobrescritos tendrán que añadir encima de la cabecera del método la palabra reservada:",
    "options": [
     "@override.",
     "@overwrite.",
     "$override.",
     "$overwrite."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. @override.\nSegún el material de estudio, concretamente en el apartado dedicado a la sobreescritura de métodos en la unidad de clases avanzadas, se establece que para sobrescribir un método se tendrá que añadir encima de la cabecera del método la anotación `@override`.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLas opciones B y D son falsas, ya que la anotación correcta definida en Java para este propósito es `override`, no `overwrite`.\nLa opción C es falsa, debido a que las anotaciones o metadatos en Java se declaran utilizando el símbolo de la arroba `@` al principio, y no el símbolo del dólar `$`."
   },
   {
    "q": "No pueden pasar por un proceso de override:",
    "options": [
     "Métodos.",
     "Métodos abstractos.",
     "Constructores.",
     "Todas las anteriores son incorrectas."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. Constructores.\nSegún el material de estudio, concretamente en el apartado dedicado a la sobreescritura de métodos, se establece de forma explícita que se pueden sobrescribir cualquier método de la clase padre a excepción de los constructores. Esto se debe a que los constructores no se heredan de una clase a otra, por lo que se tienen que invocar de forma indirecta utilizando la palabra reservada `super`.\nEl resumen conceptual del temario también reitera textualmente que los constructores no pueden ser sobrescritos.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que el propósito esencial de la sobreescritura es precisamente permitir que una clase hija modifique o aplique una funcionalidad diferente a un método heredado.\nLa opción B es falsa, porque los métodos abstractos se utilizan para obligar a que las clases hijas los implementen o sobrescriban con su propia funcionalidad.\nAl ser correcta la opción C, la opción D queda lógicamente descartada."
   },
   {
    "q": "Palabra reservada que permite llamar y hacer uso de la interfaz:",
    "options": [
     "null.",
     "void.",
     "status.",
     "Ninguna de las anteriores es correcta."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Ninguna de las anteriores es correcta.\nSegún el material de estudio, concretamente en el glosario de conceptos fundamentales y en el apartado dedicado a las interfaces, se establece de forma literal que la palabra reservada que permite llamar y hacer uso de la interfaz es `implements`. Al no encontrarse esta palabra entre las opciones A, B y C, la opción D es la acertada.\nA modo de aclaración sobre por qué las demás alternativas son incorrectas:\nLa opción A es falsa, ya que `null` hace referencia a un valor nulo o vacío.\nLa opción B es falsa, debido a que `void` es la palabra reservada que se utiliza en la declaración de un método para indicar que no devuelve ningún valor.\nLa opción C es falsa, porque `status` ni siquiera forma parte de la lista oficial de palabras reservadas de Java."
   },
   {
    "q": "Relación donde una clase no tiene sentido sin otra, ambas son dependientes:",
    "options": [
     "Asociación.",
     "Composición de clases.",
     "Agregación.",
     "Entrelazado."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Composición de clases.\nEl material de estudio define explícitamente la composición como una asociación que ocurre cuando una clase no tiene sentido sin otra, ambas son dependientes. Se trata de una asociación obligatoria donde, si el objeto principal es destruido, también deben desaparecer sus componentes, ya que sin él no tiene sentido que existan.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que en una relación de asociación las clases pueden existir sin depender necesariamente una de la otra.\nLa opción C es falsa, debido a que la agregación, aunque es un tipo de asociación, mantiene la característica de que las clases pueden existir por sí mismas sin necesidad de la otra. También se le conoce como composición débil.\nLa opción D es falsa, porque no es un tipo de relación entre clases reconocido en el temario de programación orientada a objetos."
   },
   {
    "q": "Subrutina que permite instanciar objetos a partir de una clase:",
    "options": [
     "Constructores.",
     "Observadores.",
     "Modificadores.",
     "Ninguna de las anteriores es correcta"
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Constructores.\nSegún el material de estudio, concretamente en el glosario de conceptos fundamentales de la unidad sobre clases avanzadas, se define de forma literal a los constructores como la subrutina que permite instanciar objetos a partir de una clase. Además, el temario reitera en varios apartados que estos métodos son los encargados de inicializar los objetos de las clases.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción B es falsa, ya que los observadores o getter son los métodos que permiten consultar o leer el valor de un campo, no instanciar objetos.\nLa opción C es falsa, debido a que los modificadores o setter son aquellos métodos cuya finalidad exclusiva es modificar o establecer el valor de un campo.\nAl ser correcta la opción A, la opción D queda lógicamente descartada."
   }
  ]
 },
 "unidad8": {
  "name": "Unidad 8: Arrays",
  "questions": [
   {
    "q": "¿Cómo podemos conocer la longitud de un array?",
    "options": [
     "Recorriendo todo el array y guardando el total de elementos.",
     "Con la función .length",
     "Las opciones a) y b) son correctas.",
     "Ninguna opción es correcta."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. Con la función .length.\n En los test marca esta respuesta aunque sea la B\nLa opción A es falsa, ya que el propio temario indica la lógica inversa: para recorrer un array tenemos que conocer previamente su capacidad total. Por lo tanto, no se recorre el array para descubrir su tamaño, sino que se utiliza .length para conocerlo antes de recorrerlo.\nAl ser incorrecta la opción A, la opción C también es falsa.\nAl ser válida la opción B como la forma estipulada para conocer la longitud, la opción D queda lógicamente descartada."
   },
   {
    "q": "¿De qué tipo se puede declarar los valores un array?",
    "options": [
     "Tipo primitivo o abstracto.",
     "Tipo primitivo.",
     "Tipo abstracto.",
     "Ninguna de las anteriores."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Tipo primitivo o abstracto.\nSegún el material de estudio, concretamente en el apartado donde se explica el concepto y la estructura de los arrays, se establece de forma explícita que un array puede almacenar dos tipos de datos: primitivo y abstracto o referencia. Los tipos primitivos abarcan datos como int, long, double o boolean, mientras que los tipos abstractos o de referencia pueden contener cualquier objeto. El resumen de la unidad reitera esta idea señalando que los arrays permiten almacenar elementos del mismo tipo primitivo o abstracto.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLas opciones B y C son falsas por ser incompletas, ya que en Java la declaración de los elementos de un array no está limitada exclusivamente a una sola de estas categorías, sino que el lenguaje soporta ambas.\nAl ser correcta la opción A, que engloba la respuesta completa, la opción D queda lógicamente descartada."
   },
   {
    "q": "¿Es posible cambiar el tamaño de un array durante su ejecución?",
    "options": [
     "Sí.",
     "Sí, solo cuando tenga un primer valor asignado.",
     "Sí, en cualquier momento.",
     "No, solo se puede indicar su tamaño en la declaración inicial."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. No, solo se puede indicar su tamaño en la declaración inicial.\nSegún el material de estudio, concretamente en el resumen de la unidad sobre estructuras de almacenamiento, se establece de forma explícita que los arrays son objetos estáticos y secuenciales, y no es posible cambiar su tipo de datos ni su tamaño para incrementarlo o decrementarlo en ejecución. Tienen un número fijo de valores que queda determinado en el momento exacto de su creación o instanciación.\nSi durante el programa surge la necesidad de insertar o eliminar elementos y cambiar la capacidad, la teoría indica que obligatoriamente hay que declarar un nuevo array con el nuevo tamaño y copiar los datos del original, pero el array inicial no se puede redimensionar.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLas opciones A, B y C son falsas, ya que todas afirman que sí es posible modificar el tamaño del array original de forma directa. Para lograr ese comportamiento dinámico, el temario especifica que se debe utilizar un mecanismo distinto llamado colecciones, como por ejemplo ArrayList."
   },
   {
    "q": "¿Qué función permite cortar una cadena de caracteres?",
    "options": [
     "replace(String cadenaBuscada, String remplazo)",
     "substring(int posiciónInicial, int posiciónFinal)",
     "trim()",
     "contains (String cadena)"
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. substring(int posiciónInicial, int posiciónFinal).\nSegún el material de estudio, concretamente en el apartado dedicado a las operaciones con cadenas de caracteres de la clase String, el método substring se define como la función que devuelve la cadena comprendida entre las posiciones indicadas por parámetros o que extrae una parte de la cadena según la posición inicial y final. Esto es lo que comúnmente conocemos como cortar o extraer un fragmento de texto.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que replace no corta la cadena, sino que devuelve la cadena sustituyendo las partes que coinciden con la cadena buscada por otra indicada como reemplazo.\nLa opción C es falsa, debido a que trim sirve exclusivamente para eliminar espacios al principio y al final del texto.\nLa opción D es falsa, porque contains no extrae ni corta texto, sino que únicamente devuelve verdadero o falso si el String contiene la cadena pasada por parámetro."
   },
   {
    "q": "El tipo String se considera por ser:",
    "options": [
     "Tipo primitivo que define una cadena de caracteres.",
     "Tipo primitivo que define una agrupación de datos de tipo carácter.",
     "Tipo primitivo que define un conjunto de cadenas.",
     "Todas las anteriores son falsas."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Todas las anteriores son falsas.\nSegún el material de estudio, concretamente en el resumen dedicado a las cadenas de caracteres, se advierte textualmente que aunque puede causar confusión String no es un tipo primitivo. El temario lo define de forma explícita como un tipo de datos no primitivo para representar una cadena de caracteres, recordando que en Java para esto se utilizan objetos de clase String. Además, una pista visual clave es que se declara con su primera letra en mayúscula, como las clases, a diferencia de los tipos primitivos que van en minúscula.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLas opciones A, B y C son falsas, ya que todas parten de la afirmación errónea de que String es un tipo primitivo. En Java, los tipos primitivos son byte, short, int, long, float, double, char y boolean, mientras que las cadenas de caracteres se manejan a través de la clase String."
   },
   {
    "q": "Indica que código es el correcto para cambiar el número 10,5 a cadena.",
    "options": [
     "String.valueOf(10,5f);",
     "Float.parseFloat(10,5f);",
     "New String(10,5f);",
     "String.parseString(10,5f);"
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. String.valueOf(10,5f).\nSegún el material de estudio, concretamente en el apartado de conversiones de cadenas de caracteres, se especifica de forma literal que para convertir un valor numérico a cadena se debe utilizar el método String.valueOf(numero).\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción B es falsa, ya que Float.parseFloat realiza la operación contraria: sirve para convertir un texto de tipo String a un valor numérico float.\nLas opciones C y D son incorrectas, debido a que no son los métodos estipulados ni reconocidos en Java para realizar la conversión de un número a texto."
   },
   {
    "q": "Indica que código es el correcto para inicializar un array",
    "options": [
     "int [][] numeros = new int[2][1]; numeros[0][0] = 1; numeros[1][0] = 2;",
     "int [][] numeros1 = {{1},{2}};",
     "int [][] numeros2 = números.clone();",
     "Todas las opciones son correctas."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Todas las opciones son correctas.\nSegún el material de estudio, concretamente en los apartados dedicados a la declaración, creación e inicialización de arrays, así como en las operaciones de copia, en Java existen múltiples formas válidas de inicializar un array, y las opciones A, B y C representan sintaxis correctas contempladas en el temario.\nLa opción A es correcta, ya que ilustra la inicialización elemento a elemento. El temario especifica que primero se crea el array y posteriormente se accede a cada posición para introducir su valor usando índices.\nLa opción B es correcta, porque representa la inicialización directamente en la declaración mediante llaves.\nLa opción C es correcta, debido a que el temario explica que para hacer una copia de un array, y así inicializar uno nuevo a partir de otro existente, se puede utilizar el método .clone().\nAl ser los tres códigos expuestos formas correctas y contempladas en el lenguaje Java para darle valores iniciales a un array, la opción D es la única respuesta global válida."
   },
   {
    "q": "Si queremos hacer una copia exacta y que el objeto sea independiente de un array de tipo clase estamos hablando de:",
    "options": [
     "Copia shallow",
     "Copia deep",
     "Copia uno a uno",
     "Copia incremental"
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Copia deep.\nSegún el material de estudio, concretamente en el apartado dedicado a la copia de arrays y en el glosario de conceptos, se establece de forma literal que una copia deep o profunda es el método utilizado para hacer una copia exacta de los mismos valores de forma que la copia será independiente del original. Al apuntar a una dirección de memoria diferente, si se modifica el array original o la copia, el cambio no tendrá efecto en la otra.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que la copia shallow o poco profunda hace una copia de las direcciones de memoria a las que apuntan los elementos, por lo que no es una copia independiente y cualquier modificación afecta a ambas.\nLas opciones C y D son incorrectas, debido a que el material de estudio divide las operaciones de copia de arrays exclusivamente en dos tipos, deep y shallow, por lo que estas denominaciones no forman parte de los mecanismos estipulados en la teoría."
   },
   {
    "q": "Si se quiere acceder al primer y último elemento de un array de tipo int con un total de valores de 10, usaremos el siguiente código:",
    "options": [
     "int primerElemento = nombreArray[1]; int ultimoElemento = nombreArray[9];",
     "int primerElemento = nombreArray[1]; int ultimoElemento = nombreArray[10];",
     "int primerElemento = nombreArray[0]; int ultimoElemento = nombreArray[9];",
     "int primerElemento = nombreArray[0]; int ultimoElemento = nombreArray[10];"
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. int primerElemento = nombreArray[0]; int ultimoElemento = nombreArray[9];\nSegún el material de estudio, concretamente en los apartados dedicados al acceso de los elementos de un array, se establece de forma literal que el índice va desde la primera posición 0 hasta la última que será la cantidad total menos 1. Las diapositivas del temario refuerzan este concepto indicando explícitamente que el primer elemento tiene la posición 0 y el último elemento será el número total de elementos menos 1. Por lo tanto, si el array tiene un total de 10 valores, el primer elemento se encuentra en el índice 0 y el último en el índice 9.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que asume erróneamente que el índice del primer elemento empieza en 1.\nLa opción B es falsa, debido a que asume que los índices van del 1 al 10. En Java, intentar acceder a la posición 10 de un array de 10 elementos provocaría un error ArrayIndexOutOfBoundsException.\nLa opción D es falsa, porque aunque acierta en que la primera posición es la 0, intenta acceder al último elemento utilizando el índice 10, el cual está fuera de los límites del array."
   },
   {
    "q": "Un array se puede definir como:",
    "options": [
     "Un objeto estático que almacena elementos de forma secuencial un número ilimitado de valores.",
     "Un objeto estático que almacena elementos de forma secuencial un número limitado de valores.",
     "Un objeto dinámico que almacena elementos de forma secuencial un número limitado de valores.",
     "Un objeto dinámico que almacena elementos de forma secuencial un número ilimitado de valores."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Un objeto estático que almacena elementos de forma secuencial un número limitado de valores.\nSegún el material de estudio, concretamente en el apartado donde se explica el concepto de estas estructuras, se define literalmente que un array es un objeto estático que almacena o contiene elementos de forma secuencial un número fijo de valores del mismo tipo. Además, las diapositivas de la unidad lo resumen indicando que se caracteriza por ser un objeto estático, que contiene elementos de forma secuencial y que posee un número finito de elementos. Al tener un número fijo y finito, su capacidad es limitada.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que afirma que puede almacenar un número ilimitado de valores. El temario especifica claramente que los arrays tienen un límite fijo de valores y no es posible incrementar o decrementar su tamaño en ejecución.\nLas opciones C y D son falsas, debido a que catalogan al array como un objeto dinámico. El material de estudio es explícito al señalar que los arrays son objetos estáticos. Las estructuras dinámicas que pueden variar su tamaño durante la ejecución son las colecciones, como ArrayList."
   }
  ]
 },
 "unidad9": {
  "name": "Unidad 9: Colecciones",
  "questions": [
   {
    "q": "¿Qué es una colección?",
    "options": [
     "Una estructura estática que almacena elementos de forma secuencial con un tamaño ilimitado de valores.",
     "Una estructura estática que almacena elementos con un tamaño limitado de valores.",
     "Una estructura dinámica que almacena un grupo de elementos limitado.",
     "Una estructura dinámica que almacena un grupo de elementos ilimitado."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Una estructura dinámica que almacena un grupo de elementos ilimitado.\nSegún el material de estudio, concretamente en el resumen de la unidad dedicada a las colecciones y tipos abstractos de datos, se define de forma explícita que las colecciones son estructuras dinámicas de un tamaño ilimitado que facilitan el tratamiento de un conjunto de valores, como añadir, eliminar, buscar, ordenar, etc. El temario añade que esto permite variar su tamaño según las necesidades requeridas, resolviendo así las limitaciones que presentan los arrays tradicionales.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLas opciones A y B son falsas, ya que catalogan a las colecciones como una estructura estática. El temario hace mucho hincapié en que las colecciones son estructuras dinámicas, y que la estructura que se define por ser un objeto estático es el array.\nLa opción C es falsa, debido a que indica que el grupo de elementos es limitado. Una de las principales ventajas de las colecciones frente a los arrays es precisamente que permiten tener un conjunto dinámico de tamaño ilimitado."
   },
   {
    "q": "Collection es la interfaz de:",
    "options": [
     "Set, List y Queue",
     "Map",
     "TreeMap",
     "Ninguna de las anteriores"
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Set, List y Queue.\nEl material de estudio establece explícitamente, en la unidad dedicada a las colecciones, que la interfaz Collection es la raíz para las colecciones Set, List y Queue. El resumen de la unidad reitera esta estructura jerárquica indicando que, de las dos interfaces principales para definir colecciones, Collection y Map, es concretamente de Collection de donde descienden las interfaces Set, List y Queue.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción B es falsa, ya que el temario especifica que Map es una interfaz completamente distinta a Collection. Map difiere en que requiere el uso de una estructura de clave-valor para cada elemento, manteniéndose como una jerarquía principal separada.\nLa opción C es falsa, debido a que TreeMap no es una interfaz base de Collection, sino una clase concreta que implementa o hace uso de la interfaz Map.\nAl ser cierta y exacta la opción A, la opción D queda lógicamente descartada."
   },
   {
    "q": "Con ArrayDeque se puede implementar:",
    "options": [
     "Una cola.",
     "Una pila.",
     "Una cola y pila simultáneamente.",
     "Todas las opciones son correctas."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Todas las opciones son correctas.\nSegún el material de estudio, concretamente en el apartado dedicado a la interfaz Queue de las colecciones, se define de forma literal a la clase ArrayDeque como una estructura que puede implementar una cola, una pila o ambos a la vez, ya que permite añadir por delante y por detrás. Las diapositivas de la unidad reafirman este concepto indicando que es una estructura que aplica tanto la metodología FIFO para la cola como LIFO para la pila.\nA modo de aclaración sobre por qué la opción D es la única que engloba toda la verdad:\nLas opciones A y B son ciertas individualmente, ya que la estructura está diseñada para funcionar perfectamente como una cola clásica o como una pila.\nLa opción C es cierta, debido a que el temario especifica textualmente que puede operar de ambas formas a la vez gracias a su capacidad de interactuar libremente por ambos extremos.\nAl ser correctos los tres escenarios anteriores, la opción D es la respuesta global válida."
   },
   {
    "q": "Indica la principal característica de una colección Set",
    "options": [
     "Puede tener elementos repetidos.",
     "Ordena sus elementos.",
     "Permite tener valores null.",
     "No puede tener elemento repetidos."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. No puede tener elementos repetidos.\nSegún el material de estudio, concretamente en el apartado dedicado a las colecciones de tipo Set y en el resumen de la unidad, se establece de forma literal y explícita que la interfaz Set hace uso de conjuntos de datos y su principal característica es no tener elementos duplicados.\nA modo de aclaración sobre por qué las demás opciones no son la respuesta correcta:\nLa opción A es totalmente falsa, ya que afirma exactamente lo contrario a la definición principal de esta interfaz.\nLa opción B es incorrecta como característica principal, debido a que la ordenación no es un rasgo general de la interfaz Set. Aunque implementaciones específicas como TreeSet sí ordenan sus elementos, HashSet no lo hace.\nLa opción C es incorrecta como característica definitoria, porque la posibilidad de permitir valores null depende de la clase concreta que implemente la interfaz, no de la interfaz Set en general."
   },
   {
    "q": "La interfaz Map almacena siempre sus elementos haciendo uso de:",
    "options": [
     "Una clave como identificador y el valor del elemento.",
     "Una tabla hash.",
     "Índices.",
     "No usa nada para almacenar sus elementos."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Una clave como identificador y el valor del elemento.\nSegún el material de estudio, concretamente en la unidad dedicada a las colecciones, se establece de forma literal que la interfaz Map permite agrupar datos teniendo que hacer uso de una clave para cada elemento, es decir, una estructura clave-valor. El temario especifica que siempre requiere de un tipo para representar la clave y otro para el elemento, donde la clave actúa como un identificador único.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción B es falsa como afirmación general para la interfaz Map, ya que no todas sus implementaciones utilizan una tabla hash. Por ejemplo, TreeMap hace uso de una estructura en árbol.\nLa opción C es falsa, debido a que el uso de índices es característico de arrays y listas, no de los mapas.\nLa opción D es falsa, porque el material de estudio detalla precisamente el mecanismo que utiliza, basado siempre en pares clave-valor."
   },
   {
    "q": "PriorityQueue se puede definir por:",
    "options": [
     "Es una cola que hace uso de la interfaz Collection, almacenando elementos duplicados y ordenándolos por su orden natural o definido por el usuario.",
     "Es una cola que hace uso de la interfaz Collection, almacenando elementos únicos, sin duplicados y ordenándolos según una prioridad.",
     "Es una cola que hace uso de la interfaz Collection, almacenando elementos duplicados, y ordenándolos según una prioridad.",
     "Es una cola que hace uso de la interfaz Map, almacenando elementos únicos, sin duplicados y ordenándolos según una prioridad."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Es una cola que hace uso de la interfaz Collection, almacenando elementos duplicados y ordenándolos por su orden natural o definido por el usuario.\nSegún el material de estudio, concretamente en los apartados dedicados a la interfaz Queue y a la clase PriorityQueue, se establece que Queue es una interfaz de tipo colección, ya que la interfaz Collection es la raíz para las colecciones Set, List y Queue. Además, se indica explícitamente que estas colas permiten tener elementos duplicados.\nRespecto a su ordenación particular, el temario define a PriorityQueue señalando que la prioridad es marcada por el orden natural del tipo y que es posible definir una prioridad propia usando Comparable. Esta explicación coincide exactamente con la afirmación de la opción A.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción B es falsa, ya que afirma que almacena elementos únicos, sin duplicados. El temario especifica claramente que PriorityQueue sí permite valores duplicados.\nLa opción C es incompleta frente a la A, porque aunque acierta en los duplicados y en que usa una prioridad, no recoge con la misma precisión que esa prioridad puede venir dada por el orden natural o por una definida por el usuario.\nLa opción D es falsa, debido a que indica erróneamente que hace uso de la interfaz Map."
   },
   {
    "q": "Que estructura permite almacenar los elementos ordenados en una colección Set",
    "options": [
     "HashSet.",
     "LinkedHashSet.",
     "TreeSet.",
     "Ninguna de las anteriores."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. TreeSet.\nSegún el material de estudio, concretamente en el apartado dedicado a las colecciones de la interfaz Set, la clase TreeSet se define como una estructura en árbol binario cuyas principales características incluyen explícitamente que los elementos están ordenados ascendentemente según sus valores. El temario detalla además que este criterio de ordenación viene establecido por el orden natural del tipo de dato o puede definirse de forma personalizada mediante Comparator.\nA modo de aclaración sobre por qué las demás opciones no encajan con la definición solicitada:\nLa opción A es falsa, ya que HashSet se caracteriza porque sus elementos no están ordenados.\nLa opción B no es la respuesta esperada en este contexto, debido a que LinkedHashSet mantiene el orden de inserción, pero no ordena los elementos por su valor.\nAl ser cierta y exacta la opción C, la opción D queda lógicamente descartada."
   },
   {
    "q": "Que hace el método int lastIndex0f(E Elemento) de la clase ArrayList",
    "options": [
     "Devuelve la posición de la primera ocurrencia del elemento.",
     "Devuelve la posición de la última ocurrencia del elemento.",
     "Devuelve un valor mayor de 0 si encuentra el elemento.",
     "Devuelve en valor menor de 0 si encuentra el elemento."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Devuelve la posición de la última ocurrencia del elemento.\nSegún el material de estudio, concretamente en el apartado donde se explican los principales métodos de la clase ArrayList dentro de la unidad de colecciones, se define de forma explícita que el método int lastIndexOf(E Elemento) sirve para devolver la posición de la última ocurrencia del elemento.\nA modo de aclaración sobre por qué las demás alternativas son incorrectas:\nLa opción A es falsa, ya que devolver la posición de la primera ocurrencia del elemento corresponde al método indexOf(E Elemento).\nLas opciones C y D son falsas, debido a que no reflejan el comportamiento real ni la definición estipulada en la teoría para este método. Su finalidad es localizar el índice de la última vez que aparece un elemento."
   },
   {
    "q": "Que tipo de interfaces raíces existen para implementar colecciones",
    "options": [
     "ArrayList y LinkedList",
     "Collection y Map",
     "Collection y ArrayDeque",
     "Ninguna de las anteriores"
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Collection y Map.\nSegún el material de estudio, concretamente en el resumen de la unidad dedicada a las colecciones y tipos abstractos de datos, se establece de forma explícita que existen dos interfaces principales para definir colecciones: Collection y Map. El temario detalla que Collection es la raíz para Set, List y Queue, mientras que Map se mantiene como una jerarquía principal separada por su estructura de clave-valor.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que ArrayList y LinkedList son clases concretas, no interfaces raíces.\nLa opción C es falsa, debido a que aunque Collection sí es una interfaz raíz, ArrayDeque es una clase que hace uso de Queue, no una interfaz principal.\nAl ser cierta y exacta la opción B, la opción D queda lógicamente descartada."
   },
   {
    "q": "Se puede definir un ArrayList como:",
    "options": [
     "Un array estático que no se puede modificar su tamaño en ejecución.",
     "Un array dinámico que se puede modificar su tamaño en ejecución.",
     "Un array estático ordenado que se puede modificar su tamaño en ejecución.",
     "Un array dinámico ordenado que se puede modificar su tamaño en ejecución."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Un array dinámico que se puede modificar su tamaño en ejecución.\nSegún el material de estudio, concretamente en el apartado dedicado a la colección ArrayList, esta estructura se define de forma literal como la implementación de un array dinámico haciendo uso de índices y añadiendo la mejora de que puede variar su tamaño en ejecución.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLas opciones A y C son falsas, ya que afirman que es un array estático. El temario hace especial hincapié en que la estructura estática tradicional es el array básico, mientras que ArrayList surge precisamente como una estructura dinámica para superar esa limitación.\nLa opción D es incorrecta como definición principal porque la idea de ordenado suele referirse a colecciones que ordenan automáticamente sus valores, como TreeSet. Aunque ArrayList mantiene el orden de inserción, su definición fundamental se centra en ser un array dinámico que puede redimensionarse."
   }
  ]
 },
 "unidad10": {
  "name": "Unidad 10: Excepciones",
  "questions": [
   {
    "q": "¿Qué es una excepción?",
    "options": [
     "Un error producido en tiempo de ejecución y que altera el flujo normal del programa.",
     "Un evento producido en tiempo de compilación y que altera el flujo normal del programa.",
     "Un código excepcional que se usa cuando se produce un evento.",
     "Un código excepcional que se usa en casos especiales."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Un error producido en tiempo de ejecución y que altera el flujo normal del programa.\nSegún el material de estudio, concretamente en el resumen dedicado al control y manejo de excepciones, se define de forma explícita que las excepciones son eventos producidos por un error que alteran el flujo normal de ejecución. Además, en la teoría de la unidad se añade que una excepción es un evento ante una situación no prevista, como parámetros no definidos, flujo incorrecto o errores de conectividad, y que siempre se produce en tiempo de ejecución.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción B es falsa, ya que afirma que el evento se produce en tiempo de compilación, cuando el texto indica explícitamente que sucede durante el tiempo de ejecución del programa.\nLas opciones C y D son incorrectas, debido a que definen la excepción como un código excepcional. Según la teoría, las excepciones no son código, sino eventos o errores resultantes de fallos funcionales o lógicos. El código que se usa cuando sucede una excepción se denomina tratamiento de excepciones, no la excepción en sí."
   },
   {
    "q": "Como podemos capturar una excepción",
    "options": [
     "Incluir el código que puede provocar una excepción dentro del bloque try.",
     "Incluir el código que puede provocar una excepción dentro del bloque catch.",
     "Incluir el código que puede provocar una excepción dentro del bloque finally.",
     "Incluir el código que puede provocar una excepción dentro de un método exclusivo."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Incluir el código que puede provocar una excepción dentro del bloque try.\nSegún el material de estudio, concretamente en el resumen de la unidad sobre el control y manejo de excepciones, para capturar y dar tratamiento a una excepción se debe hacer uso de la estructura try/catch/finally. El temario especifica de forma textual que dentro de try se pondrá todo el código que puede producir el error.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción B es falsa, ya que el bloque catch no aloja el código que origina el fallo, sino el código para dar tratamiento a la excepción una vez que esta ya se ha producido.\nLa opción C es falsa, debido a que el bloque finally está destinado a alojar el código que se realizará tanto si se produce la excepción como si no.\nLa opción D es incorrecta, porque el temario no estipula que el código problemático deba aislarse obligatoriamente dentro de un método exclusivo. El procedimiento estándar es envolver esas líneas con la estructura try."
   },
   {
    "q": "Como podemos tratar una excepción",
    "options": [
     "Incluir el código correctivo dentro del bloque try.",
     "Incluir el código correctivo dentro del bloque catch.",
     "Incluir el código correctivo dentro del constructor.",
     "Incluir el código correctivo dentro de un método exclusivo."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Incluir el código correctivo dentro del bloque catch.\nSegún el material de estudio, concretamente en el apartado dedicado a la sintaxis para el manejo y captura de excepciones, se establece de forma explícita que dentro del bloque catch se debe colocar el código para dar tratamiento a la excepción. Es decir, es el lugar designado para alojar el código correctivo o las instrucciones a seguir una vez que el error ha sido interceptado.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que el bloque try está destinado exclusivamente a englobar todo el código que puede producir el error, no su posterior corrección.\nLas opciones C y D son incorrectas, debido a que la teoría no estipula que el tratamiento del error deba realizarse obligatoriamente creando constructores o métodos exclusivos. El mecanismo estándar es el bloque catch."
   },
   {
    "q": "Haciendo uso de throw podemos:",
    "options": [
     "Invocar nuevas excepciones.",
     "Capturar una excepción.",
     "Propagar excepciones en un método.",
     "Ninguna de las anteriores."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Invocar nuevas excepciones.\nSegún el material de estudio, concretamente en el apartado de manejo de excepciones, se indica que nosotros mismos podemos provocar o invocar una excepción por iniciativa propia ante un error contemplado. Para realizar este lanzamiento, la teoría especifica que tenemos que usar la palabra reservada throw junto con una instanciación de una excepción.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción B es falsa, ya que capturar una excepción no se realiza con throw, sino haciendo uso de la estructura try/catch.\nLa opción C es falsa, debido a que para propagar una excepción en un método se utiliza la palabra reservada throws, con s al final. El temario hace especial hincapié en no confundir throw con throws."
   },
   {
    "q": "Indica que recomendación no es correcta.",
    "options": [
     "No abusar de excepciones.",
     "Hacer uso de excepciones genéricas.",
     "No crear nuevas excepciones y reutilizar las existentes.",
     "No hacer tratamiento de excepciones graves."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Hacer uso de excepciones genéricas.\nSegún el material de estudio, concretamente en el apartado de recomendaciones de uso de excepciones, la directriz real es exactamente la contraria: se debe evitar tratar excepciones genéricas. El temario especifica que no se debe hacer uso de clases padre generales como Throwable, Exception o Error, sino que es recomendable captar la excepción más detallada posible.\nA modo de aclaración sobre por qué las demás opciones son recomendaciones correctas:\nLa opción A es válida, ya que el temario aconseja establecer validaciones previas y un diseño de código sencillo para evitar la mayor cantidad de excepciones posibles.\nLa opción C es válida, debido a que Java ya aporta la mayoría de las excepciones necesarias, y solo se recomienda crear nuevas si la funcionalidad del programa lo requiere específicamente.\nLa opción D es válida, porque si se produce una excepción grave, hacer un tratamiento no ofrece garantías de que el programa pueda recuperar su estabilidad."
   },
   {
    "q": "La pila de llamadas se puede definir como:",
    "options": [
     "Una lista de métodos que podemos usar.",
     "Un contenedor de métodos que ya no se están usando.",
     "Una estructura que guarda el flujo de llamadas que se está ejecutando.",
     "Ninguna de las anteriores."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. Una estructura que guarda el flujo de llamadas que se está ejecutando.\nSegún el material de estudio, concretamente en el glosario de conceptos de la unidad dedicada al control y manejo de excepciones, se define de forma explícita a la pila de llamadas como una estructura LIFO que guarda todo el flujo de llamadas a métodos del código en el programa. El temario detalla además que, cuando se ejecuta un programa, se empieza desde la clase que contiene el método main y las posteriores llamadas a otras clases y métodos se van acumulando, estableciendo así el flujo activo que da forma a esta pila de llamadas.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que la pila no representa un listado estático de métodos disponibles, sino un registro dinámico de la secuencia de ejecuciones en curso.\nLa opción B es falsa, debido a que indica exactamente lo contrario a su verdadero propósito. La pila alberga los métodos que sí están actualmente en ejecución o pendientes de finalizar, no los que ya no se están usando."
   },
   {
    "q": "Que hace finally en un bloque try/catch",
    "options": [
     "Ejecuta el código de su interior cuando se produce una excepción.",
     "Ejecuta el código de su interior siempre.",
     "Ejecuta el código de su interior cuando no se produce una excepción.",
     "Finaliza el programa."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Ejecuta el código de su interior siempre.\nSegún el material de estudio, concretamente en el resumen de la unidad de control y manejo de excepciones, se establece de forma explícita que dentro del bloque finally se añadirá código que se ejecutará siempre independientemente de si se produce una excepción o no. Las diapositivas del temario reafirman este concepto definiendo a finally exactamente como el lugar para el código que siempre se ejecuta.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que el código que se ejecuta específicamente cuando se produce una excepción debe alojarse dentro del bloque catch, no en finally.\nLa opción C es falsa, debido a que finally no está condicionado a que no haya errores, sino que se ejecuta tanto si el bloque try tuvo éxito como si derivó en un error capturado.\nLa opción D es falsa, porque el objetivo de finally no es finalizar el programa, sino garantizar la ejecución de ciertas acciones críticas como cerrar conexiones o liberar recursos."
   },
   {
    "q": "Que permite hacer con la palabra reservada throws",
    "options": [
     "Invocar nuevas excepciones.",
     "Propagar excepciones en un método.",
     "Capturar una excepción.",
     "Ninguna de las anteriores."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Propagar excepciones en un método.\nSegún el material de estudio, concretamente en el apartado de propagación de excepciones y en el glosario de la unidad, se establece de forma literal que throws es la palabra reservada para propagar en un método una excepción.\nEl temario especifica que si hay partes del código que pueden producir una excepción, pero no queremos capturarla o tratarla en ese momento, podemos propagar la excepción para que sea el método principal que hizo la llamada quien la trate. Para ello, se debe indicar en la cabecera del método la palabra reservada throws.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que para invocar o lanzar nuevas excepciones se utiliza throw, sin s final.\nLa opción C es falsa, debido a que para capturar una excepción no se usan estas palabras reservadas, sino la estructura try/catch."
   },
   {
    "q": "Todas las excepciones deben de heredar de:",
    "options": [
     "La clase que contiene el método main o cualquier subclase.",
     "La clase Throwable o cualquier subclase.",
     "La clase System o cualquier subclase.",
     "Ninguna de las anteriores."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. La clase Throwable o cualquier subclase.\nSegún el material de estudio, concretamente en el apartado dedicado a la jerarquía de excepciones, se establece de forma explícita que todas las excepciones tienen una jerarquía usando como raíz java.lang.Throwable. Por lo tanto, la teoría especifica literalmente que si se necesita definir una nueva excepción personalizada, esta ha de heredar obligatoriamente de Throwable o cualquiera de sus hijos, como Exception o Error.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que la clase que contiene el método main es simplemente el punto de entrada de la aplicación y no tiene relación con la jerarquía base de las excepciones.\nLa opción C es falsa, debido a que la raíz principal de toda la jerarquía para el control y manejo de errores en Java es Throwable, no System.\nAl ser cierta y exacta la opción B, la opción D queda lógicamente descartada."
   },
   {
    "q": "Un tipo de excepción Checked",
    "options": [
     "Es una excepción de carácter grave que no es recomendable tratar.",
     "Es una excepción de carácter grave que hay que tratar.",
     "Es una excepción de carácter leve que es obligatorio tratar.",
     "Es una excepción de carácter leve que no es recomendable tratar."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. Es una excepción de carácter leve que es obligatorio tratar.\nSegún el material de estudio, concretamente en la clasificación de las excepciones por su grado de error, se define a las excepciones Checked de forma explícita como excepciones de consideración leve y controladas. Además, el temario especifica literalmente que es obligatorio hacer tratamiento de este tipo de excepción para permitir continuar con el programa.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLas opciones A y B son falsas, ya que catalogan a este tipo de excepción como de carácter grave. El temario establece claramente que las excepciones Checked son errores leves. Las excepciones que se consideran fallos graves son las Unchecked.\nLa opción D es falsa, debido a que aunque acierta en que es una excepción de carácter leve, indica erróneamente que no es recomendable tratarla. El material subraya expresamente lo contrario: hacer el tratamiento de una excepción Checked es obligatorio."
   }
  ]
 },
 "unidad11": {
  "name": "Unidad 11: Recursividad",
  "questions": [
   {
    "q": "En la recursividad cruzada o indirecta",
    "options": [
     "Existe una sola llamada a si mismo.",
     "Existe dos metodos distintos que se llaman entre si.",
     "Existe mas de una llamada a si misma.",
     "En la llamada a si misma, uno de los parametros es la propia llamada."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Existe dos métodos distintos que se llaman entre sí.\nSegún el material de estudio, concretamente en los apartados dedicados a los tipos de recursividad y en el resumen de la unidad 11, se define de forma explícita a la recursividad cruzada o indirecta como aquella donde hay dos métodos con una llamada al otro y viceversa. El temario detalla que en este tipo de recursividad el método A en su cuerpo llama al método B y el método B en su cuerpo llama al método A.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que afirmar que existe una sola llamada a sí mismo corresponde exactamente a la definición de la recursividad simple.\nLa opción C es falsa, debido a que el escenario en el que existe más de una llamada a sí mismo dentro del mismo método es la definición literal de la recursividad múltiple.\nLa opción D es falsa, porque la situación en la que aparece como parámetro de la llamada otra llamada define estrictamente a la recursividad anidada."
   },
   {
    "q": "En la recursividad nos vamos a encontrar siempre:",
    "options": [
     "Una condicion de terminación o caso base.",
     "Un método que se llama a si mismo una o mas veces. O indirectamente entre metodos.",
     "La opcion a) y b) es correcta.",
     "Ninguna de las opciones es correcta."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. La opción A y B es correcta.\nSegún el material de estudio, concretamente en el resumen y los apartados teóricos de la unidad dedicada a la recursividad, se establecen de forma explícita ambas afirmaciones como elementos definitorios e indispensables de esta técnica de programación.\nEn relación con la opción B, el texto indica textualmente que la principal característica de la recursividad es que en el mismo cuerpo del método existe una o más llamada al propio método. Además, al explicar los tipos de recursividad, el temario confirma que estas llamadas pueden ser simples, múltiples o cruzadas o indirectas.\nEn relación con la opción A, el temario especifica que al plantear un problema con recursividad es necesario definir una condición de terminación o caso base. Las diapositivas recalcan como regla de diseño que debe haber siempre un caso base para terminar, ya que de lo contrario el comportamiento derivaría en un bucle infinito.\nAl ser los dos apartados condiciones teóricas estrictamente necesarias y presentes siempre en la recursividad, la opción conjunta C es la respuesta definitiva."
   },
   {
    "q": "La complejidad algoritmica se puede medir:",
    "options": [
     "Con la anotación Big-0 (Notación Asintótica o Notación Landau).",
     "Con la anotación cromática.",
     "En unidades de tiempo.",
     "En unidades metricas."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Con la anotación Big-0 (Notación Asintótica o Notación Landau).\nSegún el material de estudio, concretamente en el apartado y el resumen dedicados a la complejidad algorítmica de la unidad 11, se establece de forma literal que la forma de medir la complejidad algorítmica es mediante la notación Big-O, también llamada Notación Asintótica o Notación Landau. Esta notación sirve para medir cómo se va a comportar el algoritmo en función del tamaño de los datos de entrada.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción C es falsa como unidad de medida. El temario especifica que la complejidad algorítmica sí estudia la cantidad de recursos que puede consumir una solución en base al tiempo que tarda y la memoria que necesita, pero la medición estandarizada no se hace en unidades de tiempo literales, sino precisamente mediante la notación asintótica o Big-O.\nLas opciones B y D son completamente falsas, ya que anotación cromática o unidades métricas son términos que no guardan ninguna relación con la teoría de análisis de algoritmos estipulada en el material."
   },
   {
    "q": "La diferencia entre la recursividad simple y multiple depende de:",
    "options": [
     "El número de llamadas.",
     "Si en los parametros de una de las llamadas se incluye almenos una propia llamada.",
     "La cantidad de métodos que hacen las llamadas.",
     "Ninguna de las anteriores."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. El número de llamadas.\nSegún el material de estudio, concretamente en el apartado y resumen dedicados a los tipos de recursividad, la diferencia entre estas dos categorías radica exclusivamente en cuántas veces el método se invoca a sí mismo. El temario lo define literalmente de la siguiente manera: la recursividad simple solo existe una sola llamada a sí mismo en el cuerpo del método, mientras que la recursividad múltiple existe más de una llamada a sí mismo en el cuerpo del método.\nA modo de aclaración sobre por qué las demás opciones definen conceptos diferentes y, por tanto, son incorrectas:\nLa opción B es falsa, ya que la característica de que aparezca como parámetro de la llamada otra propia llamada define estrictamente a la recursividad anidada.\nLa opción C es falsa, debido a que la existencia de dos o más métodos distintos que se hacen llamadas entre sí es la definición de la recursividad cruzada o indirecta.\nAl ser la opción A cierta y estar estipulada en la teoría, la opción D queda lógicamente descartada."
   },
   {
    "q": "Que orden de complejidad es la peor:",
    "options": [
     "O(1)",
     "O(n log n)",
     "O(n2)",
     "O(log n)"
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. O(n2).\nSegún el material de estudio, concretamente en el apartado dedicado a la complejidad algorítmica de la unidad 11, los distintos tipos de orden están clasificados explícitamente según el coste que consumen de recursos. El temario detalla que el orden de menor a mayor consumo es el siguiente: O(1) < O(log n) < O(n) < O(n log n) < O(n2) < O(n3) < O(na) < O(an) < O(n!).\nSiguiendo esta jerarquía oficial estipulada en la teoría, de las opciones proporcionadas en la pregunta, la complejidad cuadrática O(n2) es la que conlleva un mayor coste de recursos y, por tanto, representa el peor orden de complejidad.\nA modo de aclaración sobre las demás opciones:\nLa opción A es falsa, ya que O(1) es la más rápida porque el tiempo es constante y no varía según el tamaño de los datos.\nLa opción D es falsa, ya que O(log n) es muy eficiente y se aplica típicamente al dividir el problema en partes más pequeñas.\nLa opción B es falsa, porque aunque O(n log n) es menos eficiente que las anteriores, sigue siendo mejor que la cuadrática O(n2)."
   },
   {
    "q": "Que reglas básicas nos ayuda a calcular la orden de complejidad de un algoritmo:",
    "options": [
     "En la recursividad la orden de complejidad depende del caso base y de los recurrentes.",
     "Las sentencias if/else su orden se cogera de la mayor de cualquiera de sus partes condicionales.",
     "En los bucles anidados se partira de O(n2) a O(na) según el nivel de anidamiento.",
     "Todas las anteriores son correctas."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Todas las anteriores son correctas.\nSegún el material de estudio, concretamente en el apartado de la unidad 11 dedicado a las reglas básicas para el cálculo de órdenes de complejidad, todas las afirmaciones expuestas en las opciones A, B y C son pautas literales estipuladas en la teoría para determinar qué orden corresponde al desarrollo de un algoritmo.\nEn relación con la opción A, el temario especifica textualmente que en recursividad la complejidad del algoritmo viene dada por el caso base y de los recurrentes.\nEn relación con la opción B, el texto establece como regla básica que en estructuras condicionales, como if o if/else, la complejidad siempre será la mayor de cualquiera de sus partes condicionales.\nEn relación con la opción C, la teoría indica de forma explícita que si tenemos más de un bucle dentro de otro ya partiremos de una orden de O(n2) a O(na).\nAl ser ciertas, literales y complementarias todas estas directrices, la opción D es la respuesta definitiva que engloba correctamente a las demás."
   },
   {
    "q": "Que tipos de recursividad existen:",
    "options": [
     "Simple, multiple, cruzada o anidada.",
     "Simple, multiple, cruzada o anillada.",
     "Doble, unificada, indirecta o anillada.",
     "Doble, anillada, simple o cruzada."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Simple, multiple, cruzada o anidada.\nSegún el material de estudio, concretamente en los apartados y el resumen de la unidad 11 dedicados a los tipos de recursividad, se establece de forma explícita que existen cuatro tipos o clasificaciones: recursividad simple, recursividad múltiple, recursividad cruzada o indirecta, y recursividad anidada.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLas opciones B, C y D son falsas, ya que introducen términos que no forman parte de la clasificación algorítmica expuesta en el temario, como anillada, doble o unificada.\nAl ser la opción A la única que recoge exactamente la clasificación oficial, es la respuesta correcta."
   },
   {
    "q": "Que ventaja no aporta la recursividad.",
    "options": [
     "Se emplea en patrones muy concretos.",
     "Apenas consume memoria.",
     "Hace mas sencillo el algoritmo.",
     "Evita el abuso de sentencias de control y bucles."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Apenas consume memoria.\nSegún el material de estudio, concretamente en el apartado dedicado a las ventajas e inconvenientes de la unidad sobre recursividad, se establece de forma explícita exactamente lo contrario: uno de los principales inconvenientes de esta técnica es que necesita hacer uso de más memoria, aumenta la pila de llamadas considerablemente y, por consecuencia, el programa se vuelve más lento. Por lo tanto, afirmar que apenas consume memoria es falso y constituye una desventaja, no una ventaja.\nA modo de aclaración sobre por qué las demás opciones sí son ventajas genuinas:\nLas opciones A, C y D son las ventajas textuales del temario. El texto indica literalmente que la recursividad se emplea para patrones concretos que de forma iterativa no se pueden llegar a plantear, hace más sencillo el algoritmo y evita el abuso de sentencias de control y bucles."
   },
   {
    "q": "Se puede definir la recursividad como:",
    "options": [
     "Una técnica de resolver determinados problemas siguiendo un flujo lineal. Con diferentes llamadas a distintos métodos.",
     "Una técnica de resolver cualquier problema siguiendo un flujo lineal. Con diferentes llamadas a distintos métodos.",
     "Una técnica de resolver determinados problemas siguiendo un flujo cíclico. Extrayendo partes mas pequeñas y unirlas en una sola.",
     "Una técnica de resolver determinados problemas siguiendo un flujo cíclico, dividiendo el problema en partes más pequeñas hasta una condición de finalización."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Una técnica de resolver determinados problemas siguiendo un flujo cíclico, dividiendo el problema en partes más pequeñas hasta una condición de finalización.\nSegún el material de estudio, concretamente en el apartado de la unidad 11 dedicado al concepto de recursividad, la teoría establece literalmente esta definición. El texto indica que la recursividad es una técnica que permite resolver determinados problemas de forma cíclica o circular y detalla de forma explícita que para aplicarla hay que dividir el problema en subproblemas más pequeños tantas veces como sea necesario hasta una condición de finalización.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLas opciones A y B son falsas, ya que afirman que la recursividad sigue un flujo lineal. El material subraya expresamente lo contrario al advertir que esta técnica es difícil de entender ya que no sigue un flujo lineal iterativo, sino cíclico o circular.\nLa opción C es incorrecta, debido a que, aunque acierta al identificar el flujo como cíclico, define erróneamente su mecanismo. La teoría es clara al estipular que el proceso fundamental consiste en dividir el problema de manera sucesiva hasta topar obligatoriamente con una condición de terminación o caso base."
   },
   {
    "q": "Según el código \"for(int i = 100; i>0; i/=2) { }\" que orden complejidad le corresponde:",
    "options": [
     "O(1)",
     "O(log n)",
     "O(n3)",
     "O(n log n)"
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. O(log n).\nSegún el material de estudio, concretamente en el apartado de cálculo de complejidad algorítmica, se presenta un caso exactamente igual donde un bucle reduce su índice dividiéndolo entre 2 en cada iteración. La teoría especifica que en estos casos el bucle nunca va a recorrer el array completo, ya que el índice por cada iteración se divide entre 2, con lo cual podemos determinar que le corresponde O(log n). Este comportamiento define a la complejidad logarítmica, ya que divide el problema en partes más pequeñas, simplificando su resolución.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que O(1) corresponde a instrucciones simples que se ejecutan una sola vez, sin bucles dependientes del tamaño de los datos.\nLa opción C es falsa, debido a que para alcanzar O(n3) se requiere normalmente la ejecución de bucles anidados de tres niveles.\nLa opción D es falsa, porque O(n log n) requiere además una parte lineal combinada con una división del problema, como ocurre en ciertos algoritmos de ordenación, y no es el caso de este bucle."
   }
  ]
 },
 "unidad12": {
  "name": "Unidad 12: Ficheros",
  "questions": [
   {
    "q": "¿Como podemos comprobar si un fichero o directorio existe?",
    "options": [
     "Usando isFile()",
     "Usando isDirectory()",
     "Usando exists()",
     "Usando getPath()"
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. Usando exists().\nSegún el material de estudio, concretamente en la tabla de métodos para operar con sistemas de ficheros de la clase File, se establece explícitamente que el método exists() es el que comprueba si la ruta existe. Dado que una ruta puede apuntar tanto a un fichero como a un directorio, este es el método adecuado para verificar su existencia general.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa en este contexto, ya que isFile() no comprueba la existencia general de la ruta, sino que determina de forma específica si el elemento al que apunta la ruta es un fichero.\nLa opción B es falsa, debido a que isDirectory() se utiliza específicamente para comprobar si la ruta corresponde a un directorio.\nLa opción D es falsa, porque el método getPath() únicamente sirve para obtener la ruta en formato de texto y no realiza ninguna comprobación sobre si dicho archivo o directorio existe realmente en el sistema."
   },
   {
    "q": "Con FileWriter podemos:",
    "options": [
     "Escribir para un flujo de caracteres.",
     "Escribir para un flujo de bytes.",
     "Escribir para un flujo predeterminado.",
     "Escribir o leer un flujo de bytes."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Escribir para un flujo de caracteres.\nSegún el material de estudio, concretamente en los apartados dedicados al manejo de flujos, la clase FileWriter se encuentra clasificada explícitamente dentro de las clases para el manejo de flujos de caracteres. El temario detalla que esta clase permite trabajar con ficheros de texto manejando la información como caracteres.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLas opciones B y D son falsas, ya que el manejo de un flujo de bytes no se realiza con FileWriter. Para escribir o leer secuencias de bytes se deben utilizar clases como FileOutputStream o FileInputStream.\nLa opción C es falsa, debido a que los flujos estándar o predeterminados no requieren el uso de FileWriter, sino de herramientas como System.out, System.err y System.in."
   },
   {
    "q": "En Java un flujo se denomina:",
    "options": [
     "Flush",
     "Stream",
     "Eoa",
     "Ninguna de las anteriores."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Stream.\nSegún el material de estudio, concretamente en el apartado de introducción a los flujos de comunicación y en el resumen de la unidad dedicada a este tema, se define a los flujos de datos como una secuencia ordenada de datos que se transmiten desde una fuente hacia un destino, y la teoría especifica de forma literal que en Java se denomina Stream.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que flush no es el término para denominar a un flujo general, sino el nombre de un método específico utilizado en ciertas clases de escritura para consolidar los datos escritos.\nLa opción C es falsa, debido a que Eoa no es un término que forme parte de la arquitectura de flujos expuesta en la teoría.\nAl ser cierta y textual la opción B, la opción D queda lógicamente descartada."
   },
   {
    "q": "Es habitual trabajar directamente con ficheros de tipo de datos",
    "options": [
     "De bytes o caracteres.",
     "De enteros.",
     "De cadena de caracteres.",
     "De hexadecimal."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. De bytes o caracteres.\nSegún el material de estudio, concretamente en la unidad dedicada a la lectura y escritura de información, el manejo de flujos de datos y tipos de ficheros se divide en dos grandes categorías fundamentales con las que es habitual trabajar directamente: los ficheros o flujos de bytes y los ficheros o flujos de caracteres.\nLos flujos de bytes transmiten y almacenan la información en formato binario, mientras que los flujos de caracteres transmiten y almacenan datos de tipo texto.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción C es incompleta, ya que solo abarca los ficheros de texto y deja fuera toda la rama de ficheros binarios.\nLas opciones B y D son falsas, debido a que Java no categoriza los ficheros o sus flujos base como de enteros o hexadecimales. La tipología base sobre la que se asientan las lecturas y escrituras siempre es de bytes o de caracteres."
   },
   {
    "q": "La serialización consiste en:",
    "options": [
     "Guardar y leer datos de tipo primitivo en un fichero.",
     "Guardar y leer objetos de un fichero.",
     "Guardar y leer serie de datos en un fichero.",
     "Guardar y leer cadena de caracteres."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Guardar y leer objetos de un fichero.\nSegún el material de estudio, concretamente en el apartado dedicado al almacenamiento de información, se define explícitamente a la serialización como el proceso de almacenar objetos en ficheros. La teoría especifica que, mediante esta técnica, es posible guardar objetos de una clase transformándolos en un conjunto de bytes para conservarlos y darles persistencia. Además, el temario detalla que el proceso inverso para recuperarlos se denomina deserialización.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que el almacenamiento de datos primitivos en ficheros binarios se realiza con clases como DataOutputStream y DataInputStream, pero eso no define técnicamente la serialización.\nLa opción C es falsa, debido a que es una descripción demasiado genérica que realmente encaja mejor con el funcionamiento de un flujo de datos estándar.\nLa opción D es falsa, porque la gestión estricta de cadenas de caracteres corresponde al trabajo con ficheros de texto, no al mecanismo de serializar objetos."
   },
   {
    "q": "Las etapas de la utilización de flujos son:",
    "options": [
     "Transmisión y cierre.",
     "Apertura, transmisión y cierre.",
     "Apertura y transmisión.",
     "Ninguna de las anteriores."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Apertura, transmisión y cierre.\nSegún el material de estudio, concretamente en el apartado dedicado a la utilización de flujos y en su resumen, se establece de forma explícita que el funcionamiento para utilizar los flujos se basa en tres etapas: apertura inicial, transmisión y cierre.\nLa apertura consiste en conectar con la fuente del flujo, la transmisión corresponde al uso del flujo para leer o escribir información, y el cierre sirve para finalizar la conexión y liberar memoria y recursos.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLas opciones A y C son falsas por estar incompletas. La opción A omite la apertura, mientras que la opción C omite el cierre.\nAl ser cierta y exacta la opción B, la opción D queda lógicamente descartada."
   },
   {
    "q": "Los flujos predeterminados",
    "options": [
     "Son flujos que ya estan creados y no es necesario definirlos.",
     "Son flujos no habituales.",
     "Son flujos que hay que crearlos y definirlos.",
     "Ninguna de las anteriores."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Son flujos que ya están creados y no es necesario definirlos.\nSegún el material de estudio, concretamente en el apartado de flujos predeterminados, se establece de forma literal que ya existen algunos flujos estándar de datos definidos sin necesidad de crearlos. El temario especifica explícitamente que para los flujos predeterminados o estándar no es necesario crear o cerrar el stream debido a que estas herramientas ya están desarrolladas en el sistema, refiriéndose a System.in, System.out y System.err.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción C es directamente falsa, ya que afirma justamente lo contrario de lo estipulado en el temario.\nLa opción B es falsa, debido a que referirse a ellos como no habituales carece de sentido, pues son precisamente los flujos estándar y por defecto para la comunicación más común de cualquier programa.\nAl ser la opción A literal y exacta, la opción D queda lógicamente descartada."
   },
   {
    "q": "Para crear un directorio usaremos:",
    "options": [
     "createNewFile()",
     "createDirectory()",
     "File(String ruta)",
     "mkdir()"
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. mkdir().\nSegún el material de estudio, concretamente en el apartado y las tablas dedicadas a la creación y eliminación de ficheros y directorios, se establece de forma explícita que para la clase File, el método mkdir() es el que crea un directorio en la ruta que contiene File.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que el método createNewFile() no sirve para crear directorios, sino para crear un fichero vacío.\nLa opción B es falsa, debido a que createDirectory() no es el método expuesto en la teoría para este fin.\nLa opción C es falsa, porque la sintaxis File(String ruta) corresponde al constructor de la clase. Su función es únicamente inicializar el objeto en memoria apuntando a dicha ruta, pero no crea físicamente el directorio en el sistema."
   },
   {
    "q": "Que clase se utilizará para acceder directamente a una parte de un fichero",
    "options": [
     "FileReader",
     "RandomAccessFile",
     "BufferedReader",
     "File"
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. RandomAccessFile.\nSegún el material de estudio, concretamente en los apartados dedicados al modo de acceso directo y al uso de los flujos, se establece de forma explícita que para el acceso directo se usará la clase RandomAccessFile. El temario detalla que esta clase se utiliza específicamente cuando se requiere leer o escribir en ficheros binarios accediendo a cualquier posición del archivo de forma directa, mediante métodos como seek(), en lugar de recorrerlo desde el principio.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLas opciones A y C son falsas, ya que FileReader y BufferedReader están destinadas al manejo de flujos de caracteres y su funcionamiento se basa en un acceso secuencial.\nLa opción D es falsa, debido a que la clase File no se emplea para acceder ni modificar los datos internos de un fichero, sino para operaciones sobre el sistema de archivos, como creación, eliminación o consulta de rutas y permisos."
   },
   {
    "q": "Que clasificaciones se puede encontrar en los flujos:",
    "options": [
     "Según el tipo de datos, dirección del flujo y la forma de acceso.",
     "Según el canal del medio y la codificación.",
     "Según el uso al que esta destinado.",
     "Según su acceso."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Según el tipo de datos, dirección del flujo y la forma de acceso.\nSegún el material de estudio, concretamente en el apartado de tipos de flujo y en el resumen de la unidad, se establece de forma explícita que se pueden clasificar los flujos según el tipo de datos, la dirección del flujo o la forma en que se accede.\nEl temario detalla estas tres categorías de la siguiente manera: según el tipo de datos pueden ser flujos de bytes, de caracteres o estándar; según la dirección del flujo pueden ser de entrada, salida o entrada y salida; y según la forma de acceso pueden ser secuenciales o de acceso directo.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLas opciones B y C son falsas, ya que esos criterios no forman parte de la clasificación técnica de los flujos expuesta en el temario.\nLa opción D es incorrecta por estar incompleta, puesto que, aunque menciona correctamente el acceso, omite los otros dos pilares fundamentales de la clasificación general."
   }
  ]
 },
 "unidad13": {
  "name": "Unidad 13: JPA",
  "questions": [
   {
    "q": "¿Qué es JPA?",
    "options": [
     "Un lenguaje de programación.",
     "Un conjunto de herramientas para trabajar la persistencia en base de datos en Java.",
     "Un conjunto de herramientas para trabajar la persistencia en base de datos en cualquier plataforma.",
     "Ninguna de las anteriores."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Un conjunto de herramientas para trabajar la persistencia en base de datos en Java.\nSegún el material de estudio, JPA (Java Persistence API) se define como un API o un conjunto de herramientas utilizado para trabajar con la persistencia en bases de datos específicamente para Java.\nEs el estándar establecido para manejar y persistir datos relacionales a objetos directamente desde este lenguaje de programación.\n\nA modo de aclaración sobre las demás opciones:\nLa opción A es incorrecta porque JPA no es un lenguaje de programación por sí mismo, sino una Interfaz de Programación de Aplicaciones (API) orientada al lenguaje Java.\n(Para las consultas dentro de JPA se suele utilizar el lenguaje JPQL).\nLa opción C es incorrecta porque JPA está diseñado y estandarizado específicamente para el ecosistema de Java, no para trabajar la persistencia de forma nativa en \"cualquier plataforma\" o lenguaje."
   },
   {
    "q": "¿Qué gestor de base de datos aplica orientado a objetos?",
    "options": [
     "Microsoft SQL Server",
     "MySQL",
     "ObjectDB",
     "MongoDB"
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. ObjectDB.\nSegún el material de estudio, ObjectDB es uno de los gestores que aplica el modelo de base de datos orientada a objetos (BDOO), y es la herramienta específica que se utiliza en el temario para aprender a trabajar la persistencia de objetos en Java.\nOtros ejemplos de este tipo de bases de datos mencionados en el texto son Db4o, Objectivity/DB, ObjectStore, GemStone/S y Wakanda.\n\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLas opciones A (Microsoft SQL Server) y B (MySQL) son incorrectas porque se definen en el temario explícitamente como gestores de bases de datos relacionales.\nLa opción D (MongoDB) es incorrecta, ya que no forma parte de los ejemplos de bases de datos orientadas a objetos citados en el material."
   },
   {
    "q": "Con el método .createQuery(String) podemos:",
    "options": [
     "Crear una query de consulta, actualización o borrado pasada como String por parametro.",
     "Crear una query de solo consulta pasada como String por parametro.",
     "Crear una query de inserción pasada como String por parametro.",
     "Crear una query de actualización o borrado pasada como String por parametro."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Crear una query de consulta, actualización o borrado pasada como String por parametro.\nSegún el material de estudio, el método .createQuery(String) se utiliza para construir una query dinámica en tiempo de ejecución, pasando como parámetro una cadena de texto (String) con la sentencia escrita en lenguaje JPQL.\nEste lenguaje soporta SELECT, UPDATE y DELETE.\n\nA modo de aclaración:\nLa opción B es falsa porque no se limita solo a consultas.\nLa opción C es falsa porque la inserción se realiza con .persist().\nLa opción D es falsa porque es incompleta."
   },
   {
    "q": "¿Qué campos de una clase no se guardarán en una base de datos orientada a objetos?",
    "options": [
     "Todos los campos se guardan siempre.",
     "Los campos que se declaren como final, static, transient o lleve la etiqueta @Transient",
     "Los que tengan visibilidad privada.",
     "Los que lleven la etiqueta @FieldNotIncluded."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Los campos que se declaren como final, static, transient o lleve la etiqueta @Transient.\nSegún el material de estudio, estos campos no son persistentes.\n\nAclaraciones:\nLa opción A es falsa.\nLa opción C es falsa (deben ser privados).\nLa opción D es falsa porque no existe esa anotación."
   },
   {
    "q": "¿Qué característica es correcta en una base de datos orientada a objetos?",
    "options": [
     "Su acceso es lento.",
     "Usan los mismos tipos de datos que el lenguaje de programación.",
     "Se basan en relaciones.",
     "Trabaja con tablas."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B.\nSegún el material, usan los mismos tipos de datos del lenguaje.\n\nAclaraciones:\nLa opción A es falsa (son más rápidas).\nC y D pertenecen a bases relacionales."
   },
   {
    "q": "¿Qué condición debe cumplir una clase para persistirse?",
    "options": [
     "Tiene que tener un constructor sin argumentos.",
     "Los campos deben ser públicos.",
     "No necesita getters/setters.",
     "No debe ser serializable."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A.\nDebe tener constructor sin argumentos, campos privados, getters/setters y ser serializable.\n\nLas demás opciones son falsas."
   },
   {
    "q": "¿Qué hace el método .persist(Object)?",
    "options": [
     "Mantiene el objeto en memoria.",
     "Aplica serialización.",
     "Inicia una transacción.",
     "Guardar el objeto en la base de datos."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D.\nEl método .persist() guarda el objeto en la base de datos.\n\nLas demás opciones son incorrectas."
   },
   {
    "q": "¿Qué hace entityManager.find(Persona.class, 1)?",
    "options": [
     "Busca una Persona con clave primaria 1.",
     "Busca una persona.",
     "Sustituye una persona.",
     "Ninguna."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Busca en la base de datos un elemento Persona que tiene como clave primaria el valor 1.\nSegún el material de estudio, se utiliza el método .find(clase, identificador).\n\nLas demás opciones son incorrectas."
   },
   {
    "q": "JPQL se puede usar para",
    "options": [
     "Definir objetos.",
     "Inserción de datos.",
     "Consultas, actualización y borrado de datos.",
     "Ninguna."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C.\nJPQL permite SELECT, UPDATE y DELETE.\n\nLas demás opciones son incorrectas."
   },
   {
    "q": "Una base de datos orientada a objetos...",
    "options": [
     "La información la representa en forma de objetos.",
     "Aplica el paradigma orientado a objetos.",
     "Se caracteriza por ser NoSQL.",
     "Todas las opciones son correctas."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D.\nCumple todas esas características."
   }
  ]
 },
 "unidad14": {
  "name": "Unidad 14: SQL",
  "questions": [
   {
    "q": "DELETE SQL:",
    "options": [
     "Borrar filas",
     "Borrar registros",
     "Borrar columnas",
     "Las dos primeras son correctas"
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es D: Las dos primeras son correctas. La opción C es incorrecta, ya que la sentencia DELETE de SQL interviene sobre los registros/filas y no se utiliza para borrar las columnas que representan la estructura o los campos de la tabla."
   },
   {
    "q": "Existen claves primarias o PK dentro de una tabla que identifican inequívocamente:",
    "options": [
     "Campo",
     "Columna",
     "Registro",
     "Ninguna de las anteriores es correcta."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es C: Un registro. Dentro de esta tabla, existen claves primarias o PK que sirven exactamente para identificar inequívocamente un registro.\n\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\n\nLas opciones A y B son falsas, debido a que un campo y una columna son el mismo concepto (representan la estructura o los atributos de la tabla), mientras que la clave primaria (PK) se utiliza para distinguir y localizar individualmente cada registro o fila completa de datos almacenada en esa tabla."
   },
   {
    "q": "Lenguaje de programación para la definición de estructuras de datos, empleado en los sistemas gestores de bases de datos:",
    "options": [
     "DDL",
     "DML",
     "DCL",
     "Todas las anteriores son incorrectas"
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es A: DDL. Según el material de estudio, DDL (Data Definition Language o Lenguaje de Definición de Datos) se describe textualmente como el \"lenguaje de programación para la definición de estructuras de datos, empleado en los sistemas gestores de bases de datos\".\n\nMediante el uso de sentencias DDL es posible realizar la definición inicial de los datos, como crear las bases de datos, las tablas y las vistas.\n\nA modo de aclaración sobre por qué la alternativa más cercana es incorrecta:\n\nLa opción B (DML) es falsa en este contexto, ya que DML (Data Manipulation Language o Lenguaje de Modificación de Datos) no crea la estructura, sino que se emplea para manipular o modificar los datos dentro de una estructura ya creada (es decir, para añadir, cambiar o eliminar la información contenida en las tablas)."
   },
   {
    "q": "Los drivers son librerías en ficheros .jar:",
    "options": [
     ".jar",
     ".xml",
     ".iso",
     "Ninguna de las anteriores es correcta"
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es A: .jar. Según el material de estudio, para establecer cualquier conexión a una base de datos desde Java, es necesario usar un driver específico que dependerá del tipo de base de datos y del proveedor.\n\nEl temario especifica textualmente que \"los drivers son librerías en ficheros .jar\" que se descargan desde las páginas web oficiales de cada proveedor y se añaden al proyecto (por ejemplo, en el Java Build Path) para dotarlo de la funcionalidad necesaria.\n\nA modo de aclaración sobre las demás opciones:\n\nLas extensiones .xml (archivos de marcas/configuración) e .iso (imágenes de discos) son incorrectas, ya que en el ecosistema Java las librerías empaquetadas (como es el caso de los drivers de conexión JDBC) utilizan siempre la extensión de archivo comprimido Java Archive (.jar)."
   },
   {
    "q": "MariaDB es:",
    "options": [
     "Librería",
     "Un gestor de base de datos relacionales.",
     "Objeto SQL",
     "Un tipo de base de datos orientada a objetos."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es B: Un gestor de base de datos relacionales. A modo de aclaración sobre las demás opciones:\n\nLa opción A es incorrecta, porque en este contexto una \"librería\" hace referencia al archivo empaquetado (el driver .jar, como mariadb-java-client-3.0.5.jar) que se añade al proyecto Java para establecer la conexión, pero MariaDB en sí mismo es el servidor/gestor completo.\n\nLa opción C es falsa, ya que SQL (Structured Query Language) es el lenguaje estandarizado que se emplea para interactuar con la base de datos (mediante sentencias como SELECT, INSERT o UPDATE), no un objeto.\n\nLa opción D es falsa, debido a que el material hace una distinción muy clara entre las bases de datos orientadas a objetos (como ObjectDB, abordada en un tema anterior) y las bases de datos relacionales (como MariaDB), las cuales estructuran su información mediante tablas, columnas y filas."
   },
   {
    "q": "MariaDB permite introducir comandos SQL mediante:",
    "options": [
     "Client Command",
     "Command MySQL",
     "MySQL Client",
     "Ninguna de las anteriores es correcta"
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es C: MySQL Client. Según el material de estudio, una vez instalado el servidor de MariaDB, esta plataforma contiene y permite hacer uso de la herramienta MySQL Client.\n\nEste programa se define explícitamente como \"un cliente de tipo consola para introducir comandos SQL para operar con las bases de datos\", permitiendo trabajar directamente con el servidor para crear bases de datos, tablas, etc.\n\nA modo de aclaración sobre las demás opciones:\n\nLas opciones A y B son incorrectas porque \"Client Command\" y \"Command MySQL\" no son los nombres reales de la herramienta de consola incluida con MariaDB para este fin."
   },
   {
    "q": "Para establecer cualquier conexión a una base de datos desde Java, es necesario:",
    "options": [
     "Emplear un driver específico",
     "Emplear el objeto statement.",
     "Emplear una librería con ficheros .iso.",
     "Todas incorrectas"
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es A: Emplear un driver específico. A modo de aclaración sobre las demás opciones:\n\nLa opción B es incorrecta, ya que el objeto Statement (declaración de trabajo) se crea a partir de la conexión una vez que esta ya ha sido exitosamente establecida; su función es permitir la ejecución de operaciones y sentencias SQL sobre la base de datos, no iniciar la conexión.\n\nLa opción C es incorrecta, debido a que el temario especifica textualmente que \"los drivers son librerías en ficheros .jar\", por lo que utilizan la extensión nativa de Java y no el formato .iso."
   },
   {
    "q": "Podemos ejecutar sentencias SQL en las bases de datos mediante el empleo de:",
    "options": [
     "El Objeto statement",
     "ElObjeto abstract",
     "El Objeto execute",
     "Todas incorrectas"
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es A: El objeto statement. A modo de aclaración sobre por qué las demás opciones son incorrectas:\n\nLas opciones B y C son falsas porque en la API de conexión a bases de datos de Java (JDBC) no se utilizan objetos llamados \"abstract\" ni \"execute\" para este propósito. Cabe destacar que execute, executeQuery o executeUpdate son los métodos (las acciones) que se invocan a través del objeto Statement para lanzar la sentencia, pero no son el objeto en sí."
   },
   {
    "q": "Tras emplear setAutoCommit(false) deberemos emplear:",
    "options": [
     "commit()",
     "rollback()",
     "Las dos anteriores son correctas",
     "Todas incorrectas"
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es C: Las dos anteriores son correctas. Se empleará commit() si todas las operaciones del bloque se han ejecutado correctamente para guardar los cambios de forma definitiva.\n\nSe empleará rollback() en caso de que ocurra algún fallo (capturado generalmente en un bloque catch), para cancelar la transacción y revertir los cambios realizados hasta ese momento.\n\nAl ser necesarios y correctos ambos métodos para la gestión manual de la transacción, la opción C es la adecuada."
   },
   {
    "q": "UPDATE SQL permite:",
    "options": [
     "Introducir nuevas filas",
     "Actualizar filas",
     "Introducir columnas",
     "Actualizar columnas"
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es B: Actualizar filas. A modo de aclaración sobre por qué las demás opciones son incorrectas:\n\nLa opción A es falsa, ya que para introducir nuevas filas en las tablas de la base de datos se emplea la sentencia de inserción INSERT INTO, no UPDATE.\n\nLas opciones C y D son falsas, porque UPDATE forma parte del Lenguaje de Modificación de Datos (DML) y sirve para manipular la información contenida en las filas/registros existentes. No se utiliza para modificar la estructura de la tabla (como introducir o actualizar la estructura de las columnas), lo cual correspondería a sentencias del Lenguaje de Definición de Datos (DDL). Aunque con UPDATE se modifiquen los valores que toman ciertas columnas en un registro, la acción en sí se define como actualizar la fila."
   }
  ]
 },
 "unidad15": {
  "name": "Unidad 15: Interfaz gráfica",
  "questions": [
   {
    "q": "AWT:",
    "options": [
     "A. Es una librería anterior que ha permitido la creación de otras como Swing.",
     "B. AWT y Swing se encuentran al mismo nivel, sin influenciarse la una a la otra.",
     "C. AWT es una evolución de Swing.",
     "D. Ninguna de las anteriores es correcta."
    ],
    "correct": 0,
    "explanation": "Según el material de estudio, AWT (Abstract Window Toolkit) es la librería más nativa de Java para la creación de interfaces gráficas. Posteriormente, se desarrolló la librería Swing, la cual se define explícitamente en el temario como \"una evolución de AWT que incorpora nuevas herramientas al tiempo que elimina algunas limitaciones\". Por lo tanto, AWT es la tecnología predecesora sobre la que se construyó Swing.\n\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\n\nLa opción B es falsa, ya que no se encuentran al mismo nivel ni son independientes; Swing es una evolución directa que parte de la base de AWT.\n\nLa opción C es falsa, porque afirma exactamente lo contrario a la realidad: es Swing la que es una evolución de AWT, y no al revés."
   },
   {
    "q": "Coloca cada componente horizontalmente de izquierda a derecha. Si sobrepasa la fila comienza en la siguiente:",
    "options": [
     "A. BorderLayout.",
     "B. CardLayout.",
     "C. FlowLayout.",
     "D. GridLayout."
    ],
    "correct": 2,
    "explanation": "Según el material de estudio, el administrador de componentes FlowLayout se define textualmente como aquel que \"coloca cada componente horizontalmente de izquierda a derecha. Si sobrepasa la fila comienza en la siguiente\".\n\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\n\nLa opción A es falsa, ya que BorderLayout no organiza los elementos en filas, sino que los distribuye en el centro de la ventana y en sus cuatro bordes (identificados como NORTH, SOUTH, EAST y WEST).\n\nLa opción B es falsa, debido a que CardLayout gestiona los componentes superponiéndolos en el mismo espacio, permitiendo mostrarlos uno tras otro como si fuera una baraja de cartas haciendo uso del método .next().\n\nLa opción D es falsa, porque aunque GridLayout también distribuye los componentes de izquierda a derecha, obliga a que estos sigan estrictamente \"el patrón de una tabla\", encajándolos en una cuadrícula de filas y columnas predefinidas."
   },
   {
    "q": "Deberemos instalar WindowBuilder si:",
    "options": [
     "A. NetBeans no cuenta con un módulo para la herramienta gráfica.",
     "B. Eclipse no cuenta con un módulo para la herramienta gráfica.",
     "C. MySQL no cuenta con un módulo para la herramienta gráfica.",
     "D. Ninguna de las anteriores."
    ],
    "correct": 1,
    "explanation": "Según el material de estudio, el entorno de desarrollo NetBeans ya trae incorporado por defecto un módulo que ofrece la herramienta gráfica para el desarrollo de interfaces. Sin embargo, en el caso de Eclipse, si no lleva el módulo instalado, será necesario instalar la herramienta WindowBuilder desde el Marketplace ubicado en el menú de ayuda.\n\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\n\nLa opción A es falsa porque NetBeans no necesita instalación adicional para esto, ya que la herramienta gráfica viene incorporada por defecto en el propio IDE.\n\nLa opción C es falsa ya que MySQL es un gestor de bases de datos relacionales y no un entorno de desarrollo integrado (IDE) de Java orientado a la creación de interfaces gráficas mediante herramientas como WindowBuilder."
   },
   {
    "q": "Elemento que capta un evento producido, por ejemplo, pulsando un botón, e inicia la acción consecuente:",
    "options": [
     "A. Driver.",
     "B. Listener.",
     "C. Writer.",
     "D. Todas las anteriores son incorrectas."
    ],
    "correct": 1,
    "explanation": "Según el material de estudio, concretamente en los conceptos fundamentales del tema de creación de interfaces gráficas, un Listener (o escuchador) se define textualmente como el \"elemento que capta un evento producido, por ejemplo, pulsando un botón, e inicia la acción consecuente\". Para que un evento se lleve a cabo, se necesita que un listener capture la interacción del usuario y ejecute la funcionalidad asociada.\n\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\n\nLa opción A es falsa, ya que un Driver, como vimos en temas anteriores, es una librería (fichero .jar) necesaria para establecer una conexión a una base de datos desde Java, no para interactuar con botones de una interfaz.\n\nLa opción C es falsa, debido a que Writer (y sus clases derivadas como FileWriter o PrintWriter) se refiere a las herramientas empleadas para manejar los flujos de salida o escritura de información (por ejemplo, guardar datos en un archivo de texto), y no a la gestión de eventos visuales."
   },
   {
    "q": "GridBagLayout:",
    "options": [
     "A. No existe.",
     "B. Es de AWT.",
     "C. Es de Swing.",
     "D. Aparece en ambos."
    ],
    "correct": 2,
    "explanation": "Según el material de estudio, en el apartado dedicado a la librería Swing, se explica que aunque esta librería hereda y utiliza los mismos manejadores (layouts) que AWT, también incorpora nuevos layouts más avanzados. El resumen de la unidad especifica textualmente que con Swing \"Se añaden layout como GridBagLayout, permitiendo colocar cada componente en la celda deseada de una cuadricula ya hecha\". Por lo tanto, el temario lo clasifica y presenta como una herramienta propia añadida en la evolución hacia Swing, destacando que es mucho más flexible que el GridLayout tradicional de AWT."
   },
   {
    "q": "Los componentes con una letra J delante del nombre:",
    "options": [
     "A. Necesitan la instalación de ambas librerías AWT y Swing.",
     "B. Requieren ser incorporados mediante código.",
     "C. Son componentes de prueba, se verán en la IDE, pero no en la interfaz real.",
     "D. Ninguna de las anteriores es correcta."
    ],
    "correct": 3,
    "explanation": "Según el material de estudio, los componentes que llevan una letra \"J\" delante de su nombre (como JButton, JFrame o JPanel) indican simplemente que pertenecen a la librería gráfica Swing, diferenciándose así de sus homólogos en la librería más antigua AWT (como Button o Frame).\n\nA modo de aclaración sobre por qué las demás opciones son falsas:\n\nLa opción A es falsa, ya que tanto AWT como Swing forman parte de los paquetes estándar de Java (java.awt y javax.swing) y no requieren una \"instalación\" externa conjunta. Simplemente se importan en el código según se necesiten.\n\nLa opción B es falsa, debido a que los componentes con la letra J (de Swing) no requieren obligatoriamente ser incorporados escribiendo código. Entornos de desarrollo como NetBeans o Eclipse (con WindowBuilder) disponen de herramientas gráficas con una paleta que permite añadirlos mediante \"arrastrar y soltar\" (drag and drop) en una pestaña de diseño visual.\n\nLa opción C es falsa, porque los componentes de Swing son los elementos definitivos que estructuran y dotan de funcionalidad a la interfaz gráfica real de la aplicación, no son meros componentes de prueba."
   },
   {
    "q": "Los eventos de Swing se diferencian en los de AWT en que:",
    "options": [
     "A. Deben incluir una J inicial.",
     "B. No requieren listener.",
     "C. Requieren que se diseñen en la pestaña Design.",
     "D. Ninguna de las anteriores es correcta."
    ],
    "correct": 3,
    "explanation": "Según el material de estudio, concretamente en el apartado dedicado a los eventos en la librería Swing, se especifica textualmente que \"El procedimiento de eventos es idéntico a AWT\". Por lo tanto, el manejo de eventos no presenta las diferencias descritas en ninguna de las otras alternativas.\n\nA modo de aclaración sobre por qué las demás opciones son falsas:\n\nLa opción A es falsa, ya que la letra \"J\" inicial se utiliza exclusivamente para nombrar y diferenciar los componentes o contenedores visuales de Swing (como JButton o JFrame) con respecto a los de AWT, pero esta regla no se aplica a las clases de los eventos (que siguen siendo los estándares de Java como ActionEvent, WindowEvent, etc.).\n\nLa opción B es falsa, debido a que el temario detalla que, para que un evento inicie una acción tras la interacción del usuario, siempre se requiere añadir un capturador o listener (como ActionListener), y esto es exactamente igual tanto en AWT como en Swing.\n\nLa opción C es falsa, porque aunque el uso de herramientas gráficas como WindowBuilder facilita el diseño visual arrastrando elementos en la pestaña Design, todo se puede programar e incorporar también de forma manual directamente escribiendo código en la pestaña Source."
   },
   {
    "q": "MotifLookAndFeel es un:",
    "options": [
     "A. Layout.",
     "B. Componente.",
     "C. Estilo para controles.",
     "D. Ninguna de las anteriores es correcta."
    ],
    "correct": 2,
    "explanation": "Según el material de estudio, dentro del apartado dedicado a la modificación de la apariencia en la librería Swing, se explica que esta librería permite cambiar el aspecto con el que se muestran los controles mediante una característica denominada Look & Feel. El temario lista explícitamente a MotifLookAndFeel como uno de los 5 estilos predefinidos a los que es posible cambiar la apariencia de la interfaz.\n\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\n\nLa opción A es falsa, ya que un Layout (como BorderLayout o FlowLayout) es un manejador utilizado para organizar y posicionar los elementos dentro de la ventana, no para darles estilo o color.\n\nLa opción B es falsa, debido a que los componentes son los propios elementos interactivos o visuales (como JButton, JLabel o JTextField) sobre los cuales se aplican estos estilos."
   },
   {
    "q": "No es un tipo de control de menús:",
    "options": [
     "A. MenuBar.",
     "B. ShortMenuCut.",
     "C. MenuItem.",
     "D. PopupMenu."
    ],
    "correct": 1,
    "explanation": "Según el material de estudio, concretamente en el apartado dedicado a la creación de menús dentro de la librería gráfica, se detalla que la clase principal para desarrollarlos es MenuComponent y que sus posibles controles son: MenuBar, Menu, MenuItem, MenuShortcut, PopupMenu y CheckboxMenuItem.\n\nA modo de aclaración:\n\nEl nombre correcto del control para gestionar atajos de teclado en los menús es MenuShortcut y no ShortMenuCut (que es un término inventado o mal escrito). Por lo tanto, al no existir, es la opción correcta para esta pregunta.\n\nLas demás alternativas (MenuBar, MenuItem y PopupMenu) sí son controles reales y válidos para la gestión de menús."
   },
   {
    "q": "Una interfaz gráfica permite emplear:",
    "options": [
     "A. Listener.",
     "B. Drag and drop.",
     "C. JTree.",
     "D. Ninguna de las anteriores."
    ],
    "correct": 1,
    "explanation": "Según el material de estudio, concretamente en el apartado dedicado a las Herramientas gráficas, se explica que desarrollar interfaces gráficas programando manualmente todo el código es una tarea costosa. Para evitar esto, los entornos de desarrollo (como Eclipse o NetBeans) disponen de un módulo de diseño visual (una interfaz gráfica de desarrollo en la pestaña Design) que nos facilita esta tarea \"permitiendo hacer drag a drop (arrastrar y soltar) de los controles\" desde una paleta directamente sobre la ventana, generando el código de forma automática. En las diapositivas de la unidad se destaca textualmente como una de sus características principales: \"Permiten el drag and drop\".\n\nA modo de aclaración sobre las demás opciones:\n\nLa opción A (Listener) es incorrecta como característica definitoria de la creación mediante interfaz gráfica, ya que un Listener (escuchador) es un elemento interno del código lógico que se emplea para captar un evento (como pulsar un botón) e iniciar una acción consecuente, independientemente de si la interfaz se hizo de manera visual o manual.\n\nLa opción C (JTree) es incorrecta, porque JTree no es una funcionalidad, técnica o herramienta en sí, sino un control o componente específico de la librería Swing que sirve para representar una estructura de datos en forma de jerarquía o árbol."
   }
  ]
 }
};
