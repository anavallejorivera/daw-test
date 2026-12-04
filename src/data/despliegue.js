// Tests de "Despliegue de aplicaciones web".
// Cada test: { name, questions: [{ q, options: ["A. ..", ...], correct: índice, explanation, image? }] }

export const despliegueExams = {
 "semestral": {
  "name": "Prueba Semestral",
  "questions": [
   {
    "q": "¿Cómo podemos acceder al panel de administración del servidor?",
    "options": [
     "A. Con el comando serverAdmin",
     "B. Accediendo a la URL http://localhost:8080",
     "C. Usando una aplicación cliente especial para el servidor",
     "D. Ninguna de las anteriores."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Accediendo a la URL http://localhost:8080"
   },
   {
    "q": "¿Cómo podemos ver el historial de cambios de un fichero?",
    "options": [
     "A. Opción Show History",
     "B. Opción Show Branch",
     "C. Opción Show File",
     "D. No es posible ver el historial de cambios, solo el último cambio."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Opción Show History"
   },
   {
    "q": "¿Con qué herramienta puedo documentar código en PHP?",
    "options": [
     "A. phpDocumentory.",
     "B. phpDocumentor.",
     "C. phpDocCode.",
     "D. phpDocumentorCode."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. phpDocumentor."
   },
   {
    "q": "¿Cuál de los siguientes no es un cliente de FTP?",
    "options": [
     "A. FileZilla",
     "B. Classic FTP",
     "C. WinRAR",
     "D. GFtp"
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. WinRAR"
   },
   {
    "q": "¿Cuál es el fichero principal de configuración en un servidor Apache?",
    "options": [
     "A. apache2.conf.",
     "B. apache.conf.",
     "C. apache.configuracion.",
     "D. apache.config."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. apache2.conf."
   },
   {
    "q": "¿Cuáles son los tipos de hosts virtuales que se pueden utilizar para atender peticiones de diferentes dominios?",
    "options": [
     "A. Nombre, IP y DNS.",
     "B. Nombre, IP y mixto.",
     "C. Nombre, IP, DNS y mixto.",
     "D. IP y puerto."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Nombre, IP y mixto."
   },
   {
    "q": "¿Cuántos niveles de dominio existen en internet?",
    "options": [
     "A. 3 niveles",
     "B. 1 nivel",
     "C. 0 niveles",
     "D. 7 niveles"
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. 3 niveles"
   },
   {
    "q": "¿En qué fichero de configuración de Apache se localiza la configuración de puertos por los que escucha el servidor?",
    "options": [
     "A. ports.configuracion",
     "B. ports.config",
     "C. ports.conf",
     "D. puertos.conf"
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. ports.conf"
   },
   {
    "q": "¿En qué fichero podemos resolver un nombre de dominio en Linux?",
    "options": [
     "A. /home/red",
     "B. /etc/hosts",
     "C. /dev/hosts",
     "D. /app/red"
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. /etc/hosts"
   },
   {
    "q": "¿Existen plataformas que llevan todo lo necesario para el desarrollo de aplicaciones web?",
    "options": [
     "A. Sí, pero solo para Linux y se denominan WISA",
     "B. Sí, pero solo para Windows y se denominan LAMP",
     "C. Sí, para cualquier sistema operativo y se denominan XAMPP",
     "D. No existen estas plataformas"
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. Sí, para cualquier sistema operativo y se denominan XAMPP"
   },
   {
    "q": "¿Para qué se emplea la herramienta slack?",
    "options": [
     "A. Control de versiones",
     "B. Para colaborar y escribir documentación entre otras cosas.",
     "C. Creación de plantillas.",
     "D. Ninguna de las anteriores."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Para colaborar y escribir documentación entre otras cosas."
   },
   {
    "q": "¿Qué dirección colocarías en un navegador web si quieres comprobar que tu configuración por defecto de Apache funciona de forma correcta?",
    "options": [
     "A. http://127.0.0.1:8080.",
     "B. http://localhost.",
     "C. http://apache.",
     "D. Ninguna opción es correcta."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. http://localhost."
   },
   {
    "q": "¿Qué directiva nos indica la ruta del directorio de configuración del servidor?",
    "options": [
     "A. ServerRoot",
     "B. ServerName",
     "C. ServerAlias",
     "D. Server"
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. ServerRoot"
   },
   {
    "q": "¿Qué dos puertos utiliza el servicio FTP para conexión y datos?",
    "options": [
     "A. El puerto 21 y 20, respectivamente.",
     "B. El puerto 20 y 21, respectivamente.",
     "C. Utiliza el puerto 20 para ambas tareas.",
     "D. Utiliza el puerto 21 para ambas tareas."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. El puerto 21 y 20, respectivamente."
   },
   {
    "q": "¿Qué es un Branch en un control de versiones?",
    "options": [
     "A. Una rama de una copia del proyecto",
     "B. Un proyecto especial",
     "C. Un cambio sobre un proyecto",
     "D. Ninguna de las anteriores."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Una rama de una copia del proyecto"
   },
   {
    "q": "¿Qué formato de intercambio de datos usa LDAP?",
    "options": [
     "A. JSON",
     "B. Texto plano",
     "C. LDAP",
     "D. LDIF"
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. LDIF"
   },
   {
    "q": "¿Qué hace el módulo de PHP en el servidor?",
    "options": [
     "A. Se encarga de almacenar las páginas web",
     "B. Permite la ejecución de código PHP",
     "C. Sirve para implementar el protocolo de seguridad SSL",
     "D. Gestiona la caché interna de los formularios dinámicos"
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Permite la ejecución de código PHP"
   },
   {
    "q": "¿Qué modo o modos de conexión tiene un cliente FTP?",
    "options": [
     "A. Activo",
     "B. Pasivo",
     "C. Activo, pasivo y recursivo",
     "D. Activo y pasivo"
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Activo y pasivo"
   },
   {
    "q": "¿Qué puerto se utiliza para el protocolo HTTP?",
    "options": [
     "A. 80",
     "B. 8080",
     "C. 443",
     "D. 580"
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. 80"
   },
   {
    "q": "¿Qué servidor de FTP podemos usar en Linux?",
    "options": [
     "A. Apache",
     "B. proLDAP",
     "C. proFTPd",
     "D. WinSCP"
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. proFTPd"
   },
   {
    "q": "¿Qué tecnologías o lenguajes se utilizan del lado del servidor?",
    "options": [
     "A. PHP",
     "B. JAVA",
     "C. ASP.NET",
     "D. Todas son correctas"
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Todas son correctas"
   },
   {
    "q": "¿Qué tipo de archivo se utiliza en la transferencia de datos en FTP?",
    "options": [
     "A. Archivos binarios.",
     "B. Archivos de texto.",
     "C. A y B son correctas.",
     "D. Ninguna es correcta."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. A y B son correctas."
   },
   {
    "q": "¿Qué tipos de usuarios existen en un servicio FTP?",
    "options": [
     "A. Anónimos, conocidos y virtuales",
     "B. Anónimos, identificados y virtuales",
     "C. Anónimos, autenticados y virtuales",
     "D. Conocidos, desconocidos y virtuales"
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. Anónimos, autenticados y virtuales"
   },
   {
    "q": "Apache es un servidor:",
    "options": [
     "A. De software libre y uso con licencia.",
     "B. Multiplataforma de pago.",
     "C. Apache no es un servidor, es un cliente.",
     "D. Gratuito, multiplataforma y de software libre."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Gratuito, multiplataforma y de software libre."
   },
   {
    "q": "Doxygen es una herramienta que permite documentar",
    "options": [
     "A. Solo el lenguaje de programación de Java",
     "B. Solo el lenguaje de programación de PHP",
     "C. Solo el lenguaje de programación de C++",
     "D. Una gran variedad de lenguajes de programación."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Una gran variedad de lenguajes de programación."
   },
   {
    "q": "El protocolo SSL...",
    "options": [
     "A. Es metódico, de clave pública y cifrado asimétrico.",
     "B. Es metódico, de clave privada y cifrado asimétrico.",
     "C. Es metódico, de clave pública y cifrado simétrico.",
     "D. Es metódico, de clave privado y cifrado simétrico."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Es metódico, de clave pública y cifrado asimétrico."
   },
   {
    "q": "El servicio de directorios LDAP:",
    "options": [
     "A. Usa TCP/IP y consume pocos recursos",
     "B. Usa TCP/IP y la información se presenta de forma compleja",
     "C. Usa protocolos del modelo OSI y consume pocos recursos",
     "D. Usa protocolos del modelo OSI y la información se presenta de forma compleja"
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Usa TCP/IP y consume pocos recursos"
   },
   {
    "q": "El servidor Tomcat es un contenedor de:",
    "options": [
     "A. Servlets",
     "B. Aplicaciones en php",
     "C. Ficheros",
     "D. Imágenes"
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Servlets"
   },
   {
    "q": "Es un servidor de aplicaciones...",
    "options": [
     "A. LDAP.",
     "B. Apache.",
     "C. Tomcat.",
     "D. HTTP."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. Tomcat."
   },
   {
    "q": "Fichero de configuración de SSL para Tomcat:",
    "options": [
     "A. server.xml.",
     "B. web.xml.",
     "C. ssl.xml.",
     "D. ssl.config."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. server.xml."
   },
   {
    "q": "Fichero de configuración de usuarios en Apache-Tomcat...",
    "options": [
     "A. userstomcat.xml",
     "B. users.xml.",
     "C. users-tomcat.xml.",
     "D. tomcat-users.xml"
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. tomcat-users.xml"
   },
   {
    "q": "Javadoc es una herramienta para:",
    "options": [
     "A. Javadoc no es una herramienta.",
     "B. Describir una la instalación del programa.",
     "C. Describir una conexión a BBDD.",
     "D. Describir una clase, método o API."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Describir una clase, método o API."
   },
   {
    "q": "Los usuarios anónimos son aquellos que:",
    "options": [
     "A. Tienen un nivel de seguridad muy alto",
     "B. Sus permisos están limitados por el sistema",
     "C. Son las cuentas que usan los administradores",
     "D. Están ocultos y no se puede saber si están conectados"
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Sus permisos están limitados por el sistema"
   },
   {
    "q": "Puerto por defecto del protocolo HTTPS...",
    "options": [
     "A. 80",
     "B. 8080",
     "C. 443",
     "D. 344"
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. 443"
   },
   {
    "q": "Un host virtual basado en nombre...",
    "options": [
     "A. Posee varios nombres y varias IPs.",
     "B. Se configura solo acceso por nombre.",
     "C. Solo tiene una IP y un nombre asignado.",
     "D. Solo tiene una IP asignada y varios nombres que acceden a esa IP."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Solo tiene una IP asignada y varios nombres que acceden a esa IP."
   },
   {
    "q": "Un sistema de control de versiones puede presentar una arquitectura:",
    "options": [
     "A. Centralizada, online y distribuida.",
     "B. Online y distribuida.",
     "C. Centralizada y online.",
     "D. Centralizada y distribuida."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Centralizada y distribuida."
   },
   {
    "q": "Una de las funciones principales de las válvulas o valve es:",
    "options": [
     "A. Configurar las sesiones",
     "B. Establecer las redirecciones de una aplicación",
     "C. El control de acceso y su registro",
     "D. Ninguna de las anteriores."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. El control de acceso y su registro"
   },
   {
    "q": "Una de las opciones es incorrecta, ¿Cuál?",
    "options": [
     "A. Consulta recursiva, servidor DNS responde a la petición de cliente",
     "B. Consulta iterativa, servidor DNS responde parcialmente a la petición de cliente",
     "C. Consulta inversa, se usan muy a menudo",
     "D. Existen 3 tipos de consultas: recursivas, iterativas e inversas"
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. Consulta inversa, se usan muy a menudo"
   },
   {
    "q": "Uno de los servidores web más utilizados para Windows y Linux es:",
    "options": [
     "A. Internet Information Server",
     "B. Apache HTTP Server",
     "C. LiteSpeed",
     "D. EasyPHP"
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Apache HTTP Server"
   },
   {
    "q": "Ventajas de un servidor DNS:",
    "options": [
     "A. Eliminación de carga excesiva en la red",
     "B. SEO",
     "C. Seguridad",
     "D. Enrutamiento dinámico"
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Eliminación de carga excesiva en la red"
   }
  ]
 },
 "unidad1": {
  "name": "Unidad 1: Servicios de red implicados en el despliegue",
  "questions": [
   {
    "unverified": true,
   "q": "¿Cuál de las siguientes direcciones IP es correcta?",
    "options": [
     "A. Ninguna es correcta",
     "B. 192 . 250 . 56 . 2",
     "C. 192 . 259 . 56 . 2",
     "D. 192 . 250 . 56 . 2 . 0"
    ],
    "correct": 1,
    "explanation": "Una dirección IPv4 tiene 4 octetos y cada uno va de 0 a 255.\n\nB es correcta: 192.250.56.2 son 4 octetos válidos.\nC es incorrecta: 259 supera el máximo de 255.\nD es incorrecta: tiene 5 octetos."
   },
   {
    "unverified": true,
   "q": "¿Cuál no es una forma de configurar un sistema de directorio LDAP?",
    "options": [
     "A. Centralizado",
     "B. Distribuido",
     "C. Diversificado",
     "D. A y B son correctas"
    ],
    "correct": 2,
    "explanation": "Un directorio LDAP puede configurarse de forma centralizada (un único servidor) o distribuida (varios servidores). \"Diversificado\" no existe como configuración."
   },
   {
    "unverified": true,
   "q": "Características principales de Open LDAP:",
    "options": [
     "A. Código abierto",
     "B. Multiplataforma",
     "C. Uso de caracteres UTF-8",
     "D. Todas las opciones anteriores son correctas."
    ],
    "correct": 3,
    "explanation": "OpenLDAP es de código abierto, multiplataforma y utiliza UTF-8, por lo que todas las opciones son correctas."
   },
   {
    "q": "El servicio de directorios LDAP:",
    "options": [
     "A. Usa TCP/IP y consume pocos recursos",
     "B. Usa TCP/IP y la información se presenta de forma compleja",
     "C. Usa protocolos del modelo OSI y consume pocos recursos",
     "D. Usa protocolos del modelo OSI y la información se presenta de forma compleja"
    ],
    "correct": 0,
    "explanation": "LDAP es una versión ligera de X.500 (DAP, basado en el modelo OSI): funciona sobre TCP/IP, consume pocos recursos y presenta la información de forma sencilla."
   },
   {
    "unverified": true,
   "q": "Existen 2 tipos de zonas de búsqueda en un servicio DNS y son:",
    "options": [
     "A. Directa e inversa",
     "B. Directa y reversible",
     "C. Indirecta e inversa",
     "D. Todas son incorrectas."
    ],
    "correct": 0,
    "explanation": "Las zonas de búsqueda DNS son directa (nombre → IP) e inversa (IP → nombre)."
   },
   {
    "q": "LDAP presenta una estructura...",
    "options": [
     "A. Jerárquica y distribuida",
     "B. Jerárquica y centralizada",
     "C. Solo jerárquica",
     "D. Solo distribuida"
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. LDAP presenta una estructura solo jerárquica (en forma de árbol)."
   },
   {
    "unverified": true,
   "q": "Tipos de servidores DNS:",
    "options": [
     "A. Servidores principales, secundarios y terciarios.",
     "B. Servidores primarios, secundarios y caché.",
     "C. Servidores principales, secundarios y caché.",
     "D. A y C son correctas"
    ],
    "correct": 1,
    "explanation": "Los tipos de servidores DNS son primarios, secundarios y caché."
   },
   {
    "q": "Una de las opciones es incorrecta, ¿Cuál?",
    "options": [
     "A. Consulta recursiva, servidor DNS responde a la petición de cliente",
     "B. Consulta iterativa, servidor DNS responde parcialmente a la petición de cliente",
     "C. Consulta inversa, se usan muy a menudo",
     "D. Existen 3 tipos de consultas: recursivas, iterativas e inversas"
    ],
    "correct": 2,
    "explanation": "Las consultas inversas (IP → nombre) se usan con poca frecuencia, por lo que C es la incorrecta. El resto de afirmaciones son correctas."
   },
   {
    "unverified": true,
   "q": "Una de las siguientes opciones no es una función básica de un directorio LDAP:",
    "options": [
     "A. Almacenamiento de datos completos",
     "B. Gestión de información",
     "C. Control de seguridad",
     "D. Búsqueda de información"
    ],
    "correct": 0,
    "explanation": "Un directorio LDAP está optimizado para consultar y gestionar información con control de seguridad, no para almacenar datos completos como una base de datos."
   },
   {
    "q": "Ventajas de un servidor DNS:",
    "options": [
     "A. Eliminación de carga excesiva en la red.",
     "B. SEO.",
     "C. Seguridad.",
     "D. Enrutamiento dinámico."
    ],
    "correct": 0,
    "explanation": "Un servidor DNS local evita tráfico innecesario en la red al resolver nombres en caché. SEO, seguridad y enrutamiento dinámico no son ventajas propias de DNS."
   }
  ]
 },
 "unidad2": {
  "name": "Unidad 2: Servidores de transferencia de archivos (FTP)",
  "questions": [
   {
    "q": "¿Cuál de los siguientes no es un cliente de FTP?",
    "options": [
     "A. FileZilla",
     "B. Classic FTP",
     "C. WinRAR",
     "D. GFtp"
    ],
    "correct": 2,
    "explanation": "WinRAR es un compresor de archivos. FileZilla, Classic FTP y GFtp son clientes FTP."
   },
   {
    "q": "¿Qué dos puertos utiliza el servicio FTP para conexión y datos?",
    "options": [
     "A. El puerto 21 y 20, respectivamente.",
     "B. El puerto 20 y 21, respectivamente.",
     "C. Utiliza el puerto 20 para ambas tareas.",
     "D. Utiliza el puerto 21 para ambas tareas."
    ],
    "correct": 0,
    "explanation": "FTP usa el puerto 21 para la conexión de control y el 20 para la transferencia de datos."
   },
   {
    "q": "¿Qué modo o modos de conexión tiene un cliente FTP?",
    "options": [
     "A. Activo",
     "B. Pasivo",
     "C. Activo, pasivo y recursivo.",
     "D. Activo y pasivo"
    ],
    "correct": 3,
    "explanation": "Un cliente FTP puede conectarse en modo activo o pasivo."
   },
   {
    "unverified": true,
   "q": "¿Qué tipo de cifrado de seguridad se puede implementar en el servicio FTP?",
    "options": [
     "A. SLA",
     "B. SSL",
     "C. SAA",
     "D. WAP"
    ],
    "correct": 1,
    "explanation": "FTP se puede securizar con SSL/TLS (FTPS)."
   },
   {
    "q": "¿Qué tipos de usuarios existen en un servicio FTP?",
    "options": [
     "A. Anónimos, conocidos y virtuales",
     "B. Anónimos, identificados y virtuales",
     "C. Anónimos, autenticados y virtuales",
     "D. Conocidos, desconocidos y virtuales"
    ],
    "correct": 2,
    "explanation": "Los usuarios de un servicio FTP son anónimos, autenticados y virtuales."
   },
   {
    "unverified": true,
   "q": "Comando que se utiliza para listar información del directorio en el que te encuentras:",
    "options": [
     "A. see",
     "B. list",
     "C. show",
     "D. ls"
    ],
    "correct": 3,
    "explanation": "El comando ls lista el contenido del directorio actual."
   },
   {
    "unverified": true,
   "q": "Los permisos en Linux pueden ser de:",
    "options": [
     "A. Lectura, escritura e instalación",
     "B. Lectura, escritura y sobreescritura",
     "C. Lectura, sobreescritura y ejecución",
     "D. Lectura, escritura y ejecución."
    ],
    "correct": 3,
    "explanation": "Los permisos en Linux son lectura (r), escritura (w) y ejecución (x)."
   },
   {
    "unverified": true,
   "q": "Si hablamos del fichero de configuración de servicio proFTPd, buscaremos el archivo:",
    "options": [
     "A. proftpd.configuracion",
     "B. proftpd.config",
     "C. proftpd.conf",
     "D. No se puede configurar un servicio proFTPd."
    ],
    "correct": 2,
    "explanation": "El fichero de configuración de ProFTPD es proftpd.conf."
   },
   {
    "unverified": true,
   "q": "Tenemos en formato binario 110 como permiso a un fichero en Linux, ¿Cuál sería la correcta?",
    "options": [
     "A. rwx",
     "B. rw-",
     "C. r-x",
     "D. --x"
    ],
    "correct": 1,
    "explanation": "110 en binario: lectura (1), escritura (1) y sin ejecución (0), es decir, rw-."
   },
   {
    "unverified": true,
   "q": "Tenemos que enviar un archivo .pdf por un servicio FTP, ¿Qué modo de transferencia debemos de usar?",
    "options": [
     "A. Binario",
     "B. ASCII",
     "C. Hexadecimal",
     "D. No se pueden enviar archivos pdf a través de servicios FTP"
    ],
    "correct": 0,
    "explanation": "Los archivos que no son texto plano, como un PDF, se transfieren en modo binario."
   }
  ]
 },
 "unidad3": {
  "name": "Unidad 3: Implantación de arquitecturas web",
  "questions": [
   {
    "q": "¿Cuál es el fichero principal de configuración en un servidor Apache?",
    "options": [
     "A. apache2.conf.",
     "B. apache.conf.",
     "C. apache.configuracion.",
     "D. apache.config."
    ],
    "correct": 0,
    "explanation": "El fichero principal de configuración de Apache es apache2.conf."
   },
   {
    "q": "¿En qué fichero de configuración de Apache se localiza la configuración de puertos por los que escucha el servidor?",
    "options": [
     "A. ports.configuracion",
     "B. ports.config",
     "C. ports.conf",
     "D. puertos.conf"
    ],
    "correct": 2,
    "explanation": "Los puertos de escucha se configuran en ports.conf."
   },
   {
    "q": "¿Qué archivo de configuración de Apache almacena los hosts virtuales?",
    "options": [
     "A. sites-enable.",
     "B. sites-avaliable.",
     "C. sites-enabled.",
     "D. No existe tal archivo para tal fin."
    ],
    "correct": 1,
    "explanation": "Los hosts virtuales se almacenan en sites-available (en la pregunta original aparece escrito \"sites-avaliable\"). sites-enabled contiene los que están habilitados."
   },
   {
    "q": "¿Qué componentes forman una aplicación web?",
    "options": [
     "A. Cliente y servidor.",
     "B. Cliente, servidor y protocolo.",
     "C. Cliente y comunicaciones.",
     "D. Cliente, servidor y base de datos."
    ],
    "correct": 3,
    "explanation": "Una aplicación web se compone de cliente, servidor y base de datos."
   },
   {
    "q": "¿Qué dirección colocarías en un navegador web si quieres comprobar que tu configuración por defecto de Apache funciona de forma correcta?",
    "options": [
     "A. http://127.0.0.1:8080.",
     "B. http://localhost.",
     "C. http://apache.",
     "D. Ninguna opción es correcta."
    ],
    "correct": 1,
    "explanation": "Con la configuración por defecto, Apache escucha en el puerto 80, por lo que se comprueba con http://localhost."
   },
   {
    "q": "Apache es un servidor:",
    "options": [
     "A. De software libre y uso con licencia.",
     "B. Multiplataforma de pago.",
     "C. Apache no es un servidor, es un cliente.",
     "D. Gratuito, multiplataforma y de software libre."
    ],
    "correct": 3,
    "explanation": "Apache es un servidor web gratuito, multiplataforma y de software libre."
   },
   {
    "q": "De las siguientes tecnologías, en el cliente web se usa...",
    "options": [
     "A. CGI.",
     "B. Javascript.",
     "C. Perl.",
     "D. Ninguna es correcta."
    ],
    "correct": 1,
    "explanation": "JavaScript se ejecuta en el cliente (navegador). CGI y Perl se ejecutan en el servidor."
   },
   {
    "q": "De las siguientes tecnologías, en el servidor web solo se usa...",
    "options": [
     "A. CSS",
     "B. HTML",
     "C. PHP",
     "D. Ninguna es correcta."
    ],
    "correct": 2,
    "explanation": "PHP se ejecuta únicamente en el servidor. CSS y HTML los interpreta el cliente."
   },
   {
    "q": "De los siguientes servidores web, cuáles son los más usados en el mundo...",
    "options": [
     "A. Apache y LiteSpeed",
     "B. Apache y GWS",
     "C. Apache y Nginx",
     "D. Apache e IIS"
    ],
    "correct": 3,
    "explanation": "Según el material de la asignatura, los más usados son Apache e IIS."
   },
   {
    "q": "Qué comando se utiliza para habilitar un site en Apache:",
    "options": [
     "A. a2ensite",
     "B. a2enconf",
     "C. a2endisite",
     "D. a2dissite"
    ],
    "correct": 0,
    "explanation": "a2ensite habilita un sitio. a2dissite lo deshabilita y a2enconf habilita ficheros de configuración."
   }
  ]
 },
 "unidad4": {
  "name": "Unidad 4: Administración de servidores web",
  "questions": [
   {
    "q": "¿Cómo podríamos definir una directiva en ficheros de Apache?",
    "options": [
     "A. Comando que se ejecuta en el servidor mediante línea de comandos.",
     "B. Puerto de configuración para peticiones web.",
     "C. Palabra reservada que realiza una determinada función en su configuración.",
     "D. Todas son correctas."
    ],
    "correct": 2,
    "explanation": "Una directiva es una palabra reservada que realiza una determinada función en la configuración de Apache."
   },
   {
    "q": "Comando para deshabilitar un site en Apache...",
    "options": [
     "A. a2dissite",
     "B. a2enconf",
     "C. a2endisite",
     "D. a2ensite"
    ],
    "correct": 0,
    "explanation": "a2dissite deshabilita un sitio. a2ensite lo habilita."
   },
   {
    "q": "Comando para habilitar un módulo de Apache...",
    "options": [
     "A. A2enmodule.",
     "B. a2enconf.",
     "C. a2enmod.",
     "D. A2enconfig."
    ],
    "correct": 2,
    "explanation": "a2enmod habilita un módulo de Apache."
   },
   {
    "q": "Comando para visualizar módulos de Apache:",
    "options": [
     "A. apachectl -M.",
     "B. apache -M.",
     "C. apache2 - M.",
     "D. apache -módulos."
    ],
    "correct": 0,
    "explanation": "apachectl -M muestra los módulos cargados."
   },
   {
    "q": "Directiva para autenticación básica...",
    "options": [
     "A. AuthorizationType",
     "B. AuthName",
     "C. AuthType",
     "D. Auth"
    ],
    "correct": 2,
    "explanation": "AuthType Basic indica el tipo de autenticación básica."
   },
   {
    "q": "El protocolo SSL...",
    "options": [
     "A. Es metódico, de clave pública y cifrado asimétrico.",
     "B. Es metódico, de clave privada y cifrado asimétrico.",
     "C. Es metódico, de clave pública y cifrado simétrico.",
     "D. Es metódico, de clave privado y cifrado simétrico."
    ],
    "correct": 0,
    "explanation": "SSL usa clave pública y cifrado asimétrico (según el material de la asignatura)."
   },
   {
    "q": "Métodos de autenticar usuarios de Apache:",
    "options": [
     "A. Basic y digest.",
     "B. Basic y complex.",
     "C. Basic y simplex.",
     "D. Simplex y complex."
    ],
    "correct": 0,
    "explanation": "Apache autentica usuarios con los métodos Basic y Digest."
   },
   {
    "q": "¿Cuáles son los tipos de hosts virtuales que se pueden utilizar para atender peticiones de diferentes dominios?",
    "options": [
     "A. Nombre, IP y DNS",
     "B. Nombre, IP y mixto",
     "C. Nombre, IP, DNS y mixto",
     "D. IP y puerto"
    ],
    "correct": 1,
    "explanation": "Los hosts virtuales pueden ser basados en nombre, basados en IP o mixtos."
   },
   {
    "q": "Puerto por defecto del protocolo HTTPS..",
    "options": [
     "A. 80",
     "B. 8080",
     "C. 443",
     "D. 344"
    ],
    "correct": 2,
    "explanation": "HTTPS usa por defecto el puerto 443 (HTTP usa el 80)."
   },
   {
    "q": "Un host virtual basado en nombre...",
    "options": [
     "A. Posee varios nombres y varias IPs.",
     "B. Se configura solo acceso por nombre.",
     "C. Solo tiene una IP y un nombre asignado.",
     "D. Solo tiene una IP asignada y varios nombres que acceden a esa IP."
    ],
    "correct": 3,
    "explanation": "Un host virtual basado en nombre tiene una única IP y varios nombres que acceden a ella."
   }
  ]
 },
 "unidad5": {
  "name": "Unidad 5: Administración de servidores de aplicaciones",
  "questions": [
   {
    "q": "¿Qué tipo de arquitectura presenta Tomcat?",
    "options": [
     "A. Modelo-Válvula-Conexión.",
     "B. Modelo-Vista-Conexión.",
     "C. Modelo-Válvula-Controlador.",
     "D. Modelo-Vista-Controlador."
    ],
    "correct": 3,
    "explanation": "Tomcat presenta una arquitectura Modelo-Vista-Controlador."
   },
   {
    "q": "Comando para crear fichero .war:",
    "options": [
     "A. war -cvf app.war *",
     "B. jav -cvf app.war *",
     "C. jar -cvf app.war *",
     "D. jas -cvf app.war *"
    ],
    "correct": 2,
    "explanation": "Los ficheros .war se crean con la herramienta jar: jar -cvf app.war *"
   },
   {
    "q": "Conceptos clave que son fundamentales en un sistema de seguridad...",
    "options": [
     "A. Integridad, confidencialidad y autenticación.",
     "B. Integridad, coherencia y autenticación.",
     "C. Integridad, phishing y autenticación.",
     "D. Integridad, modificación y autenticación."
    ],
    "correct": 0,
    "explanation": "Los conceptos clave son integridad, confidencialidad y autenticación."
   },
   {
    "q": "Es un servidor de aplicaciones...",
    "options": [
     "A. LDAP.",
     "B. Apache.",
     "C. Tomcat.",
     "D. HTTP."
    ],
    "correct": 2,
    "explanation": "Tomcat es un servidor de aplicaciones. Apache es un servidor web, LDAP un servicio de directorio y HTTP un protocolo."
   },
   {
    "q": "Fichero de configuración de servlets:",
    "options": [
     "A. web.xml.",
     "B. server.xml.",
     "C. tomcat.xml.",
     "D. context.xml."
    ],
    "correct": 0,
    "explanation": "Los servlets se configuran en web.xml."
   },
   {
    "q": "Fichero de configuración de SSL para Tomcat:",
    "options": [
     "A. server.xml.",
     "B. web.xml.",
     "C. ssl.xml.",
     "D. ssl.config."
    ],
    "correct": 0,
    "explanation": "La configuración de SSL (conector HTTPS) se hace en server.xml."
   },
   {
    "q": "Fichero de configuración de usuarios en Apache-Tomcat...",
    "options": [
     "A. userstomcat.xml",
     "B. users.xml.",
     "C. users-tomcat.xml.",
     "D. tomcat-users.xml"
    ],
    "correct": 3,
    "explanation": "Los usuarios de Tomcat se configuran en tomcat-users.xml."
   },
   {
    "q": "Permite generar un almacén de claves para Tomcat:",
    "options": [
     "A. keytool.",
     "B. toolkey.",
     "C. tomcatkey.",
     "D. keytomcat."
    ],
    "correct": 0,
    "explanation": "keytool es la herramienta de Java para generar almacenes de claves."
   },
   {
    "q": "Puerto por defecto de Tomcat para conexiones SSL...",
    "options": [
     "A. 8334.",
     "B. 8434.",
     "C. 8443.",
     "D. 8343."
    ],
    "correct": 2,
    "explanation": "El puerto por defecto de Tomcat para SSL es el 8443."
   },
   {
    "q": "Qué clase permite implementar Access Log Valve...",
    "options": [
     "A. org.apache.catalina.valves.AccessLogValve.",
     "B. org.apache.valves.AccessLogValve.",
     "C. org.catalina.valves.AccessLogValve.",
     "D. org.apache.catalina.AccessLogValve."
    ],
    "correct": 0,
    "explanation": "La clase es org.apache.catalina.valves.AccessLogValve."
   }
  ]
 },
 "unidad6": {
  "name": "Unidad 6: Documentación y sistemas de control de versiones",
  "questions": [
   {
    "q": "¿Con qué herramienta puedo documentar código en PHP?",
    "options": [
     "A. phpDocumentory.",
     "B. phpDocumentor.",
     "C. phpDocCode.",
     "D. phpDocumentorCode."
    ],
    "correct": 1,
    "explanation": "phpDocumentor es la herramienta para documentar código PHP."
   },
   {
    "q": "¿Qué es importante documentar en un proyecto de aplicación?",
    "options": [
     "A. Interfaz.",
     "B. Toma de decisiones.",
     "C. Implementación.",
     "D. Todas las respuestas son correctas."
    ],
    "correct": 3,
    "explanation": "Conviene documentar la interfaz, la toma de decisiones y la implementación."
   },
   {
    "q": "¿Qué podemos afirmar sobre Git?",
    "options": [
     "A. Es un documentador.",
     "B. Es un sistema de control de versiones.",
     "C. Es un gestor de conexiones.",
     "D. Todas las respuestas son correctas."
    ],
    "correct": 1,
    "explanation": "Git es un sistema de control de versiones."
   },
   {
    "q": "¿Qué podemos afirmar sobre Javadoc?",
    "options": [
     "A. Que es un generador de informes.",
     "B. Que es un generador de documentación.",
     "C. Que es un generador de conexiones.",
     "D. Todas las respuestas son correctas."
    ],
    "correct": 1,
    "explanation": "Javadoc es un generador de documentación a partir de los comentarios del código Java."
   },
   {
    "q": "Comando para confirmar los cambios realizados sobre una determinada rama:",
    "options": [
     "A. Confirm.",
     "B. Save.",
     "C. Commit",
     "D. Keep."
    ],
    "correct": 2,
    "explanation": "git commit confirma los cambios realizados."
   },
   {
    "q": "Javadoc es una herramienta para:",
    "options": [
     "A. Javadoc no es una herramienta.",
     "B. Describir una la instalación del programa.",
     "C. Describir una conexión a BBDD.",
     "D. Describir una clase, método o API."
    ],
    "correct": 3,
    "explanation": "Javadoc sirve para describir clases, métodos o APIs."
   },
   {
    "q": "Microsoft Office 365 es:",
    "options": [
     "A. Gratuito, una herramienta puntera y permite el trabajo simultáneo.",
     "B. De pago, una herramienta puntera y permite el trabajo simultáneo.",
     "C. Gratuito, una herramienta obsoleta y permite el trabajo simultáneo.",
     "D. De pago, una herramienta puntera y no permite el trabajo simultáneo."
    ],
    "correct": 1,
    "explanation": "Microsoft Office 365 es de pago, una herramienta puntera y permite el trabajo simultáneo."
   },
   {
    "q": "Si existe conflicto entre versiones en un determinado fichero, Git colorea el nombre de color:",
    "options": [
     "A. Rojo.",
     "B. Amarillo.",
     "C. Azul.",
     "D. Verde."
    ],
    "correct": 0,
    "explanation": "Git marca en rojo los ficheros con conflicto."
   },
   {
    "q": "Si quiero escribir un comentario en código en Java, usaré...",
    "options": [
     "A. /**.",
     "B. //*.",
     "C. //+.",
     "D. /+."
    ],
    "correct": 0,
    "explanation": "Los comentarios de documentación (Javadoc) en Java empiezan por /**."
   },
   {
    "q": "Un sistema de control de versiones puede presentar una arquitectura:",
    "options": [
     "A. Centralizada, online y distribuida.",
     "B. Online y distribuida.",
     "C. Centralizada y online.",
     "D. Centralizada y distribuida."
    ],
    "correct": 3,
    "explanation": "Un sistema de control de versiones puede ser centralizado o distribuido."
   }
  ]
 },
 "extras": {
  "name": "Extras",
  "questions": [
   {
    "q": "¿Qué es desplegar una aplicación?",
    "options": [
     "A. Escribir el código de la aplicación en local.",
     "B. Mover la aplicación del entorno de desarrollo local a un entorno de producción accesible.",
     "C. Instalar un editor de código.",
     "D. Crear un repositorio."
    ],
    "correct": 1,
    "explanation": "Desplegar (deployment) es mover una aplicación desde el entorno de desarrollo local a un entorno de producción accesible públicamente."
   },
   {
    "q": "La zona de búsqueda inversa de un servidor DNS:",
    "options": [
     "A. Traduce un nombre de dominio a una dirección IP.",
     "B. Almacena solo registros de correo.",
     "C. Traduce una dirección IP a un nombre de dominio.",
     "D. Elimina los nombres duplicados."
    ],
    "correct": 2,
    "explanation": "La zona directa traduce nombre a IP; la inversa traduce IP a nombre de dominio."
   },
   {
    "q": "Un servidor DNS que guarda las respuestas para atender más rápido las peticiones es:",
    "options": [
     "A. Primario.",
     "B. Secundario.",
     "C. Maestro.",
     "D. Local o caché."
    ],
    "correct": 3,
    "explanation": "Los servidores DNS se clasifican en primarios (maestros), secundarios (esclavos) y locales o caché."
   },
   {
    "q": "¿Cuál es un inconveniente del servicio DNS?",
    "options": [
     "A. Duplicidad de nombres.",
     "B. Es fácil de hackear y un fallo de configuración puede causar errores graves.",
     "C. No admite zonas.",
     "D. Carga excesiva en la red."
    ],
    "correct": 1,
    "explanation": "Entre los inconvenientes del DNS están su facilidad de hackeo y que un fallo de configuración puede llegar a colapsar el servicio."
   },
   {
    "q": "La estructura del servicio de directorio LDAP es:",
    "options": [
     "A. Jerárquica y centralizada (árbol DIT).",
     "B. Plana y distribuida.",
     "C. Relacional.",
     "D. Sin estructura definida."
    ],
    "correct": 0,
    "explanation": "LDAP tiene una estructura jerárquica y centralizada en árbol (DIT), basada en el estándar X.500."
   },
   {
    "q": "En FTP, ¿de qué depende que se use el modo de conexión activo o pasivo?",
    "options": [
     "A. Del tamaño del archivo.",
     "B. Del sistema operativo.",
     "C. De la existencia de un cortafuegos en medio de la conexión.",
     "D. Del tipo de usuario."
    ],
    "correct": 2,
    "explanation": "El modo de conexión (activo o pasivo) varía según haya o no un cortafuegos en medio de la conexión."
   },
   {
    "q": "Los tres niveles de acceso a un recurso son:",
    "options": [
     "A. Propietario, grupo y usuarios (los otros).",
     "B. Administrador, grupo e invitado.",
     "C. Lectura, escritura y ejecución.",
     "D. Anónimo, virtual y autenticado."
    ],
    "correct": 0,
    "explanation": "Los niveles de acceso son propietario, grupo y usuarios (el resto, \"los otros\"). Lectura, escritura y ejecución son los permisos."
   },
   {
    "q": "Si el permiso de un fichero en Linux es 101 en binario, ¿cuál es el correcto?",
    "options": [
     "A. r-x",
     "B. rw-",
     "C. -wx",
     "D. rwx"
    ],
    "correct": 0,
    "explanation": "101 equivale a lectura sí (r), escritura no (-), ejecución sí (x): r-x."
   },
   {
    "q": "Las siglas LAMP corresponden a:",
    "options": [
     "A. Linux, Apache, MySQL, Perl.",
     "B. Linux, Apache, MySQL, PHP.",
     "C. Linux, IIS, MySQL, PHP.",
     "D. Windows, Apache, MySQL, PHP."
    ],
    "correct": 1,
    "explanation": "LAMP: Linux (sistema operativo), Apache (servidor web), MySQL (base de datos) y PHP (lenguaje)."
   },
   {
    "q": "¿Qué etapa de la web introdujo la interacción total con el usuario?",
    "options": [
     "A. Web 1.0",
     "B. Web 1.5",
     "C. Web 2.0",
     "D. Web 3.0"
    ],
    "correct": 2,
    "explanation": "La Web 2.0 (web social) cambió el paradigma y logró la interacción total con el usuario."
   },
   {
    "q": "El archivo WAR sirve para:",
    "options": [
     "A. Guardar los registros del servidor.",
     "B. Configurar los puertos.",
     "C. Almacenar usuarios y contraseñas.",
     "D. Encapsular una aplicación web y distribuirla entre servidores."
    ],
    "correct": 3,
    "explanation": "Un archivo WAR permite encapsular una aplicación web y distribuirla por los distintos servidores."
   },
   {
    "q": "En Apache, el directorio conf-enabled contiene:",
    "options": [
     "A. Los hosts virtuales.",
     "B. Enlaces a las configuraciones disponibles que se quieren habilitar.",
     "C. Los módulos instalados.",
     "D. Los registros del servidor."
    ],
    "correct": 1,
    "explanation": "conf-available guarda las configuraciones y conf-enabled contiene los enlaces a las que están habilitadas."
   },
   {
    "q": "¿Qué método de autenticación de Apache necesita SSL porque usuario y contraseña viajan en texto plano?",
    "options": [
     "A. Basic.",
     "B. Digest.",
     "C. LDAP.",
     "D. Ninguno."
    ],
    "correct": 0,
    "explanation": "En el método Basic las credenciales viajan sin cifrar por la red, por lo que conviene usar SSL/HTTPS. En Digest viajan cifradas mediante una función hash."
   },
   {
    "q": "Un módulo compartido (shared) de Apache se diferencia de uno estático en que:",
    "options": [
     "A. Es de pago.",
     "B. Va incluido en el binario del servidor.",
     "C. Se carga en tiempo de ejecución con la directiva LoadModule.",
     "D. No se puede desactivar."
    ],
    "correct": 2,
    "explanation": "Los módulos estáticos están dentro del binario de Apache; los compartidos se cargan en tiempo de ejecución con LoadModule."
   },
   {
    "q": "Los dos registros (logs) principales de Apache son:",
    "options": [
     "A. Sesiones y accesos.",
     "B. Accesos y errores.",
     "C. Errores y usuarios.",
     "D. Módulos y directivas."
    ],
    "correct": 1,
    "explanation": "Los dos registros principales son el registro de accesos y el registro de errores."
   },
   {
    "q": "¿Qué herramienta permite medir el rendimiento de Apache lanzando peticiones concurrentes?",
    "options": [
     "A. ApacheBench (ab).",
     "B. htpasswd.",
     "C. a2ensite.",
     "D. keytool."
    ],
    "correct": 0,
    "explanation": "ApacheBench genera carga controlada y mide tiempos de respuesta y peticiones por segundo, p. ej. ab -n 100 -c 5."
   },
   {
    "q": "El comando htpasswd se usa para:",
    "options": [
     "A. Habilitar sitios.",
     "B. Generar certificados.",
     "C. Listar módulos.",
     "D. Crear el fichero de cuentas para la autenticación Basic."
    ],
    "correct": 3,
    "explanation": "htpasswd crea el fichero de usuarios y contraseñas que Apache usa en la autenticación Basic."
   },
   {
    "q": "En Tomcat, el componente que representa una aplicación web es:",
    "options": [
     "A. Engine.",
     "B. Host.",
     "C. Context.",
     "D. Connector."
    ],
    "correct": 2,
    "explanation": "Context representa una aplicación web. Connector controla la comunicación con el cliente, Engine procesa las peticiones y Host es el nombre de red."
   },
   {
    "q": "¿Qué variable de entorno indica el directorio raíz de instalación de Tomcat?",
    "options": [
     "A. CATALINA_BASE.",
     "B. CATALINA_HOME.",
     "C. JRE_HOME.",
     "D. CLASSPATH."
    ],
    "correct": 1,
    "explanation": "CATALINA_HOME es el directorio raíz de instalación; CATALINA_BASE es el de configuración de la instancia."
   },
   {
    "q": "¿Qué script arranca el servidor Tomcat?",
    "options": [
     "A. startup.sh",
     "B. shutdown.sh",
     "C. catalina.policy",
     "D. server.xml"
    ],
    "correct": 0,
    "explanation": "Los scripts más importantes del directorio bin son startup.sh (arranca) y shutdown.sh (para)."
   },
   {
    "q": "¿Qué rol hace falta para acceder a /manager/html en Tomcat?",
    "options": [
     "A. admin.",
     "B. root.",
     "C. tomcat.",
     "D. manager-gui."
    ],
    "correct": 3,
    "explanation": "Para entrar en el Manager App hay que añadir en tomcat-users.xml un usuario con el rol manager-gui."
   },
   {
    "q": "En Tomcat, un Realm es:",
    "options": [
     "A. Un tipo de válvula.",
     "B. La configuración que indica dónde comprobar usuarios, contraseñas y roles.",
     "C. Un fichero de registros.",
     "D. Un conector."
    ],
    "correct": 1,
    "explanation": "Un Realm indica a Tomcat dónde comprobar usuarios, contraseñas y roles, por ejemplo tomcat-users.xml con UserDatabaseRealm."
   },
   {
    "q": "En un sistema de control de versiones, un conflicto aparece cuando:",
    "options": [
     "A. Los cambios locales difieren de los que otros han subido a la misma rama.",
     "B. Se crea una rama nueva.",
     "C. Se hace un commit.",
     "D. Se borra el repositorio."
    ],
    "correct": 0,
    "explanation": "Hay conflicto cuando el código local difiere del existente en la rama del servidor por cambios de otros programadores; hay que decidir qué cambios se quedan."
   },
   {
    "q": "¿Qué diferencia hay entre commit y push?",
    "options": [
     "A. Ninguna.",
     "B. Commit envía a GitHub y push guarda en local.",
     "C. Commit registra el cambio en local y push lo envía al repositorio remoto (GitHub).",
     "D. Push crea ramas."
    ],
    "correct": 2,
    "explanation": "Commit registra el cambio en el repositorio local; push envía la rama al remoto (GitHub)."
   },
   {
    "q": "¿Qué etiqueta de Javadoc documenta un parámetro de un método?",
    "options": [
     "A. @return",
     "B. @param",
     "C. @author",
     "D. @since"
    ],
    "correct": 1,
    "explanation": "@param documenta cada parámetro; @return el valor devuelto; @author y @since se usan a nivel de clase."
   }
  ]
 },
 "extras2": {
  "name": "Extras 2",
  "questions": [
   {
    "q": "¿Qué registro DNS es obligatorio e indica qué servidor es el propietario de la zona?",
    "options": [
     "A. NS.",
     "B. PTR.",
     "C. SOA.",
     "D. MX."
    ],
    "correct": 2,
    "explanation": "SOA (Start of Authority) es un registro obligatorio que indica qué servidor es propietario de la zona."
   },
   {
    "q": "En una zona de búsqueda inversa, ¿qué registro hace corresponder un nombre con una IP?",
    "options": [
     "A. A.",
     "B. PTR.",
     "C. CNAME.",
     "D. SOA."
    ],
    "correct": 1,
    "explanation": "El registro PTR establece la correspondencia de un nombre con una IP en las zonas inversas."
   },
   {
    "q": "Además de PTR, ¿qué registros se declaran en las zonas de búsqueda inversa?",
    "options": [
     "A. A y MX.",
     "B. CNAME y A.",
     "C. SOA y NS.",
     "D. MX y NS."
    ],
    "correct": 2,
    "explanation": "En las zonas inversas los únicos registros, además de PTR, son SOA y NS."
   },
   {
    "q": "En un fichero de zona DNS, $TTL indica:",
    "options": [
     "A. El número de serie del fichero.",
     "B. El tiempo de conservación de los datos en caché, en segundos.",
     "C. El servidor de nombres de la zona.",
     "D. El tiempo de espera de un servidor esclavo."
    ],
    "correct": 1,
    "explanation": "$TTL (Time to Live) es el tiempo, en segundos, que se conservan los datos en caché."
   },
   {
    "q": "En el registro SOA, el campo Refresh se refiere a:",
    "options": [
     "A. El tiempo que se guarda una respuesta negativa.",
     "B. El tiempo máximo que se guardan los registros antes de borrarlos.",
     "C. El intervalo de comprobación de validez cuando una zona replica a un servidor esclavo.",
     "D. El número de serie del archivo."
    ],
    "correct": 2,
    "explanation": "Refresh es el intervalo de comprobación de validez cuando una zona replica a un servidor esclavo. Expire es el máximo antes de borrar registros y Negative el tiempo de caché de una respuesta negativa."
   },
   {
    "q": "¿Qué fichero indica a un servidor Linux quiénes son los servidores DNS, su dominio y dónde realizar la búsqueda?",
    "options": [
     "A. /etc/hosts.",
     "B. resolv.conf.",
     "C. named.conf.",
     "D. ports.conf."
    ],
    "correct": 1,
    "explanation": "resolv.conf indica los servidores DNS, el dominio del servidor y dónde se realizará la búsqueda."
   },
   {
    "q": "¿Qué comando de cliente LDAP busca todos los objetos dentro de un dominio?",
    "options": [
     "A. ldapadd.",
     "B. ldapmodify.",
     "C. ldapdelete.",
     "D. ldapsearch."
    ],
    "correct": 3,
    "explanation": "ldapsearch busca objetos en el directorio, por ejemplo: ldapsearch -b \"dc=universae,dc=com\" \"objectclass=*\"."
   },
   {
    "q": "¿Qué comando LDAP añade objetos al directorio a partir de un fichero LDIF?",
    "options": [
     "A. ldapadd.",
     "B. ldapsearch.",
     "C. ldapdelete.",
     "D. ldapmodify."
    ],
    "correct": 0,
    "explanation": "ldapadd añade objetos al directorio (ldapadd ... -f Add.ldif). ldapmodify los modifica y ldapdelete los borra."
   },
   {
    "q": "¿Qué paquete instala el servidor OpenLDAP en Linux?",
    "options": [
     "A. ldap-utils.",
     "B. slapd.",
     "C. named.",
     "D. proftpd."
    ],
    "correct": 1,
    "explanation": "El servidor OpenLDAP es slapd. El paquete ldap-utils aporta las herramientas de cliente."
   },
   {
    "q": "¿Cuál es el puerto de LDAP en el ejemplo del temario?",
    "options": [
     "A. 21.",
     "B. 80.",
     "C. 389.",
     "D. 443."
    ],
    "correct": 2,
    "explanation": "El ejemplo usa la dirección ldap://127.0.0.1:389."
   },
   {
    "q": "¿Qué comando de Linux modifica los permisos de un fichero?",
    "options": [
     "A. chown.",
     "B. chmod.",
     "C. chgrp.",
     "D. ls."
    ],
    "correct": 1,
    "explanation": "chmod modifica los permisos de propietario (u), grupo (g) y otros (o). chown cambia el propietario."
   },
   {
    "q": "¿Qué hace el comando chmod 700 universae.txt?",
    "options": [
     "A. Da todos los permisos a todos los usuarios.",
     "B. Da lectura, escritura y ejecución solo al propietario.",
     "C. Quita todos los permisos.",
     "D. Cambia el propietario del fichero."
    ],
    "correct": 1,
    "explanation": "El 7 equivale a rwx para el propietario; los dos 0 quitan los permisos al grupo y a los demás."
   },
   {
    "q": "En una línea de ls -l, si el primer carácter es una d, el recurso es:",
    "options": [
     "A. Un fichero.",
     "B. Un enlace.",
     "C. Un directorio.",
     "D. Un archivo binario."
    ],
    "correct": 2,
    "explanation": "d indica directorio, - fichero, l enlace y b archivo binario."
   },
   {
    "q": "En los permisos rwxr-xr--, ¿qué permisos tiene el grupo?",
    "options": [
     "A. rwx.",
     "B. r-x.",
     "C. r--.",
     "D. Ninguno."
    ],
    "correct": 1,
    "explanation": "Los 9 caracteres se leen en bloques de tres: propietario (rwx), grupo (r-x) y resto de usuarios (r--)."
   },
   {
    "q": "¿Qué comando cambia el propietario de un fichero o directorio?",
    "options": [
     "A. chmod.",
     "B. chown.",
     "C. chroot.",
     "D. useradd."
    ],
    "correct": 1,
    "explanation": "chown modifica el propietario del archivo o directorio, por ejemplo: chown universae documentos.txt."
   },
   {
    "q": "En ProFTPD, ¿qué línea se descomenta para activar la seguridad TLS?",
    "options": [
     "A. #include /etc/proftpd/tls.conf",
     "B. #include /etc/ssl/ssl.conf",
     "C. #include /etc/ftp/secure.conf",
     "D. #include /etc/proftpd/users.conf"
    ],
    "correct": 0,
    "explanation": "Se descomenta la línea #include /etc/proftpd/tls.conf y se revisa ese fichero para comprobar la seguridad."
   },
   {
    "q": "Según el temario, ¿qué permisos se asignan a la clave privada del servidor FTP?",
    "options": [
     "A. 777.",
     "B. 644.",
     "C. 600.",
     "D. 000."
    ],
    "correct": 2,
    "explanation": "La clave privada se protege con chmod 600; el certificado público lleva chmod 644."
   },
   {
    "q": "¿Qué dos protocolos seguros de transferencia de ficheros soportan servidores FTP como los vistos en la U2?",
    "options": [
     "A. SFTP y FTPS.",
     "B. HTTP y HTTPS.",
     "C. LDAP y SSH.",
     "D. DNS y DHCP."
    ],
    "correct": 0,
    "explanation": "La U2 menciona servidores que soportan SFTP y FTPS, versiones seguras de la transferencia de ficheros."
   },
   {
    "q": "En la infografía de servidores web, ¿cuál es un servidor core solo para Windows?",
    "options": [
     "A. Nginx.",
     "B. LiteSpeed.",
     "C. Internet Information Server (IIS).",
     "D. OpenResty."
    ],
    "correct": 2,
    "explanation": "IIS (Internet Information Server) es el servidor web core propio de Windows."
   },
   {
    "q": "¿Cuál de estos es un pack WAMP/LAMP, es decir, incluye servidor web, base de datos y otros módulos?",
    "options": [
     "A. XAMPP.",
     "B. Tomcat.",
     "C. ProFTPD.",
     "D. OpenLDAP."
    ],
    "correct": 0,
    "explanation": "XAMPP, WampServer, EasyPHP, AMPPS y Devilbox son packs que incluyen Apache, MySQL y PHP."
   },
   {
    "q": "¿Qué comando comprueba la sintaxis de la configuración de Apache antes de recargar el servicio?",
    "options": [
     "A. apache2ctl configtest.",
     "B. apache2 -x.",
     "C. a2ensite.",
     "D. ab -n 100."
    ],
    "correct": 0,
    "explanation": "En el caso EmpresaWeb se usa sudo apache2ctl configtest && sudo systemctl reload apache2."
   },
   {
    "q": "¿Qué directiva de Apache indica la carpeta desde la que se publica el contenido de un sitio?",
    "options": [
     "A. DirectoryIndex.",
     "B. ServerName.",
     "C. ServerAlias.",
     "D. DocumentRoot."
    ],
    "correct": 3,
    "explanation": "DocumentRoot es la carpeta desde la que se publica el contenido; DirectoryIndex es el archivo que se busca al abrir una carpeta."
   },
   {
    "q": "En las sesiones persistentes de Tomcat, ¿qué parámetro salva las sesiones si el servidor se reinicia?",
    "options": [
     "A. maxIdleSwap.",
     "B. saveOnRestart.",
     "C. checkInterval.",
     "D. minIdleSwap."
    ],
    "correct": 1,
    "explanation": "saveOnRestart salva las sesiones en caso de reinicio del servidor."
   },
   {
    "q": "En la configuración de sesiones de Tomcat, maxIdleSwap indica:",
    "options": [
     "A. El número máximo de sesiones activas.",
     "B. El límite máximo, en segundos, antes de guardar una sesión en disco.",
     "C. El directorio donde se guardan las sesiones.",
     "D. Si se salvan las sesiones al reiniciar."
    ],
    "correct": 1,
    "explanation": "maxIdleSwap es el límite máximo en segundos antes de guardar una sesión en disco. El número de sesiones lo limita maxActiveSession."
   },
   {
    "q": "La válvula RemoteAddrValve de Tomcat sirve para:",
    "options": [
     "A. Cifrar la conexión.",
     "B. Permitir o denegar el acceso según la IP del cliente, usando expresiones regulares.",
     "C. Guardar las sesiones.",
     "D. Compilar los servlets."
    ],
    "correct": 1,
    "explanation": "RemoteAddrValve valida la IP del cliente con expresiones regulares para permitir o denegar el acceso, por ejemplo deny=\"10.*\"."
   }
  ]
 }
};
