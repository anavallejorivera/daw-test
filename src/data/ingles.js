// Tests de "Inglés".
// Cada test: { name, questions: [{ q, options: ["A. ..", ...], correct: índice, explanation, image? }] }

export const inglesExams = {
 "semestral": {
  "name": "Prueba Semestral",
  "questions": [
   {
    "q": "Choose the correct answer:",
    "options": [
     "I think it going to be sunny tomorrow.",
     "She is going to visit her cousins next weekend.",
     "Look at those clouds! It goes to rain this afternoon.",
     "We are going to watch a movie last night."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. She is going to visit her cousins next weekend.\n\nLa opción B es correcta porque sigue perfectamente la regla gramatical para hablar de planes personales o intenciones en el futuro con la estructura to be going to. Su estructura correcta es: sujeto + verbo to be + going to + forma base del verbo. En esta oración se cumple a la perfección: She + is + going to + visit.\n\nLa opción A es incorrecta porque le falta el verbo to be conjugado, es decir, is, antes de going to. La forma correcta sería: I think it is going to be sunny tomorrow.\n\nLa opción C es incorrecta porque la estructura goes to no es válida para formar este tiempo verbal. Lo correcto es utilizar el verbo to be más going to, por lo que debería ser: It is going to rain.\n\nLa opción D es incorrecta porque presenta una contradicción temporal, ya que utiliza una estructura de futuro junto con una expresión de tiempo que indica pasado, last night."
   },
   {
    "q": "Choose the correct passive form of the sentence: \"They will publish the results next week\".",
    "options": [
     "The results are published next week.",
     "The results were published next week.",
     "The results are being published next week.",
     "The results will be published next week."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. The results will be published next week.\n\nPara transformar una oración de voz activa a voz pasiva, la regla gramatical establece que se debe utilizar el verbo to be conjugado en el mismo tiempo verbal que el verbo de la oración activa, seguido del participio pasado del verbo principal.\n\nLa opción D es correcta porque la oración original está en futuro simple. Por lo tanto, en la voz pasiva el verbo to be debe ir en futuro, will be, acompañado del participio pasado del verbo publish, que es published.\n\nLa opción A es incorrecta porque conjuga el verbo to be en presente simple.\n\nLa opción B es incorrecta porque utiliza el pasado simple, lo cual no tiene sentido con la expresión de tiempo futuro next week.\n\nLa opción C es incorrecta porque utiliza la estructura del presente continuo en voz pasiva."
   },
   {
    "q": "Choose the correct prepositions of place for this sentence: \"The children are playing ________ the garden ________ the big tree.\"",
    "options": [
     "in / under",
     "on / next to",
     "at / near to",
     "on / between"
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. in / under.\n\nLa opción A es correcta porque la preposición in se utiliza para hablar de un lugar que está dentro de un espacio más grande o delimitado, como in the garden. Por su parte, under significa debajo de algo, lo cual encaja perfectamente con la idea de jugar debajo del gran árbol.\n\nLas opciones B y D son incorrectas en su primera parte, ya que on indica una ubicación sobre una superficie. Decir on the garden es incorrecto.\n\nLa opción C es incorrecta porque at se emplea para lugares donde se realiza una actividad específica o para puntos concretos, no para un espacio acotado como un jardín.\n\nLa opción D también es incorrecta en su segunda parte porque between se usa para algo que está en medio de dos elementos, y aquí solo se menciona un objeto, the big tree."
   },
   {
    "q": "Choose the correct reported version of the following command: \"Close the door\", she said to me.",
    "options": [
     "She said to close the door.",
     "She told me to close the door.",
     "She told me to closing the door.",
     "She said to closed the door."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. She told me to close the door.\n\nPara transformar una orden o mandato de estilo directo a estilo indirecto, se debe utilizar la estructura told + objeto + to + verbo en infinitivo.\n\nLa opción B es correcta porque sigue exactamente esta estructura: She + told + me + to close.\n\nLas opciones A y D son incorrectas porque utilizan said en lugar de told. Para reportar órdenes directas, el verbo introductorio correcto es told.\n\nLa opción D también es incorrecta porque pone el verbo en pasado, closed, después de to.\n\nLa opción C es incorrecta porque después de la partícula to el verbo debe ir en infinitivo, close, y no en gerundio, closing."
   },
   {
    "q": "Choose the correct Second Conditional sentence.",
    "options": [
     "If I have a million dollars, I buy a big house.",
     "If I had a million dollars, I would buy a big house.",
     "If I has a million dollars, I bought a big house.",
     "If I had a million dollars, I buy a big house."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. If I had a million dollars, I would buy a big house.\n\nLa opción B es correcta porque sigue exactamente la regla gramatical del segundo condicional, que se utiliza para hablar de situaciones imaginarias, irreales o improbables en el presente o futuro. La estructura obligatoria es: If + pasado simple, would + verbo en infinitivo.\n\nLa opción A es incorrecta porque utiliza presente simple en ambas partes, estructura que no corresponde al segundo condicional.\n\nLa opción C es incorrecta porque contiene un error de conjugación, I has, y además utiliza bought en lugar de would buy.\n\nLa opción D es incorrecta porque la segunda parte no utiliza el auxiliar would."
   },
   {
    "q": "Choose the correct sentence in the Past Simple tense.",
    "options": [
     "We watch a great movie yesterday.",
     "She study for the exam last night.",
     "They played football in the park last week.",
     "He stops at the supermarket on his way home."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. They played football in the park last week.\n\nLa opción C es correcta porque sigue la regla del Past Simple para verbos regulares, añadiendo la terminación -ed al verbo play, y además incluye la expresión temporal last week, que sitúa la acción en el pasado.\n\nLa opción A es incorrecta porque mantiene el verbo watch en presente a pesar de usar yesterday.\n\nLa opción B es incorrecta porque study debería transformarse en studied, cambiando la y por i y añadiendo -ed.\n\nLa opción D es incorrecta porque stops está en presente simple, no en pasado."
   },
   {
    "q": "Choose the correct sentence in the Present Simple:",
    "options": [
     "She go always to the gym.",
     "She goes always to the gym.",
     "She always goes to the gym.",
     "She always go to the gym."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. She always goes to the gym.\n\nLa opción C es correcta porque cumple dos reglas fundamentales del Present Simple. En primer lugar, la tercera persona del singular requiere que el verbo go se conjugue como goes. En segundo lugar, el adverbio de frecuencia always debe colocarse delante del verbo principal.\n\nLa opción A es incorrecta porque no conjuga correctamente el verbo y además coloca mal el adverbio.\n\nLa opción B es incorrecta porque, aunque conjuga bien el verbo, sitúa always después del verbo principal.\n\nLa opción D es incorrecta porque no aplica la regla de la tercera persona del singular."
   },
   {
    "q": "Choose the correct sentence using the verb To Be in the past tense.",
    "options": [
     "They wasn't at home last night.",
     "We was at the cinema.",
     "I was late for the meeting.",
     "She were very tired after work."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. I was late for the meeting.\n\nEl verbo to be en pasado tiene dos formas principales: was y were. Según las reglas gramaticales, was se utiliza con I, he, she e it, mientras que were se emplea con you, we y they.\n\nLa opción C es correcta porque empareja adecuadamente el pronombre I con la forma was.\n\nLa opción A es incorrecta porque con they debe usarse were o weren't, no was.\n\nLa opción B es incorrecta porque con we debe utilizarse were.\n\nLa opción D es incorrecta porque con she la forma correcta es was."
   },
   {
    "q": "Choose the correct superlative adjective to complete the sentence: \"That was ___________ movie I have ever seen!\"",
    "options": [
     "Funnier",
     "the most funny",
     "the funniest",
     "funnier than"
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. the funniest.\n\nLa opción C es correcta porque sigue la regla para formar el superlativo de un adjetivo terminado en consonante más y, como funny. En este caso, la y cambia por i y se añade -est, precedido por the, formando the funniest.\n\nLa opción B es incorrecta porque the most se utiliza normalmente con adjetivos largos, no con funny.\n\nLas opciones A y D son incorrectas porque funnier es un comparativo, no un superlativo, y se usa para comparar dos elementos, no para expresar el grado máximo."
   },
   {
    "q": "Choose the right answer:",
    "options": [
     "She be a doctor.",
     "She is a doctor.",
     "She are a doctor.",
     "She am a doctor."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. She is a doctor.\n\nEl verbo to be en presente tiene tres formas: am, is y are. Para la tercera persona del singular, es decir, he, she e it, la forma correcta es is.\n\nLa opción B es correcta porque conjuga adecuadamente el verbo con el sujeto she.\n\nLa opción A es incorrecta porque utiliza el verbo en forma base, be, sin conjugar.\n\nLa opción C es incorrecta porque are se utiliza con you, we y they.\n\nLa opción D es incorrecta porque am se utiliza únicamente con I."
   },
   {
    "q": "Choose the right relative pronoun below:",
    "options": [
     "That was the year when I started learning English.",
     "That year was the day which I started learning English.",
     "That year was the day who I started learning English.",
     "That year was the day where I started learning English."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. That was the year when I started learning English.\n\nLa opción A es correcta porque, según las reglas de las oraciones de relativo, when se utiliza específicamente para referirse a un tiempo o momento definido, como the year.\n\nLa opción B es incorrecta porque which se emplea para cosas y animales, no para periodos de tiempo. Además, year y day no encajan semánticamente en esa estructura.\n\nLa opción C es incorrecta porque who se utiliza únicamente para personas.\n\nLa opción D es incorrecta porque where se usa para lugares físicos, no para expresiones temporales."
   },
   {
    "q": "Choose the WRONG sentence.",
    "options": [
     "He hasn't got a pet snake.",
     "We don't have a house at the beach.",
     "Does she have a brother?",
     "I don't have got a motorbike."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. I don't have got a motorbike.\n\nLa opción D es la oración incorrecta porque mezcla dos estructuras distintas para expresar posesión. Se puede usar have got, cuya forma negativa es haven't got, o el verbo have con auxiliar, cuya forma negativa es don't have. Mezclar don't con got es un error.\n\nLa opción A utiliza correctamente la negación de have got.\n\nLa opción B emplea correctamente la forma negativa del verbo have con el auxiliar don't.\n\nLa opción C forma la pregunta correctamente con el auxiliar does y el verbo base have."
   },
   {
    "q": "Choose the WRONG sentence.",
    "options": [
     "I go to the cinema usually.",
     "Sometimes, she watches anime.",
     "He plays tennis very often.",
     "They rarely listen to rock music."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. I go to the cinema usually.\n\nLa opción A es la oración incorrecta porque no sigue la posición general de los adverbios de frecuencia. Normalmente, estos deben colocarse delante del verbo principal. La forma correcta sería: I usually go to the cinema.\n\nLa opción B es correcta porque sometimes puede colocarse al principio de la oración.\n\nLa opción C es correcta porque very often puede aparecer al final.\n\nLa opción D es correcta porque sitúa rarely delante del verbo principal."
   },
   {
    "q": "Complete the sentence using the Past Simple and the Past Continuous: \"While my brother __________ TV, the phone __________.\"",
    "options": [
     "watched / rang",
     "was watching / rang",
     "watching / ring",
     "was watched / was ringing"
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. was watching / rang.\n\nLa opción B es correcta porque combina adecuadamente el Past Continuous para la acción en progreso y el Past Simple para la acción corta que la interrumpe. Después de while, la acción en desarrollo debe ir en pasado continuo: was watching. La acción breve que interrumpe va en pasado simple: rang.\n\nLa opción A es incorrecta porque utiliza pasado simple en ambas acciones.\n\nLa opción C es incorrecta porque carece del auxiliar necesario y además deja el segundo verbo en presente.\n\nLa opción D es incorrecta porque was watched es una estructura pasiva que no tiene sentido aquí y además no expresa adecuadamente la acción interruptora."
   },
   {
    "q": "Complete the sentence using the Present Simple to talk about a future event: \"The plane ________ at 10:00 a.m. tomorrow.\"",
    "options": [
     "arrive",
     "arrives",
     "arriving",
     "will arrive"
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. arrives.\n\nLa opción B es correcta porque el Present Simple se utiliza para hablar de horarios fijos, programas oficiales o medios de transporte en el futuro. Además, el sujeto the plane equivale a la tercera persona del singular, por lo que el verbo debe llevar -s.\n\nLa opción A es incorrecta porque omite la -s obligatoria de la tercera persona.\n\nLa opción C es incorrecta porque emplea un gerundio, no una forma de presente simple.\n\nLa opción D es incorrecta porque, aunque expresa futuro, utiliza Future Simple y el enunciado pide Present Simple."
   },
   {
    "q": "Complete the sentence with a suitable indefinite pronoun: \"_____________ is knocking at the door\".",
    "options": [
     "Anywhere",
     "Somewhere",
     "Someone",
     "Anything"
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. Someone.\n\nLa opción C es correcta porque someone es un pronombre indefinido que se refiere a una persona y significa alguien. En este contexto, tiene sentido decir que alguien está llamando a la puerta.\n\nLa opción A es incorrecta porque anywhere se refiere a lugares.\n\nLa opción B es incorrecta porque somewhere también se refiere a lugares y no puede ser el sujeto que llama a la puerta.\n\nLa opción D es incorrecta porque anything se refiere a cosas y además suele usarse en negativas e interrogativas."
   },
   {
    "q": "Complete the sentence: \"She _________ you as soon as she arrives.\"",
    "options": [
     "will called",
     "are calling",
     "called",
     "will call"
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. will call.\n\nLa opción D es correcta porque la oración expresa una acción futura. Para formar el Future Simple en afirmativa, se utiliza will seguido de la forma base del verbo. Por eso, la estructura correcta es She will call.\n\nLa opción A es incorrecta porque después de will el verbo no puede ir en pasado.\n\nLa opción B es incorrecta porque utiliza are, que no corresponde con she, y además no encaja con la estructura requerida.\n\nLa opción C es incorrecta porque emplea pasado simple, creando una contradicción temporal."
   },
   {
    "q": "Complete the sentence: \"She ___________ sushi in her life\"",
    "options": [
     "has never eaten",
     "have never eaten",
     "has ever eat",
     "have never ate"
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. has never eaten.\n\nLa opción A es correcta porque la oración se refiere a una experiencia de vida hasta el momento presente, lo que exige Present Perfect Simple. Con la tercera persona del singular, she, se utiliza has, seguido de never y del participio pasado del verbo eat, que es eaten.\n\nLas opciones B y D son incorrectas porque utilizan have en lugar de has con she. Además, la opción D usa ate, que es pasado simple y no participio.\n\nLa opción C es incorrecta porque utiliza ever en lugar de never y deja el verbo en forma base, eat, en lugar del participio eaten."
   },
   {
    "q": "Complete the sentence: \"When we were kids, we _________ cartoons every morning\"",
    "options": [
     "used to watch",
     "use to watched",
     "was used to watch",
     "using to watch"
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. used to watch.\n\nLa opción A es correcta porque la estructura used to + verbo en infinitivo se emplea para hablar de hábitos repetidos en el pasado que ya no ocurren en el presente. Aquí describe correctamente el hábito de ver dibujos animados cada mañana cuando eran niños.\n\nLa opción B es incorrecta porque combina use to con watched, cuando el verbo principal debe ir en infinitivo.\n\nLa opción C es incorrecta porque añade el verbo to be, lo cual rompe la estructura correcta, y además usa was con we.\n\nLa opción D es incorrecta porque utiliza using, una forma en gerundio incompatible con esta estructura."
   },
   {
    "q": "Complete this sentence with a question tag: \"You've been to Japan, ________?\"",
    "options": [
     "don't you",
     "didn't you",
     "haven't you",
     "will you"
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. haven't you.\n\nLa opción C es correcta porque las question tags se forman con el mismo auxiliar de la oración principal y con polaridad opuesta. En la frase You've been to Japan, el auxiliar es have y la oración es afirmativa, por lo que la coletilla debe ser negativa: haven't you.\n\nLa opción A es incorrecta porque don't corresponde al Present Simple, no al Present Perfect.\n\nLa opción B es incorrecta porque didn't se usa con el Past Simple.\n\nLa opción D es incorrecta porque will no corresponde al tiempo verbal de la oración principal."
   },
   {
    "q": "Fill in the gap with an appropriate connector: \"I wanted to go to the party. __________, I had to finish my homework first\".",
    "options": [
     "For instance",
     "Because",
     "However",
     "Moreover"
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. However.\n\nLa opción C es correcta porque however es un conector de contraste que se utiliza para unir dos ideas opuestas o contradictorias. En este caso, contrasta el deseo de ir a la fiesta con el obstáculo de tener que terminar la tarea primero. Además, however encaja perfectamente con la puntuación de la oración, ya que conecta dos oraciones independientes.\n\nLa opción A es incorrecta porque for instance se utiliza para dar ejemplos, no para contrastar ideas.\n\nLa opción B es incorrecta porque because expresa causa, y aquí no se está indicando la razón del deseo de ir a la fiesta.\n\nLa opción D es incorrecta porque moreover es un conector de adición, usado para añadir información complementaria, no para introducir una oposición."
   },
   {
    "q": "Fill in the gap with the correct comparative form of the adjective \"bad\": \"The weather today is _________ than it was yesterday\".",
    "options": [
     "badder",
     "worse",
     "more bad",
     "baddest"
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. worse.\n\nLa opción B es correcta porque bad es un adjetivo irregular. Según las reglas gramaticales, su forma comparativa es worse y su forma superlativa es worst. Además, la presencia de than indica claramente que necesitamos un comparativo.\n\nLa opción A es incorrecta porque no se forma el comparativo de bad añadiendo -er.\n\nLa opción C es incorrecta porque more se usa con adjetivos largos regulares, no con adjetivos irregulares como bad.\n\nLa opción D es incorrecta porque intenta formar un superlativo y, además, lo hace de forma errónea."
   },
   {
    "q": "Find the correct sentence:",
    "options": [
     "There is some apples on the table.",
     "Are there any apples on the table?",
     "There isn't some milk in the fridge.",
     "Is there some oranges in the box?"
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Are there any apples on the table?\n\nLa opción B es correcta porque utiliza correctamente la estructura are there para preguntar por la existencia de un sustantivo en plural, apples, y además emplea any, que es el cuantificador adecuado para preguntas generales.\n\nLa opción A es incorrecta porque mezcla there is, que es singular, con apples, que es plural.\n\nLa opción C es incorrecta porque en oraciones negativas debe usarse any, no some.\n\nLa opción D es incorrecta porque utiliza la forma singular is there con un sustantivo plural, oranges, y además usa some en una pregunta general."
   },
   {
    "q": "Find the incorrect question.",
    "options": [
     "Why do you study in the library?",
     "When she takes her last exam?",
     "Who is your brother?",
     "Where does she live?"
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. When she takes her last exam?\n\nLa opción B es la pregunta incorrecta porque le falta el verbo auxiliar obligatorio. En preguntas con partículas interrogativas en Present Simple, la estructura correcta es: Wh-word + auxiliar + sujeto + verbo principal. En este caso, con she, debería ser: When does she take her last exam?\n\nLa opción A es correcta porque utiliza adecuadamente el auxiliar do.\n\nLa opción C es correcta porque con el verbo to be no se necesita auxiliar extra.\n\nLa opción D es correcta porque utiliza correctamente el auxiliar does con la tercera persona del singular."
   },
   {
    "q": "Find the INCORRECT sentence.",
    "options": [
     "There are many papers on the table.",
     "Are there any papers on the table?",
     "There aren't no papers on the table.",
     "There aren't any papers on the table."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. There aren't no papers on the table.\n\nLa opción C es la oración incorrecta porque comete un error de doble negación. En inglés, si el verbo ya está en negativo, como aren't, debe utilizarse any y no no. La forma correcta sería There aren't any papers on the table o There are no papers on the table.\n\nLa opción A es correcta porque emplea adecuadamente there are con un sustantivo plural y el cuantificador many.\n\nLa opción B es correcta porque utiliza la estructura interrogativa are there con any.\n\nLa opción D es correcta porque combina correctamente la forma negativa del verbo con el cuantificador any."
   },
   {
    "q": "Identify the sentence that correctly uses the imperative form.",
    "options": [
     "You must to close the door.",
     "Please, close the door!",
     "She is closing the door.",
     "You should closing the door."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Please, close the door!\n\nLa opción B es correcta porque el imperativo se forma con el verbo en su forma base, sin sujeto explícito, ya que este se sobreentiende. Además, se puede añadir please para hacer la petición más cortés.\n\nLa opción A es incorrecta porque utiliza el modal must y además añade erróneamente to.\n\nLa opción C es incorrecta porque está en Present Continuous y describe una acción, no una orden.\n\nLa opción D es incorrecta porque usa should, que expresa consejo, y además combina mal la estructura con closing."
   },
   {
    "q": "Pick the correct preposition of movement to complete the sentence: \"She walked _________the bridge to get to the other side.\"",
    "options": [
     "Off",
     "into",
     "through",
     "across"
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. across.\n\nLa opción D es correcta porque across significa al otro lado de y expresa movimiento de un lado a otro sobre una superficie, como un puente. La frase to get to the other side confirma precisamente esa idea.\n\nLa opción A es incorrecta porque off implica caerse o bajar de algo.\n\nLa opción B es incorrecta porque into significa dentro de, y no encaja con la idea de cruzar un puente.\n\nLa opción C es incorrecta porque through se usa normalmente para atravesar espacios cerrados o con volumen, como un túnel."
   },
   {
    "q": "Transform the words of this sentence into a question: She / like / travel / around the world / ?",
    "options": [
     "Does she like travelling around the world?",
     "Do she like travelling around the world?",
     "Does she likes travelling around the world?",
     "Does she like travel around the world?"
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Does she like travelling around the world?\n\nLa opción A es correcta porque en preguntas de Present Simple con la tercera persona del singular se utiliza does y el verbo principal permanece en forma base. Además, después de like puede usarse el verbo en gerundio, travelling.\n\nLa opción B es incorrecta porque con she debe usarse does, no do.\n\nLa opción C es incorrecta porque, si ya aparece does, el verbo principal no puede llevar -s.\n\nLa opción D es incorrecta porque después de like no corresponde usar travel solo; debe ir como travelling o to travel."
   },
   {
    "q": "What is the most appropriate connector for adding information?",
    "options": [
     "Although",
     "Besides",
     "Instead",
     "Therefore"
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Besides.\n\nLa opción B es correcta porque besides es un conector de adición. Se utiliza para añadir información extra a una idea o conversación.\n\nLa opción A es incorrecta porque although es un conector de contraste.\n\nLa opción C es incorrecta porque instead indica sustitución o alternativa.\n\nLa opción D es incorrecta porque therefore es un conector de causa y efecto."
   },
   {
    "q": "Which gerund form is correct?",
    "options": [
     "Crying",
     "Runing",
     "Makeing",
     "Swiming"
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. Crying.\n\nLa opción A es correcta porque sigue la norma general para formar el gerundio: añadir -ing a la forma base del verbo. Los verbos terminados en y, como cry, no cambian su estructura.\n\nLa opción B es incorrecta porque run debe duplicar la consonante final: running.\n\nLa opción C es incorrecta porque make pierde la e antes de añadir -ing: making.\n\nLa opción D es incorrecta porque swim también duplica la consonante final: swimming."
   },
   {
    "q": "Which is the right adjective?",
    "options": [
     "I was very frightened after watching that horror film.",
     "I was very frightening after watching that horror film.",
     "I was very frighten after watching that horror film.",
     "I was very frightful after watching that horror film."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. I was very frightened after watching that horror film.\n\nLa opción A es correcta porque los adjetivos terminados en -ed se utilizan para describir cómo se siente una persona. En este caso, el hablante expresa su sentimiento después de ver la película.\n\nLa opción B es incorrecta porque frightening describe la causa del miedo, no el sentimiento de la persona.\n\nLa opción C es incorrecta porque frighten es un verbo, no un adjetivo.\n\nLa opción D es incorrecta porque frightful significa espantoso o terrible, pero no describe el estado emocional de la persona."
   },
   {
    "q": "Which of the following is NOT a use of the Present Continuous?",
    "options": [
     "To describe actions happening at the moment of speaking.",
     "To express temporary actions.",
     "To talk about future arrangements or plans.",
     "To talk about habits and routines."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. To talk about habits and routines.\n\nLa opción D es el uso incorrecto del Present Continuous, ya que para hablar de hábitos y rutinas se utiliza el Present Simple.\n\nLa opción A es correcta porque el Present Continuous sirve para acciones que están ocurriendo en el momento de hablar.\n\nLa opción B es correcta porque también se usa para acciones o situaciones temporales.\n\nLa opción C es correcta porque puede emplearse para planes o acuerdos futuros ya fijados."
   },
   {
    "q": "Which of these indefinite pronouns refer to people?",
    "options": [
     "Something",
     "Anywhere",
     "Nobody",
     "Everything"
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. Nobody.\n\nLa opción C es correcta porque nobody es un pronombre indefinido que se refiere específicamente a personas.\n\nLa opción A es incorrecta porque something se refiere a cosas.\n\nLa opción B es incorrecta porque anywhere se refiere a lugares.\n\nLa opción D es incorrecta porque everything también se refiere a cosas."
   },
   {
    "q": "Which of these words is a possessive pronoun?",
    "options": [
     "Me",
     "She",
     "Their",
     "Theirs"
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. Theirs.\n\nLa opción D es correcta porque theirs es un pronombre posesivo. Se utiliza para indicar posesión sustituyendo a un sustantivo ya mencionado y evitando su repetición.\n\nLa opción A es incorrecta porque me es un pronombre objeto.\n\nLa opción B es incorrecta porque she es un pronombre sujeto.\n\nLa opción C es incorrecta porque their es un adjetivo posesivo y debe ir delante de un sustantivo."
   },
   {
    "q": "Which quantifier is used with countable nouns?",
    "options": [
     "Much",
     "Little",
     "Many",
     "A little"
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es la C. Many.\n\nLa opción C es correcta porque many se utiliza específicamente con sustantivos contables para indicar una cantidad elevada.\n\nLa opción A es incorrecta porque much se usa con sustantivos incontables.\n\nLa opción B es incorrecta porque little también se usa con incontables.\n\nLa opción D es incorrecta porque a little se utiliza igualmente con sustantivos incontables."
   },
   {
    "q": "Which quantifier would you use for a sufficient amount of something?",
    "options": [
     "The bag is too heavy.",
     "The coffee has too much sugar.",
     "There are too many chairs in this classroom.",
     "We don't have enough time to be on time."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es la D. We don't have enough time to be on time.\n\nLa opción D es correcta porque enough + sustantivo se utiliza para expresar una cantidad suficiente de algo. En este caso, enough time indica la cantidad necesaria o suficiente de tiempo.\n\nLa opción A es incorrecta porque too heavy expresa exceso respecto a un adjetivo.\n\nLa opción B es incorrecta porque too much se usa para cantidades excesivas con incontables.\n\nLa opción C es incorrecta porque too many se usa para cantidades excesivas con contables."
   },
   {
    "q": "Which sentence correctly uses a stative verb?",
    "options": [
     "He is wanting ice cream.",
     "I remember your face.",
     "That car is belonging to me.",
     "You are liking football."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. I remember your face.\n\nLa opción B es correcta porque remember es un verbo estático y está correctamente utilizado en Present Simple. Los verbos estáticos describen estados, emociones, pensamientos o posesión, y normalmente no se usan en tiempos continuos.\n\nLa opción A es incorrecta porque want es un verbo estático y no debe usarse como is wanting.\n\nLa opción C es incorrecta porque belong tampoco admite forma continua.\n\nLa opción D es incorrecta porque like es un verbo estático y no debe aparecer como are liking."
   },
   {
    "q": "Which sentence is an example of the First Conditional?",
    "options": [
     "If it rains, the ground gets well.",
     "If you study, you will pass the exam.",
     "If she had a car, she would drive to work.",
     "She will go to the party if you invites her."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. If you study, you will pass the exam.\n\nLa opción B es correcta porque sigue la estructura del First Conditional: if + presente simple, will + verbo en infinitivo. Este condicional se utiliza para hablar de situaciones reales y posibles en el futuro.\n\nLa opción A es incorrecta porque corresponde al Zero Conditional, con ambos verbos en presente simple.\n\nLa opción C es incorrecta porque es un ejemplo del Second Conditional.\n\nLa opción D es incorrecta porque, aunque intenta formar un First Conditional, comete un error con la forma you invites, que debería ser you invite."
   },
   {
    "q": "Which sentence is correct?",
    "options": [
     "There are too many people in the room. We need more space.",
     "There are too much people in the room. We need more space.",
     "There are too enough people in the room. We need more space.",
     "There are very people in the room. We need more space."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es la A. There are too many people in the room. We need more space.\n\nLa opción A es correcta porque people funciona como un sustantivo contable en plural, y para expresar una cantidad excesiva con sustantivos contables se utiliza too many.\n\nLa opción B es incorrecta porque too much se utiliza con sustantivos incontables.\n\nLa opción C es incorrecta porque mezcla too con enough, estructuras incompatibles en este contexto.\n\nLa opción D es incorrecta porque very no funciona como cuantificador para sustantivos."
   },
   {
    "q": "Which type of speech uses quotation marks (\"\")?",
    "options": [
     "Reported speech",
     "Direct speech",
     "Indirect speech",
     "All answers are correct"
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es la B. Direct speech.\n\nLa opción B es correcta porque el direct speech se utiliza para reproducir las palabras literales y exactas de una persona, lo cual exige el uso de comillas.\n\nLas opciones A y C son incorrectas porque reported speech e indirect speech se refieren al estilo indirecto, que no utiliza comillas.\n\nLa opción D es incorrecta porque no todas las respuestas son correctas; el uso de comillas es exclusivo del estilo directo."
   }
  ]
 },
 "unidad1": {
  "name": "Unidad 1: Living in the present",
  "questions": [
   {
    "q": "Choose the correct sentence in the Present Simple.",
    "options": [
     "She go always to the gym.",
     "She goes always to the gym.",
     "She always goes to the gym.",
     "She always go to the gym."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es: She always goes to the gym. El adverbio de frecuencia debe ir antes del verbo principal, y en tercera persona singular el verbo debe terminar en -s."
   },
   {
    "q": "Choose the right answer.",
    "options": [
     "She be a doctor.",
     "She is a doctor.",
     "She are a doctor.",
     "She am a doctor."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es: She is a doctor. El verbo 'to be' en tercera persona singular se conjuga como 'is'."
   },
   {
    "q": "Choose the right answer.",
    "options": [
     "I have not got a pet.",
     "I haven't got a pet",
     "I don't have a pet.",
     "All the above are correct."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es: All the above are correct. Las tres formas son válidas para expresar la negación con 'have/have got'."
   },
   {
    "q": "In which of the following sentences is the adverb of frequency correctly placed?",
    "options": [
     "They never are late for work.",
     "They are late never for work.",
     "They are never late for work.",
     "They are late for work never."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es: They are never late for work. Con el verbo 'to be', el adverbio de frecuencia va después del verbo."
   },
   {
    "q": "Which gerund form is correct?",
    "options": [
     "Crying",
     "Runing",
     "Makeing",
     "Swiming"
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es: Crying. Es la única forma correcta. 'Running' tiene doble consonante, 'making' no usa 'e', y 'swimming' tiene doble consonante pero está mal escrito aquí como 'swiming'."
   },
   {
    "q": "Which of the following is NOT a use of the Present Continuous?",
    "options": [
     "To describe actions happening at the moment of speaking.",
     "To express temporary actions.",
     "To talk about future arrangements or plans.",
     "To talk about habits and routines."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es: To talk about habits and routines. El Present Continuous no se usa para hablar de hábitos y rutinas; para eso se usa el Present Simple."
   },
   {
    "q": "Which of the following sentences correctly uses a stative verb?",
    "options": [
     "She is knowing the answer",
     "I remember your name",
     "They are believing in ghosts.",
     "I'm wanting pizza"
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es: I remember your name. Los verbos estativos (como 'remember') no se pueden usar en Present Continuous; deben usarse en Present Simple."
   },
   {
    "q": "Which of the following sentences is in the Present Continuous?",
    "options": [
     "He studies for his exam.",
     "He study for his exam.",
     "He is studying for his exam.",
     "He studying for his exam."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es: He is studying for his exam. El Present Continuous se forma con el auxiliar 'to be' + gerundio (-ing)."
   },
   {
    "q": "Which of the following statements about the verb 'to have got' is correct?",
    "options": [
     "It is commonly used in British English.",
     "It is only used in the present tense.",
     "For the other verb tenses we use the verb 'to have'.",
     "All the above are correct."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es: All the above are correct. 'Have got' es común en inglés británico, solo se usa en presente, y para otros tiempos se usa 'have'."
   },
   {
    "q": "Which sentence correctly follows the spelling rules for third-person singular verbs in the Present Simple?",
    "options": [
     "She watches TV in the evening.",
     "She go to school early.",
     "He study at the library.",
     "He fix his car every Sunday."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es: She watches TV in the evening. Cuando la tercera persona singular termina en una sílaba tónica con consonante-vocal-consonante, se duplica la consonante final. En este caso, 'watch' se convierte en 'watches'."
   }
  ]
 },
 "unidad2": {
  "name": "Unidad 2: What do you like?",
  "questions": [
   {
    "q": "Choose the correct sentence to express your preference:",
    "options": [
     "I like pizza",
     "I liking pizza",
     "I am like pizza",
     "I likes pizza"
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es: I like pizza. El verbo 'like' en primera persona singular no lleva 's' y se usa en forma simple para expresar preferencias."
   },
   {
    "q": "Choose the correct sentence with some/any/no:",
    "options": [
     "There isn't no milk in the fridge.",
     "There is no milk in the fridge.",
     "There is any food left.",
     "I don't have some pencils."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es: There is no milk in the fridge. 'No' se usa en oraciones afirmativas, mientras que 'any' en negativas y 'some' en positivas."
   },
   {
    "q": "Choose the correct wh-question.",
    "options": [
     "Where are you going?",
     "Where you are going?",
     "Are you where going?",
     "Are where going you?"
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es: Where are you going? En las preguntas con wh-words, el orden es: wh-word + verbo auxiliar + sujeto + verbo principal."
   },
   {
    "q": "Choose the sentence with the correct order of events using these connectors: \"first,\" \"then,\" and \"however\"",
    "options": [
     "First, we went to the store. Then, we bought some groceries. However, we forgot the milk.",
     "Then, we forgot the milk. First, we went to the store. However, we bought some groceries.",
     "However, we went to the store first. Then, we bought some groceries.",
     "Then, we went to the store first. However, we forgot the milk."
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es: First, we went to the store. Then, we bought some groceries. However, we forgot the milk. Los conectores deben seguir el orden lógico de los eventos."
   },
   {
    "q": "Complete the sentence I have a meeting ____ Monday morning.",
    "options": [
     "In",
     "At",
     "On",
     "By"
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es: On. Se usa 'on' con días de la semana y fechas específicas (on Monday, on Friday, etc.)."
   },
   {
    "q": "Find the CORRECT sentence.",
    "options": [
     "There is some apples on the table.",
     "Are there any apples on the table?",
     "There isn´t some milk in the fridge",
     "Is there some oranges in the box?"
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es: Are there any apples on the table? Es la única oración gramaticalmente correcta según las reglas de 'some/any'."
   },
   {
    "q": "Find the INCORRECT question.",
    "options": [
     "Why do you study in the library?",
     "When she takes her last exam?",
     "Who is your brother?",
     "Where does he live?"
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es: When she takes her last exam? Debería ser: When does she take her last exam? (falta el auxiliar 'does' con la tercera persona singular)."
   },
   {
    "q": "What is the correct question to express quantity?",
    "options": [
     "How apples do you buy in the supermarket?",
     "How much apples do you buy in the supermarket?",
     "How many apples do you buy in the supermarket?",
     "How often apples do you buy in the supermarket?"
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es: How many apples do you buy in the supermarket? Se usa 'how many' para sustantivos contables."
   },
   {
    "q": "What is the most appropriate connector for adding information?",
    "options": [
     "Although",
     "Besides",
     "Instead",
     "Therefore"
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es: Besides. 'Besides' es un conector que añade información adicional, mientras que 'although' indica contraste, 'instead' indica alternativa y 'therefore' indica consecuencia."
   },
   {
    "q": "Which of these words is a possessive pronoun?",
    "options": [
     "Me",
     "She",
     "Their",
     "Theirs"
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es: Theirs. Los pronombres posesivos son: mine, yours, his, hers, ours, theirs. 'Their' es un determinante posesivo, no un pronombre."
   }
  ]
 },
 "unidad3": {
  "name": "Unidad 3: Exploring the past",
  "questions": [
   {
    "q": "Choose the correct preposition of place for this sentence: \"The cat is ______ the sofa.\"",
    "options": [
     "On",
     "Between",
     "At",
     "next"
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es: On. Se usa 'on' para indicar que algo está sobre una superficie."
   },
   {
    "q": "Choose the correct question tag for this sentence: \"Let's go for a walk, __________?\"",
    "options": [
     "did we",
     "shall we",
     "don't we",
     "haven't we"
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es: shall we. Cuando se usa 'let's', el question tag es 'shall we'."
   },
   {
    "q": "Choose the correct question tag. \"She didn't call you, ______?\"",
    "options": [
     "did she",
     "will she",
     "does she",
     "has she"
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es: did she. El verbo principal está en pasado (didn't), así que el question tag también debe estar en pasado."
   },
   {
    "q": "Choose the correct sentence in the Past Simple tense.",
    "options": [
     "We watch a great movie yesterday.",
     "She study for the exam last night.",
     "They played football in the park last week.",
     "He stops at the supermarket on his way home."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es: They played football in the park last week. Es la única oración correctamente conjugada en Past Simple."
   },
   {
    "q": "Choose the correct sentence in the Past Simple tense.",
    "options": [
     "She buyed a new dress last weekend.",
     "We ate lunch at 2 p.m. yesterday.",
     "He has seen that film before.",
     "They gived me a present for my birthday."
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es: We ate lunch at 2 p.m. yesterday. Es la única oración con Past Simple correctamente formada."
   },
   {
    "q": "Choose the correct sentence using the verb To Be in the past tense.",
    "options": [
     "They wasn't at home last night.",
     "We was at the cinema.",
     "I was late for the meeting.",
     "She were very tired after work."
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es: I was late for the meeting. Con el pronombre 'I', el verbo 'to be' en pasado es 'was'."
   },
   {
    "q": "Choose the sentence that is NOT correct in the Past Continuous tense.",
    "options": [
     "While I was walking home, I saw an accident.",
     "He was cooking when I called him.",
     "We were playing soccer at 6 p.m. yesterday.",
     "She were reading a book when I arrived."
    ],
    "correct": 3,
    "explanation": "La respuesta correcta es: She were reading a book when I arrived. Debería ser 'She was reading' (el pronombre 'she' requiere 'was', no 'were')."
   },
   {
    "q": "Complete the sentence in the Present Perfect Simple tense: \"She __________ London several times.\"",
    "options": [
     "have visit",
     "has visited",
     "have visited",
     "has visit"
    ],
    "correct": 1,
    "explanation": "La respuesta correcta es: has visited. Con la tercera persona singular ('she') se usa 'has' + verbo en participio pasado."
   },
   {
    "q": "Complete the sentences using the Present Perfect and Past Simple tenses: \"She __________ Lilly yesterday, but she __________ her today.\"",
    "options": [
     "seed / haven't seen",
     "has seen / saw",
     "saw / hasn't seen",
     "sees / hasn't seen"
    ],
    "correct": 2,
    "explanation": "La respuesta correcta es: saw / hasn't seen. 'Saw' (Past Simple) va con 'yesterday' y 'hasn't seen' (Present Perfect) va con 'today'."
   },
   {
    "q": "Complete this sentence: \"When we were kids, we ______ cartoons every morning.\"",
    "options": [
     "used to watch",
     "use to watched",
     "was used to watch",
     "using to watch"
    ],
    "correct": 0,
    "explanation": "La respuesta correcta es: used to watch. La estructura 'used to + verbo' se usa para expresar acciones habituales en el pasado."
   }
  ]
 },
 "unidad4": {
  "name": "Unidad 4: What's next?",
  "questions": [
   {
    "q": "Choose the correct form of the future simple: She _________you as soon as she arrives.",
    "options": [
     "will called",
     "is calling",
     "calls",
     "will call"
    ],
    "correct": 3,
    "explanation": "El futuro simple se forma utilizando 'will' seguido de la forma base del verbo. Por lo tanto, 'will call' es la única opción correcta."
   },
   {
    "q": "Choose the correct imperative sentence:",
    "options": [
     "You must to turn left.",
     "Stop talking and listen carefully.",
     "You turning left now.",
     "Turns left quickly!"
    ],
    "correct": 1,
    "explanation": "El imperativo se forma con la forma base del verbo sin la partícula 'to' y sin sujeto explícito. 'Stop talking and listen carefully' es la única que cumple esta regla."
   },
   {
    "q": "Choose the correct sentence using the future perfect tense:",
    "options": [
     "I will have finished my homework before 6 PM.",
     "I finish my homework before 6 PM.",
     "I will finish my homework before 6 PM.",
     "I am finishing my homework before 6 PM."
    ],
    "correct": 0,
    "explanation": "La estructura correcta para el futuro perfecto es: Sujeto + will have + participio pasado. Se usa para hablar de una acción que estará terminada antes de un momento específico en el futuro."
   },
   {
    "q": "Choose the correct superlative adjective to complete the sentence: That was ___________ movie I have ever seen!",
    "options": [
     "Funnier",
     "the most funny",
     "the funniest",
     "funnier tan"
    ],
    "correct": 2,
    "explanation": "Para formar el superlativo de 'funny' (palabra de dos sílabas que termina en 'y'), se cambia la 'y' por 'i', se añade '-est' y se coloca 'the' delante. La forma correcta es 'the funniest'."
   },
   {
    "q": "Complete the sentence with the correct comparative adjective: This hotel is __________ than the one we stayed in last year.",
    "options": [
     "more expensive",
     "most expensive",
     "expensiver",
     "the more expensive"
    ],
    "correct": 0,
    "explanation": "Para adjetivos largos de dos o más sílabas (como 'expensive'), se debe añadir 'more' antes del adjetivo. Por lo tanto, 'more expensive' es la forma comparativa correcta."
   },
   {
    "q": "Fill in the gap with the correct option to express purpose. This tool is useful ________ cutting paper.",
    "options": [
     "In",
     "to",
     "for",
     "By"
    ],
    "correct": 2,
    "explanation": "Para expresar el propósito general o la función de un objeto cuando le sigue un verbo en gerundio (terminado en -ing), se debe utilizar 'for'. La estructura es: 'for + gerundio'."
   },
   {
    "q": "Pick the correct preposition of movement to complete the sentence: She walked _________the bridge to get to the other side.",
    "options": [
     "Off",
     "into",
     "through",
     "Across"
    ],
    "correct": 3,
    "explanation": "La preposición de movimiento 'across' significa ir 'al otro lado de' e indica un movimiento hacia el lado opuesto. Es la preposición correcta para cruzar un puente."
   },
   {
    "q": "Select the correct sentence using the present simple for scheduled events:",
    "options": [
     "The train leaves at 8 AM.",
     "The train is leaving at 8 AM.",
     "The train will leave at 8 AM.",
     "The train going to leave at 8 AM"
    ],
    "correct": 0,
    "explanation": "Para hablar de eventos programados en el futuro que siguen horarios fijos (como el transporte público), se debe emplear el presente simple. 'The train leaves at 8 AM' es la forma correcta."
   },
   {
    "q": "Use the correct verb form to complete this sentence: I like_____________ my bills online",
    "options": [
     "paying",
     "payed",
     "pay",
     "Pays"
    ],
    "correct": 0,
    "explanation": "Después del verbo 'like', se debe usar el gerundio (verbo terminado en '-ing'). Por lo tanto, 'paying' es la forma correcta."
   },
   {
    "q": "Which of these is an irregular adjective?",
    "options": [
     "Taller",
     "better",
     "happier",
     "Slower"
    ],
    "correct": 1,
    "explanation": "'Better' es la forma comparativa del adjetivo irregular 'good', que no sigue las reglas ortográficas habituales. Los demás son adjetivos regulares que simplemente añaden '-er' o '-ier'."
   }
  ]
 },
 "unidad5": {
  "name": "Unidad 5: What would you do if?",
  "questions": [
   {
    "q": "Choose the correct relative pronoun:",
    "options": [
     "She has a friend which works in a hospital.",
     "She has a friend who works in a hospital.",
     "She has a friend where works in a hospital.",
     "She has a friend whose works in a hospital."
    ],
    "correct": 1,
    "explanation": "Según las reglas de las oraciones de relativo, el pronombre 'who' se utiliza exclusivamente para referirse a personas. Como 'friend' (amigo/a) es una persona, 'who' es el único pronombre relativo adecuado en este caso."
   },
   {
    "q": "Choose the correct Second conditional sentence:",
    "options": [
     "If I have a million dollars, I buy a big house.",
     "If I had a million dollars, I would buy a big house.",
     "If I has a million dollars, I bought a big house.",
     "If I had a million dollars, I buy a big house."
    ],
    "correct": 1,
    "explanation": "La estructura gramatical del Segundo Condicional (Second Conditional) se forma usando If + sujeto + past simple, would + verbo. Se usa para describir situaciones imaginarias o improbables. 'Had' es el pasado simple de 'have', y se acompaña correctamente de 'would buy'."
   },
   {
    "q": "Choose the right answer below:",
    "options": [
     "I can't buy this jacket because I don't have too much money.",
     "I can't buy this jacket because I don't have too many money.",
     "I can't buy this jacket because I don't have very much money.",
     "I can't buy this jacket because I don't have too money."
    ],
    "correct": 0,
    "explanation": "En inglés, 'too much' se utiliza con sustantivos incontables (uncountable nouns). Como 'money' (dinero) es un sustantivo incontable, 'too much' es la única forma gramaticalmente correcta. ('too many' se usaría solo para sustantivos contables en plural)."
   },
   {
    "q": "Complete the sentence with the correct demonstrative:",
    "options": [
     "This book on the table is mine.",
     "These book on the table is mine.",
     "Those book on the table is mine.",
     "Them book on the table is mine."
    ],
    "correct": 0,
    "explanation": "Los demostrativos deben concordar en número con el sustantivo al que acompañan. 'This' se utiliza para indicar objetos singulares. Puesto que 'book' está en singular, no se pueden usar 'these' ni 'those', ya que ambos se usan con plurales."
   },
   {
    "q": "Find below the right relative pronoun:",
    "options": [
     "I will never forget the day who I met my best friend.",
     "I will never forget the day which I met my best friend.",
     "I will never forget the day when I met my best friend.",
     "I will never forget the day where I met my best friend."
    ],
    "correct": 2,
    "explanation": "De acuerdo con las reglas de los pronombres relativos, 'when' se utiliza específicamente para referirse al tiempo o a un momento definido (en este caso, 'the day' o 'el día')."
   },
   {
    "q": "Choose the correct sentence using 'too' and 'enough':",
    "options": [
     "The dress is enough small for me.",
     "The dress is too small for me.",
     "The dress is small too for me.",
     "The dress is small enough for me."
    ],
    "correct": 1,
    "explanation": "Se utiliza la estructura 'too + adjetivo' (en este caso, 'too small') para indicar que algo es excesivo o supone un problema. La opción D sería correcta para expresar 'small enough', pero la respuesta más clara es 'too small'."
   },
   {
    "q": "Choose the correct Third Conditional sentence:",
    "options": [
     "If we had left earlier, we would have missed the flight.",
     "If we had left earlier, we wouldn't have missed the flight.",
     "If we left earlier, we wouldn't have missed the flight.",
     "If we would have left earlier, we wouldn't have missed the flight."
    ],
    "correct": 1,
    "explanation": "La estructura correcta del Tercer Condicional (Third Conditional) se forma con If + past perfect simple, would have + past participle. La opción B es la única que sigue esta regla al usar 'had left' (pasado perfecto) y 'wouldn't have missed' (would have + participio pasado) para hablar de una situación imaginaria en el pasado."
   },
   {
    "q": "Choose the correct use of 'too many':",
    "options": [
     "There are too many people in the room. We need more space.",
     "There are too much people in the room. We need more space.",
     "There are too people in the room. We need more space.",
     "There are many too people in the room. We need more space."
    ],
    "correct": 0,
    "explanation": "Para expresar una cantidad excesiva con sustantivos contables en plural (como es el caso de 'people'), se debe utilizar el cuantificador 'too many'. La opción B es incorrecta porque 'too much' se utiliza exclusivamente con sustantivos incontables."
   },
   {
    "q": "Choose the correct sentence with -ed and -ing adjectives:",
    "options": [
     "I was very frightened after watching that horror film.",
     "I was very frightening after watching that horror film.",
     "I was very frightened while watching that horror film.",
     "I am very frightened when watching that horror film."
    ],
    "correct": 0,
    "explanation": "Los adjetivos terminados en '-ed' se utilizan para describir cómo se siente una persona internamente (en este caso, asustada tras ver la película). Los adjetivos que terminan en '-ing' se usan para describir la cosa o situación externa que causa ese sentimiento. Por lo tanto, para referirse a la emoción del sujeto 'I', lo correcto es 'frightened'."
   },
   {
    "q": "Choose the correct sentence using 'whose':",
    "options": [
     "My grandparents, whose house is in the town, love gardening.",
     "My grandparents, that house is in the countryside, love gardening.",
     "My grandparents, whose house is in the countryside, love gardening.",
     "My grandparents, where house is in the countryside, love gardening."
    ],
    "correct": 2,
    "explanation": "El pronombre relativo 'whose' se emplea para indicar posesión, tanto para personas como para cosas (en este caso, se refiere a la casa que pertenece a los abuelos). Al tratarse de una oración de relativo explicativa (non-defining relative clause), esta información extra va correctamente enmarcada entre comas."
   }
  ]
 },
 "unidad6": {
  "name": "Unidad 6: Work smarter",
  "questions": [
   {
    "q": "Choose the correct passive form of the active sentence: \"The manager wrote the email\".",
    "options": [
     "The email writes the manager.",
     "The email was written by the manager.",
     "The email is wrote by the manager.",
     "The email was writing by the manager."
    ],
    "correct": 1,
    "explanation": "Para formar la voz pasiva, el objeto de la oración activa ('the email') pasa a ser el sujeto. El verbo 'to be' debe ir en el mismo tiempo que el verbo principal activo (pasado simple: 'was'), seguido del participio pasado del verbo principal ('written'), y finalmente el agente introducido por la preposición 'by' ('by the manager')."
   },
   {
    "q": "Choose the correct reported speech for the sentence: Sarah said: \"I called Mark yesterday\".",
    "options": [
     "Sarah said that she had called Mark the previous day.",
     "Sarah said that she calls Mark yesterday.",
     "Sarah said that Mark called her yesterday.",
     "Sarah said that she was calling Mark the previous day."
    ],
    "correct": 0,
    "explanation": "Al pasar al estilo indirecto (Reported Speech) con un verbo introductorio en pasado ('said'), se aplica el backshift. El pasado simple ('called') cambia a pasado perfecto ('had called'). Además, las expresiones de tiempo también cambian; 'yesterday' se convierte en 'the previous day' o 'the day before'."
   },
   {
    "q": "Choose the correct sentence using \"much\":",
    "options": [
     "There are much people at the event.",
     "There is much information online.",
     "I have much friends on social media.",
     "Much companies use digital tools."
    ],
    "correct": 1,
    "explanation": "La palabra 'much' se utiliza para indicar una cantidad grande, pero exclusivamente con sustantivos incontables. 'Information' es incontable, mientras que 'people', 'friends' y 'companies' son contables y deberían usar 'many'."
   },
   {
    "q": "The agent in the passive voice uses the preposition:",
    "options": [
     "by",
     "for",
     "to",
     "All answers are incorrect"
    ],
    "correct": 0,
    "explanation": "En la voz pasiva, el sujeto que realiza la acción original se convierte en el complemento agente, el cual siempre se introduce con la preposición 'by'."
   },
   {
    "q": "What is a quantifier?",
    "options": [
     "A word that describes a noun",
     "A word that indicates quantity without an exact number",
     "A word that replaces a noun",
     "A word that shows possession"
    ],
    "correct": 1,
    "explanation": "Un cuantificador (quantifier) se define como una palabra que se utiliza para indicar la cantidad o porción de algo, pero sin dar una cifra numérica exacta."
   },
   {
    "q": "Which of the following is an example of the Saxon genitive?",
    "options": [
     "Maria's phone",
     "The phone of Maria",
     "The phone's Maria",
     "The Maria phone"
    ],
    "correct": 0,
    "explanation": "La regla general del genitivo sajón consiste en añadir \"'s\" al sustantivo que posee algo (el poseedor). Por lo tanto, 'Maria's phone' indica correctamente que el teléfono pertenece a María."
   },
   {
    "q": "Which of these indefinite pronouns refer to people?",
    "options": [
     "Something",
     "Anywhere",
     "Nobody",
     "Everything"
    ],
    "correct": 2,
    "explanation": "Los pronombres indefinidos que se refieren a personas son aquellos compuestos por some-, any-, no- o every- seguidos de -one o -body (como someone, anybody, nobody, everyone). 'Something' y 'Everything' se refieren a cosas, y 'Anywhere' se refiere a lugares."
   },
   {
    "q": "Which quantifier is used with countable nouns?",
    "options": [
     "Much",
     "Little",
     "Many",
     "A little"
    ],
    "correct": 2,
    "explanation": "La palabra 'many' se utiliza exclusivamente con sustantivos contables para indicar una cantidad grande. Las opciones 'much', 'little' y 'a little' se emplean con sustantivos incontables."
   },
   {
    "q": "Which sentence correctly uses a modal verb?",
    "options": [
     "She must to finish the report today.",
     "He can speaks three languages.",
     "You should take a break.",
     "They might goes to the party."
    ],
    "correct": 2,
    "explanation": "Los verbos modales no cambian su forma dependiendo del sujeto (no se les añade '-s' en la tercera persona) y siempre van seguidos por la forma base del verbo principal (infinitivo sin 'to'). La opción C es la única correcta; la opción A usa incorrectamente la partícula 'to', y las opciones B y D conjugan el verbo principal terminando en '-s' o '-es', lo cual es un error."
   },
   {
    "q": "Which type of speech uses quotation marks (\"\")? ",
    "options": [
     "Reported speech",
     "Direct speech",
     "Indirect speech",
     "All answers are correct"
    ],
    "correct": 1,
    "explanation": "El estilo directo (Direct speech) es aquel en el que reproducimos las palabras literales que alguien ha dicho utilizando comillas (quotation marks). El estilo indirecto (Reported/Indirect speech) cuenta lo dicho sin reproducir las palabras exactas y sin comillas."
   }
  ]
 },
 "unidad7": {
  "name": "Unidad 1: Vocabulary Computers and peripherals",
  "questions": [
   {
    "q": "What part of the computer is known as its “brain”?",
    "options": [
     "RAM",
     "CPU",
     "Hard drive",
     "Graphics card"
    ],
    "correct": 1,
    "explanation": "La CPU (Central Processing Unit) se conoce como el “cerebro” del ordenador porque procesa instrucciones y controla muchas de las operaciones principales del sistema."
   },
   {
    "q": "Which device is an example of an input device?",
    "options": [
     "Monitor",
     "Printer",
     "Keyboard",
     "Speaker"
    ],
    "correct": 2,
    "explanation": "El teclado es un dispositivo de entrada porque permite introducir información y comandos en el ordenador. El monitor, la impresora y el altavoz son dispositivos de salida."
   },
   {
    "q": "What is the function of RAM in a computer?",
    "options": [
     "Store permanent data",
     "Display images",
     "Store temporary working data",
     "Provide internet access"
    ],
    "correct": 2,
    "explanation": "La memoria RAM almacena datos temporales que el ordenador está usando en ese momento. No guarda información de forma permanente, ya que su contenido se pierde al apagar el equipo."
   },
   {
    "q": "Which of the following is a portable computer with a touchscreen?",
    "options": [
     "Mainframe",
     "Tablet",
     "Desktop computer",
     "Supercomputer"
    ],
    "correct": 1,
    "explanation": "Una tablet es un ordenador portátil con pantalla táctil. Está diseñada para usarse fácilmente con los dedos o con un lápiz digital."
   },
   {
    "q": "A _____________ is a device that shows output from a computer.",
    "options": [
     "Microphone",
     "Monitor",
     "Mouse",
     "Scanner"
    ],
    "correct": 1,
    "explanation": "Un monitor es un dispositivo de salida porque muestra información visual generada por el ordenador, como texto, imágenes, vídeos o ventanas de programas."
   },
   {
    "q": "Which type of computer is used for scientific research and can do millions of calculations per second?",
    "options": [
     "Smartphone",
     "Supercomputer",
     "Workstation",
     "Laptop"
    ],
    "correct": 1,
    "explanation": "Un superordenador se utiliza para tareas muy complejas, como investigación científica, simulaciones o cálculos masivos, porque puede realizar millones o incluso más operaciones por segundo."
   },
   {
    "q": "What is a smartwatch mainly used for?",
    "options": [
     "Graphic design",
     "Weather forecasting",
     "Communication and health tracking",
     "Video editing"
    ],
    "correct": 2,
    "explanation": "Un smartwatch se usa principalmente para comunicación, notificaciones y seguimiento de la salud, como medir pasos, frecuencia cardíaca o actividad física."
   },
   {
    "q": "Which of these is not an input device?",
    "options": [
     "Game controller",
     "Scanner",
     "Webcam",
     "Projector"
    ],
    "correct": 3,
    "explanation": "Un proyector no es un dispositivo de entrada, sino de salida, porque muestra la información del ordenador en una pantalla o superficie. El mando, el escáner y la webcam introducen datos en el sistema."
   },
   {
    "q": "What kind of peripheral is a USB flash drive?",
    "options": [
     "Input",
     "Output",
     "Input/Output",
     "None"
    ],
    "correct": 2,
    "explanation": "Una memoria USB es un periférico de entrada y salida porque permite guardar datos en ella y también leer datos desde ella."
   },
   {
    "q": "The device that cools down the CPU is called:",
    "options": [
     "Power supply",
     "Heat sink",
     "Graphics card",
     "Motherboard"
    ],
    "correct": 1,
    "explanation": "El heat sink o disipador de calor ayuda a enfriar la CPU absorbiendo y dispersando el calor que produce durante su funcionamiento."
   }
  ]
 },
 "unidad8": {
  "name": "Unidad 2: Vocabulary Operating systems and softwares",
  "questions": [
   {
    "q": "What is the main function of an operating system?",
    "options": [
     "To play games",
     "To clean the screen",
     "To scan for viruses",
     "To control memory and programs"
    ],
    "correct": 3,
    "explanation": "La función principal de un sistema operativo es gestionar los recursos del ordenador, como la memoria, los programas, los archivos y los dispositivos. También permite que el usuario interactúe con el equipo."
   },
   {
    "q": "Which of the following is a free and open-source operating system?",
    "options": [
     "Windows",
     "macOS",
     "Linux",
     "Photoshop"
    ],
    "correct": 2,
    "explanation": "Linux es un sistema operativo libre y de código abierto. Esto significa que se puede usar, estudiar, modificar y compartir. Windows y macOS son sistemas propietarios, y Photoshop es un programa de edición de imágenes, no un sistema operativo."
   },
   {
    "q": "What type of software is Microsoft Word?",
    "options": [
     "Application software",
     "System software",
     "Programming software",
     "Antivirus software"
    ],
    "correct": 0,
    "explanation": "Microsoft Word es software de aplicación porque está diseñado para realizar una tarea concreta para el usuario: crear, editar y guardar documentos de texto."
   },
   {
    "q": "Which software license allows you to change and share the software but must include the source code and same license?",
    "options": [
     "BSD",
     "GPL",
     "Single-user license",
     "Trialware"
    ],
    "correct": 1,
    "explanation": "La licencia GPL permite modificar y compartir el software, pero exige que se incluya el código fuente y que las versiones derivadas mantengan la misma licencia."
   },
   {
    "q": "What is “trialware”?",
    "options": [
     "Software you can use forever for free",
     "Software you pay for every month",
     "Software free for a short time",
     "Software used in public libraries"
    ],
    "correct": 2,
    "explanation": "El trialware es software que se puede usar gratis durante un periodo limitado de tiempo. Después de ese periodo, normalmente hay que pagar para seguir usándolo."
   },
   {
    "q": "What does the term “proprietary software” mean?",
    "options": [
     "Free to modify",
     "Free to distribute",
     "Always open source",
     "Owned and restricted"
    ],
    "correct": 3,
    "explanation": "El software propietario pertenece a una empresa o autor y tiene restricciones de uso, modificación o distribución. Normalmente no permite acceder libremente al código fuente."
   },
   {
    "q": "Which of these is an example of programming software?",
    "options": [
     "Microsoft Excel",
     "Visual Studio Code",
     "Mozilla Firefox",
     "Zoom"
    ],
    "correct": 1,
    "explanation": "Visual Studio Code es un ejemplo de software de programación porque se utiliza para escribir, editar y trabajar con código. Excel, Firefox y Zoom son aplicaciones para otras tareas."
   },
   {
    "q": "What does “public domain” software mean?",
    "options": [
     "You can’t share it",
     "You must buy a license",
     "No copyright, free to use",
     "Only used by government"
    ],
    "correct": 2,
    "explanation": "El software de dominio público no tiene derechos de autor activos o el autor ha renunciado a ellos. Por eso se puede usar, copiar, modificar y compartir libremente."
   },
   {
    "q": "What kind of software is free to use, but you can’t study or change the code?",
    "options": [
     "Freeware",
     "Trialware",
     "Freemium",
     "Open source"
    ],
    "correct": 0,
    "explanation": "El freeware es software que se puede usar gratis, pero normalmente no permite acceder al código fuente, estudiarlo o modificarlo. Por eso no es lo mismo que el software de código abierto."
   },
   {
    "q": "Which license allows a company to install the software on many computers?",
    "options": [
     "Single-user license",
     "Trialware",
     "Subscription license",
     "Volume license"
    ],
    "correct": 3,
    "explanation": "Una licencia por volumen permite a una empresa, organización o institución instalar el software en varios ordenadores con una misma licencia o acuerdo."
   }
  ]
 },
 "unidad9": {
  "name": "Unidad 3: Vocabulary Word processing tools and keyboards",
  "questions": [
   {
    "q": "What is the main function of a word processor?",
    "options": [
     "To browse websites",
     "To play music",
     "To write and edit text",
     "To send emails"
    ],
    "correct": 2,
    "explanation": "La función principal de un procesador de textos es escribir, editar, dar formato y guardar documentos de texto."
   },
   {
    "q": "Which of these is not a word processor?",
    "options": [
     "Microsoft Word",
     "Google Docs",
     "LibreOffice Writer",
     "Google Chrome"
    ],
    "correct": 3,
    "explanation": "Google Chrome no es un procesador de textos, sino un navegador web. Microsoft Word, Google Docs y LibreOffice Writer sí permiten crear y editar documentos de texto."
   },
   {
    "q": "What feature in a word processor helps you find spelling mistakes?",
    "options": [
     "Page layout",
     "Spell check",
     "Bullet points",
     "Print"
    ],
    "correct": 1,
    "explanation": "La función 'spell check' o corrector ortográfico ayuda a encontrar errores de escritura y sugerir correcciones en un documento."
   },
   {
    "q": "What keyboard shortcut is used to copy selected text in Microsoft Word?",
    "options": [
     "Ctrl + V",
     "Ctrl + X",
     "Ctrl + C",
     "Ctrl + S"
    ],
    "correct": 2,
    "explanation": "El atajo Ctrl + C se usa para copiar el texto seleccionado. Ctrl + V sirve para pegar, Ctrl + X para cortar y Ctrl + S para guardar."
   },
   {
    "q": "Which shortcut opens the “Save As” dialog box?",
    "options": [
     "Ctrl + G",
     "Ctrl + S",
     "F12",
     "Ctrl + A"
    ],
    "correct": 2,
    "explanation": "En Microsoft Word, la tecla F12 abre el cuadro de diálogo 'Save As' o 'Guardar como', que permite guardar el documento con otro nombre, ubicación o formato."
   },
   {
    "q": "Which of these symbols is commonly used in email addresses?",
    "options": [
     "#",
     "@",
     "%",
     "^"
    ],
    "correct": 1,
    "explanation": "El símbolo @, llamado 'at' en inglés o arroba en español, se utiliza en las direcciones de correo electrónico para separar el nombre de usuario del dominio."
   },
   {
    "q": "Which key combination inserts a footnote in Microsoft Word?",
    "options": [
     "Ctrl + Alt + P",
     "Ctrl + Alt + K",
     "Ctrl + Alt + D",
     "Ctrl + Alt + F"
    ],
    "correct": 3,
    "explanation": "En Microsoft Word, la combinación Ctrl + Alt + F inserta una nota al pie o 'footnote' en el documento."
   },
   {
    "q": "Which of the following lets you add a picture to a document?",
    "options": [
     "Font settings",
     "Page number",
     "Insert image",
     "Bullet list"
    ],
    "correct": 2,
    "explanation": "La opción 'Insert image' permite añadir una imagen o fotografía dentro de un documento."
   },
   {
    "q": "What does the keyboard shortcut Ctrl + Z do?",
    "options": [
     "Copy",
     "Paste",
     "Undo",
     "Redo"
    ],
    "correct": 2,
    "explanation": "El atajo Ctrl + Z sirve para deshacer la última acción realizada. Es útil cuando se quiere corregir rápidamente un cambio."
   },
   {
    "q": "Which of these symbols is called an ampersand?",
    "options": [
     "&",
     "*",
     "^",
     "#"
    ],
    "correct": 0,
    "explanation": "El símbolo & se llama 'ampersand' en inglés. Se utiliza para representar la palabra 'and', que significa 'y'."
   }
  ]
 },
 "unidad10": {
  "name": "Unidad 4: Vocabulary The Internet and Networks",
  "questions": [
   {
    "q": "What is the Internet?",
    "options": [
     "A type of browser",
     "A language for websites",
     "A type of software",
     "A global network of connected computers and devices"
    ],
    "correct": 3,
    "explanation": "Internet es una red global de ordenadores, servidores y dispositivos conectados entre sí. Permite compartir información, comunicarse y acceder a servicios en línea."
   },
   {
    "q": "What does WWW stand for?",
    "options": [
     "World Web Window",
     "Wide Web World",
     "World Wide Web",
     "Web Wireless World"
    ],
    "correct": 2,
    "explanation": "WWW significa 'World Wide Web'. Es el sistema de páginas web y sitios web al que accedemos normalmente mediante un navegador."
   },
   {
    "q": "What is the function of a web browser?",
    "options": [
     "To create websites",
     "To access and view websites",
     "To format documents",
     "To control computer memory"
    ],
    "correct": 1,
    "explanation": "Un navegador web sirve para acceder a páginas web y visualizarlas. Ejemplos de navegadores son Google Chrome, Mozilla Firefox, Microsoft Edge y Safari."
   },
   {
    "q": "Which of the following is a characteristic of a LAN (Local Area Network)?",
    "options": [
     "Connects computers in a small area like a school",
     "Used only for mobile devices",
     "Covers a whole country",
     "Slower than WANs"
    ],
    "correct": 0,
    "explanation": "Una LAN (Local Area Network) conecta ordenadores y dispositivos en un área pequeña, como una casa, una oficina o un centro educativo."
   },
   {
    "q": "What is a hyperlink?",
    "options": [
     "A website address",
     "A type of network",
     "A clickable link that takes you to another web page",
     "A tool to check internet speed"
    ],
    "correct": 2,
    "explanation": "Un hyperlink o hipervínculo es un enlace en el que se puede hacer clic para ir a otra página web, documento, sección o recurso en línea."
   },
   {
    "q": "What does HTML do?",
    "options": [
     "Connects to networks",
     "Formats and displays web pages",
     "Downloads apps",
     "Creates user accounts"
    ],
    "correct": 1,
    "explanation": "HTML es el lenguaje básico usado para estructurar y mostrar el contenido de las páginas web, como textos, imágenes, enlaces y títulos."
   },
   {
    "q": "What is the purpose of a server in a client-server network?",
    "options": [
     "To print documents",
     "To browse the internet",
     "To delete files from clients",
     "To store and share resources with clients"
    ],
    "correct": 3,
    "explanation": "En una red cliente-servidor, el servidor proporciona recursos o servicios a otros equipos llamados clientes. Por ejemplo, puede almacenar archivos, páginas web o bases de datos."
   },
   {
    "q": "Which of these is a phrasal verb that means “turn off a computer”?",
    "options": [
     "Shut down",
     "Scroll down",
     "Sign up",
     "Plug in"
    ],
    "correct": 0,
    "explanation": "El phrasal verb 'shut down' significa apagar un ordenador o cerrar un sistema. 'Scroll down' significa desplazarse hacia abajo, 'sign up' registrarse y 'plug in' enchufar."
   },
   {
    "q": "What does “back up” mean in computing?",
    "options": [
     "Fix a broken device",
     "Log into a website",
     "Copy data to prevent loss",
     "Connect to Wi-Fi"
    ],
    "correct": 2,
    "explanation": "En informática, 'back up' significa hacer una copia de seguridad de los datos para evitar perderlos si ocurre un problema con el dispositivo o el sistema."
   },
   {
    "q": "What is the difference between the Internet and the WWW?",
    "options": [
     "The WWW is faster",
     "The Internet is the global network; the WWW is the system of websites",
     "They are the same thing",
     "The WWW works without the Internet"
    ],
    "correct": 1,
    "explanation": "Internet es la red global que conecta dispositivos y servidores. La WWW, o World Wide Web, es uno de los servicios que funciona sobre Internet y permite acceder a sitios y páginas web."
   }
  ]
 },
 "unidad11": {
  "name": "Unidad 5: Vocabulary Cybersecurity and cybercrime",
  "questions": [
   {
    "q": "What is cybersecurity?",
    "options": [
     "A type of programming language",
     "Protection of systems and data from digital attacks",
     "A type of software for editing images",
     "Sharing information online"
    ],
    "correct": 1,
    "explanation": "La ciberseguridad consiste en proteger sistemas, redes, dispositivos y datos frente a ataques digitales, accesos no autorizados o robos de información."
   },
   {
    "q": "What is malware?",
    "options": [
     "A password manager",
     "A legal software tool",
     "Software designed to harm or damage a system",
     "A social media app"
    ],
    "correct": 2,
    "explanation": "El malware es software malicioso diseñado para dañar, alterar, bloquear o acceder sin permiso a un sistema informático."
   },
   {
    "q": "What does the term “phishing” refer to?",
    "options": [
     "Catching computer viruses",
     "Cleaning your hard drive",
     "Encrypting files",
     "Sending fake emails to steal personal data"
    ],
    "correct": 3,
    "explanation": "El phishing es una técnica de engaño en la que se envían mensajes o correos falsos para conseguir datos personales, contraseñas o información bancaria."
   },
   {
    "q": "What is a firewall?",
    "options": [
     "A program that increases internet speed",
     "A hardware device only used in offices",
     "A tool to block unauthorized access to a network",
     "A browser plugin"
    ],
    "correct": 2,
    "explanation": "Un firewall o cortafuegos controla el tráfico de red y ayuda a bloquear accesos no autorizados, protegiendo el sistema o la red."
   },
   {
    "q": "What is a strong password?",
    "options": [
     "A combination of letters, numbers, and symbols",
     "A password that is very short",
     "A password with your name and birthday",
     "The same password used everywhere"
    ],
    "correct": 0,
    "explanation": "Una contraseña segura suele combinar letras mayúsculas y minúsculas, números y símbolos. Además, debe ser difícil de adivinar y no reutilizarse en varias cuentas."
   },
   {
    "q": "What is the goal of encryption?",
    "options": [
     "To delete files permanently",
     "To hide data by converting it into code",
     "To compress files for storage",
     "To send emails faster"
    ],
    "correct": 1,
    "explanation": "La encriptación convierte los datos en un código para que solo puedan leerlos las personas autorizadas que tengan la clave o el método correcto para descifrarlos."
   },
   {
    "q": "What is a hacker?",
    "options": [
     "Someone who fixes computers",
     "A person who creates software legally",
     "A person who gains unauthorized access to systems",
     "An online gamer"
    ],
    "correct": 2,
    "explanation": "En este contexto, un hacker es una persona que accede a sistemas, redes o cuentas sin autorización. Este acceso puede poner en riesgo datos y servicios."
   },
   {
    "q": "What is identity theft?",
    "options": [
     "Losing your ID card",
     "Creating a fake account",
     "A password reset",
     "Stealing someone’s personal information for fraud"
    ],
    "correct": 3,
    "explanation": "El robo de identidad ocurre cuando alguien usa información personal de otra persona, como nombre, datos bancarios o documentos, para cometer fraude."
   },
   {
    "q": "What does antivirus software do?",
    "options": [
     "Detects and removes malicious software",
     "Updates social media apps",
     "Repairs damaged keyboards",
     "Speeds up Wi-Fi connection"
    ],
    "correct": 0,
    "explanation": "El software antivirus ayuda a detectar, bloquear y eliminar programas maliciosos, como virus, troyanos o spyware."
   },
   {
    "q": "What should you do if you receive a suspicious email?",
    "options": [
     "Click all the links to check them",
     "Reply with your personal information",
     "Delete it and report it as phishing",
     "Forward it to friends"
    ],
    "correct": 2,
    "explanation": "Si recibes un correo sospechoso, lo más seguro es no abrir enlaces ni descargar archivos. Debes eliminarlo y, si es posible, reportarlo como phishing."
   }
  ]
 },
 "unidad12": {
  "name": "Unidad 6: Vocabulary Information Technology Jobs",
  "questions": [
   {
    "q": "What does a “front-end developer” mainly do?",
    "options": [
     "Manages network connections",
     "Repairs physical devices",
     "Writes user manuals",
     "Designs and codes user interfaces for websites"
    ],
    "correct": 3,
    "explanation": "Un front-end developer se encarga principalmente de diseñar y programar la parte visible de una página web o aplicación, es decir, la interfaz con la que interactúa el usuario."
   },
   {
    "q": "What is the main role of a cybersecurity technician?",
    "options": [
     "Repair printers",
     "Design social media ads",
     "Protect computer systems from threats",
     "Install air conditioning"
    ],
    "correct": 2,
    "explanation": "Un técnico de ciberseguridad protege sistemas informáticos, redes y datos frente a amenazas digitales, ataques, malware o accesos no autorizados."
   },
   {
    "q": "Which of these is an example of a soft skill useful in job interviews?",
    "options": [
     "Python coding",
     "Good communication",
     "Adobe Illustrator",
     "Typing speed"
    ],
    "correct": 1,
    "explanation": "La buena comunicación es una soft skill o habilidad blanda, porque está relacionada con la forma de interactuar con otras personas. Las demás opciones son habilidades técnicas o medibles."
   },
   {
    "q": "What is a “cover letter”?",
    "options": [
     "A letter that introduces yourself when applying for a job",
     "A document to block spam",
     "A computer error",
     "A firewall system"
    ],
    "correct": 0,
    "explanation": "Una cover letter o carta de presentación es un documento que acompaña al CV y sirve para presentarse, explicar el interés por un puesto y destacar habilidades relevantes."
   },
   {
    "q": "What should you do at the end of a job interview?",
    "options": [
     "Leave without saying anything",
     "Ask for money",
     "Say “thank you” and ask about next steps",
     "Turn off the computer"
    ],
    "correct": 2,
    "explanation": "Al final de una entrevista de trabajo es recomendable dar las gracias y preguntar educadamente por los siguientes pasos del proceso de selección."
   },
   {
    "q": "What does a UX designer focus on?",
    "options": [
     "Security systems",
     "User experience and interface usability",
     "Installing operating systems",
     "Data backup"
    ],
    "correct": 1,
    "explanation": "Un UX designer se centra en la experiencia del usuario y en que una interfaz sea fácil, útil y agradable de usar."
   },
   {
    "q": "What is the best way to describe your weaknesses in an interview?",
    "options": [
     "Hide them completely",
     "Blame others",
     "Say you have none",
     "Be honest and show how you’re improving"
    ],
    "correct": 3,
    "explanation": "En una entrevista, lo mejor es hablar de una debilidad con honestidad y explicar qué estás haciendo para mejorarla. Esto muestra autoconocimiento y actitud de aprendizaje."
   },
   {
    "q": "What document lists your skills, experience, and education?",
    "options": [
     "Cover letter",
     "Report",
     "CV or résumé",
     "Invoice"
    ],
    "correct": 2,
    "explanation": "Un CV o résumé es el documento que resume la formación, experiencia laboral, habilidades y otros datos relevantes de una persona para solicitar un empleo."
   },
   {
    "q": "What is the role of a back-end developer?",
    "options": [
     "Design graphics",
     "Manage the server side of websites and databases",
     "Translate technical manuals",
     "Install antivirus software"
    ],
    "correct": 1,
    "explanation": "Un back-end developer trabaja en la parte interna de una web o aplicación, como servidores, bases de datos, lógica del sistema y comunicación con el front-end."
   },
   {
    "q": "Which of these is a hard skill for IT jobs?",
    "options": [
     "Java programming",
     "Problem-solving",
     "Teamwork",
     "Punctuality"
    ],
    "correct": 0,
    "explanation": "La programación en Java es una hard skill porque es una habilidad técnica específica que se puede aprender, practicar y medir. Problem-solving, teamwork y punctuality son soft skills."
   }
  ]
 }
};
