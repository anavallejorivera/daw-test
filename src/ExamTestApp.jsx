import React, { useState } from "react";
import { Check, X, RotateCcw, BookOpen, Award, ChevronLeft, ChevronRight } from "lucide-react";
import { entornoServidorExams } from "./data/entornoServidor";

const ExamTestApp = () => {
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [selectedExam, setSelectedExam] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);

  const subjects = {
    ingles: {
      name: "Inglés",
      description: "Tests de gramática y vocabulario en inglés",
      exams: {
        semestral: {
          name: "Prueba Semestral",
          questions: [
  {
    q: "Choose the correct answer:",
    options: [
      "I think it going to be sunny tomorrow.",
      "She is going to visit her cousins next weekend.",
      "Look at those clouds! It goes to rain this afternoon.",
      "We are going to watch a movie last night."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. She is going to visit her cousins next weekend.\n\nLa opción B es correcta porque sigue perfectamente la regla gramatical para hablar de planes personales o intenciones en el futuro con la estructura to be going to. Su estructura correcta es: sujeto + verbo to be + going to + forma base del verbo. En esta oración se cumple a la perfección: She + is + going to + visit.\n\nLa opción A es incorrecta porque le falta el verbo to be conjugado, es decir, is, antes de going to. La forma correcta sería: I think it is going to be sunny tomorrow.\n\nLa opción C es incorrecta porque la estructura goes to no es válida para formar este tiempo verbal. Lo correcto es utilizar el verbo to be más going to, por lo que debería ser: It is going to rain.\n\nLa opción D es incorrecta porque presenta una contradicción temporal, ya que utiliza una estructura de futuro junto con una expresión de tiempo que indica pasado, last night."
  },
  {
    q: "Choose the correct passive form of the sentence: \"They will publish the results next week\".",
    options: [
      "The results are published next week.",
      "The results were published next week.",
      "The results are being published next week.",
      "The results will be published next week."
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D. The results will be published next week.\n\nPara transformar una oración de voz activa a voz pasiva, la regla gramatical establece que se debe utilizar el verbo to be conjugado en el mismo tiempo verbal que el verbo de la oración activa, seguido del participio pasado del verbo principal.\n\nLa opción D es correcta porque la oración original está en futuro simple. Por lo tanto, en la voz pasiva el verbo to be debe ir en futuro, will be, acompañado del participio pasado del verbo publish, que es published.\n\nLa opción A es incorrecta porque conjuga el verbo to be en presente simple.\n\nLa opción B es incorrecta porque utiliza el pasado simple, lo cual no tiene sentido con la expresión de tiempo futuro next week.\n\nLa opción C es incorrecta porque utiliza la estructura del presente continuo en voz pasiva."
  },
  {
    q: "Choose the correct prepositions of place for this sentence: \"The children are playing ________ the garden ________ the big tree.\"",
    options: [
      "in / under",
      "on / next to",
      "at / near to",
      "on / between"
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. in / under.\n\nLa opción A es correcta porque la preposición in se utiliza para hablar de un lugar que está dentro de un espacio más grande o delimitado, como in the garden. Por su parte, under significa debajo de algo, lo cual encaja perfectamente con la idea de jugar debajo del gran árbol.\n\nLas opciones B y D son incorrectas en su primera parte, ya que on indica una ubicación sobre una superficie. Decir on the garden es incorrecto.\n\nLa opción C es incorrecta porque at se emplea para lugares donde se realiza una actividad específica o para puntos concretos, no para un espacio acotado como un jardín.\n\nLa opción D también es incorrecta en su segunda parte porque between se usa para algo que está en medio de dos elementos, y aquí solo se menciona un objeto, the big tree."
  },
  {
    q: "Choose the correct reported version of the following command: \"Close the door\", she said to me.",
    options: [
      "She said to close the door.",
      "She told me to close the door.",
      "She told me to closing the door.",
      "She said to closed the door."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. She told me to close the door.\n\nPara transformar una orden o mandato de estilo directo a estilo indirecto, se debe utilizar la estructura told + objeto + to + verbo en infinitivo.\n\nLa opción B es correcta porque sigue exactamente esta estructura: She + told + me + to close.\n\nLas opciones A y D son incorrectas porque utilizan said en lugar de told. Para reportar órdenes directas, el verbo introductorio correcto es told.\n\nLa opción D también es incorrecta porque pone el verbo en pasado, closed, después de to.\n\nLa opción C es incorrecta porque después de la partícula to el verbo debe ir en infinitivo, close, y no en gerundio, closing."
  },
  {
    q: "Choose the correct Second Conditional sentence.",
    options: [
      "If I have a million dollars, I buy a big house.",
      "If I had a million dollars, I would buy a big house.",
      "If I has a million dollars, I bought a big house.",
      "If I had a million dollars, I buy a big house."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. If I had a million dollars, I would buy a big house.\n\nLa opción B es correcta porque sigue exactamente la regla gramatical del segundo condicional, que se utiliza para hablar de situaciones imaginarias, irreales o improbables en el presente o futuro. La estructura obligatoria es: If + pasado simple, would + verbo en infinitivo.\n\nLa opción A es incorrecta porque utiliza presente simple en ambas partes, estructura que no corresponde al segundo condicional.\n\nLa opción C es incorrecta porque contiene un error de conjugación, I has, y además utiliza bought en lugar de would buy.\n\nLa opción D es incorrecta porque la segunda parte no utiliza el auxiliar would."
  },
  {
    q: "Choose the correct sentence in the Past Simple tense.",
    options: [
      "We watch a great movie yesterday.",
      "She study for the exam last night.",
      "They played football in the park last week.",
      "He stops at the supermarket on his way home."
    ],
    correct: 2,
    explanation: "La respuesta correcta es la C. They played football in the park last week.\n\nLa opción C es correcta porque sigue la regla del Past Simple para verbos regulares, añadiendo la terminación -ed al verbo play, y además incluye la expresión temporal last week, que sitúa la acción en el pasado.\n\nLa opción A es incorrecta porque mantiene el verbo watch en presente a pesar de usar yesterday.\n\nLa opción B es incorrecta porque study debería transformarse en studied, cambiando la y por i y añadiendo -ed.\n\nLa opción D es incorrecta porque stops está en presente simple, no en pasado."
  },
  {
    q: "Choose the correct sentence in the Present Simple:",
    options: [
      "She go always to the gym.",
      "She goes always to the gym.",
      "She always goes to the gym.",
      "She always go to the gym."
    ],
    correct: 2,
    explanation: "La respuesta correcta es la C. She always goes to the gym.\n\nLa opción C es correcta porque cumple dos reglas fundamentales del Present Simple. En primer lugar, la tercera persona del singular requiere que el verbo go se conjugue como goes. En segundo lugar, el adverbio de frecuencia always debe colocarse delante del verbo principal.\n\nLa opción A es incorrecta porque no conjuga correctamente el verbo y además coloca mal el adverbio.\n\nLa opción B es incorrecta porque, aunque conjuga bien el verbo, sitúa always después del verbo principal.\n\nLa opción D es incorrecta porque no aplica la regla de la tercera persona del singular."
  },
  {
    q: "Choose the correct sentence using the verb To Be in the past tense.",
    options: [
      "They wasn't at home last night.",
      "We was at the cinema.",
      "I was late for the meeting.",
      "She were very tired after work."
    ],
    correct: 2,
    explanation: "La respuesta correcta es la C. I was late for the meeting.\n\nEl verbo to be en pasado tiene dos formas principales: was y were. Según las reglas gramaticales, was se utiliza con I, he, she e it, mientras que were se emplea con you, we y they.\n\nLa opción C es correcta porque empareja adecuadamente el pronombre I con la forma was.\n\nLa opción A es incorrecta porque con they debe usarse were o weren't, no was.\n\nLa opción B es incorrecta porque con we debe utilizarse were.\n\nLa opción D es incorrecta porque con she la forma correcta es was."
  },
  {
    q: "Choose the correct superlative adjective to complete the sentence: \"That was ___________ movie I have ever seen!\"",
    options: [
      "Funnier",
      "the most funny",
      "the funniest",
      "funnier than"
    ],
    correct: 2,
    explanation: "La respuesta correcta es la C. the funniest.\n\nLa opción C es correcta porque sigue la regla para formar el superlativo de un adjetivo terminado en consonante más y, como funny. En este caso, la y cambia por i y se añade -est, precedido por the, formando the funniest.\n\nLa opción B es incorrecta porque the most se utiliza normalmente con adjetivos largos, no con funny.\n\nLas opciones A y D son incorrectas porque funnier es un comparativo, no un superlativo, y se usa para comparar dos elementos, no para expresar el grado máximo."
  },
  {
    q: "Choose the right answer:",
    options: [
      "She be a doctor.",
      "She is a doctor.",
      "She are a doctor.",
      "She am a doctor."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. She is a doctor.\n\nEl verbo to be en presente tiene tres formas: am, is y are. Para la tercera persona del singular, es decir, he, she e it, la forma correcta es is.\n\nLa opción B es correcta porque conjuga adecuadamente el verbo con el sujeto she.\n\nLa opción A es incorrecta porque utiliza el verbo en forma base, be, sin conjugar.\n\nLa opción C es incorrecta porque are se utiliza con you, we y they.\n\nLa opción D es incorrecta porque am se utiliza únicamente con I."
  },
  {
    q: "Choose the right relative pronoun below:",
    options: [
      "That was the year when I started learning English.",
      "That year was the day which I started learning English.",
      "That year was the day who I started learning English.",
      "That year was the day where I started learning English."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. That was the year when I started learning English.\n\nLa opción A es correcta porque, según las reglas de las oraciones de relativo, when se utiliza específicamente para referirse a un tiempo o momento definido, como the year.\n\nLa opción B es incorrecta porque which se emplea para cosas y animales, no para periodos de tiempo. Además, year y day no encajan semánticamente en esa estructura.\n\nLa opción C es incorrecta porque who se utiliza únicamente para personas.\n\nLa opción D es incorrecta porque where se usa para lugares físicos, no para expresiones temporales."
  },
  {
    q: "Choose the WRONG sentence.",
    options: [
      "He hasn't got a pet snake.",
      "We don't have a house at the beach.",
      "Does she have a brother?",
      "I don't have got a motorbike."
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D. I don't have got a motorbike.\n\nLa opción D es la oración incorrecta porque mezcla dos estructuras distintas para expresar posesión. Se puede usar have got, cuya forma negativa es haven't got, o el verbo have con auxiliar, cuya forma negativa es don't have. Mezclar don't con got es un error.\n\nLa opción A utiliza correctamente la negación de have got.\n\nLa opción B emplea correctamente la forma negativa del verbo have con el auxiliar don't.\n\nLa opción C forma la pregunta correctamente con el auxiliar does y el verbo base have."
  },
  {
    q: "Choose the WRONG sentence.",
    options: [
      "I go to the cinema usually.",
      "Sometimes, she watches anime.",
      "He plays tennis very often.",
      "They rarely listen to rock music."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. I go to the cinema usually.\n\nLa opción A es la oración incorrecta porque no sigue la posición general de los adverbios de frecuencia. Normalmente, estos deben colocarse delante del verbo principal. La forma correcta sería: I usually go to the cinema.\n\nLa opción B es correcta porque sometimes puede colocarse al principio de la oración.\n\nLa opción C es correcta porque very often puede aparecer al final.\n\nLa opción D es correcta porque sitúa rarely delante del verbo principal."
  },
  {
    q: "Complete the sentence using the Past Simple and the Past Continuous: \"While my brother __________ TV, the phone __________.\"",
    options: [
      "watched / rang",
      "was watching / rang",
      "watching / ring",
      "was watched / was ringing"
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. was watching / rang.\n\nLa opción B es correcta porque combina adecuadamente el Past Continuous para la acción en progreso y el Past Simple para la acción corta que la interrumpe. Después de while, la acción en desarrollo debe ir en pasado continuo: was watching. La acción breve que interrumpe va en pasado simple: rang.\n\nLa opción A es incorrecta porque utiliza pasado simple en ambas acciones.\n\nLa opción C es incorrecta porque carece del auxiliar necesario y además deja el segundo verbo en presente.\n\nLa opción D es incorrecta porque was watched es una estructura pasiva que no tiene sentido aquí y además no expresa adecuadamente la acción interruptora."
  },
  {
    q: "Complete the sentence using the Present Simple to talk about a future event: \"The plane ________ at 10:00 a.m. tomorrow.\"",
    options: [
      "arrive",
      "arrives",
      "arriving",
      "will arrive"
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. arrives.\n\nLa opción B es correcta porque el Present Simple se utiliza para hablar de horarios fijos, programas oficiales o medios de transporte en el futuro. Además, el sujeto the plane equivale a la tercera persona del singular, por lo que el verbo debe llevar -s.\n\nLa opción A es incorrecta porque omite la -s obligatoria de la tercera persona.\n\nLa opción C es incorrecta porque emplea un gerundio, no una forma de presente simple.\n\nLa opción D es incorrecta porque, aunque expresa futuro, utiliza Future Simple y el enunciado pide Present Simple."
  },
  {
    q: "Complete the sentence with a suitable indefinite pronoun: \"_____________ is knocking at the door\".",
    options: [
      "Anywhere",
      "Somewhere",
      "Someone",
      "Anything"
    ],
    correct: 2,
    explanation: "La respuesta correcta es la C. Someone.\n\nLa opción C es correcta porque someone es un pronombre indefinido que se refiere a una persona y significa alguien. En este contexto, tiene sentido decir que alguien está llamando a la puerta.\n\nLa opción A es incorrecta porque anywhere se refiere a lugares.\n\nLa opción B es incorrecta porque somewhere también se refiere a lugares y no puede ser el sujeto que llama a la puerta.\n\nLa opción D es incorrecta porque anything se refiere a cosas y además suele usarse en negativas e interrogativas."
  },
  {
    q: "Complete the sentence: \"She _________ you as soon as she arrives.\"",
    options: [
      "will called",
      "are calling",
      "called",
      "will call"
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D. will call.\n\nLa opción D es correcta porque la oración expresa una acción futura. Para formar el Future Simple en afirmativa, se utiliza will seguido de la forma base del verbo. Por eso, la estructura correcta es She will call.\n\nLa opción A es incorrecta porque después de will el verbo no puede ir en pasado.\n\nLa opción B es incorrecta porque utiliza are, que no corresponde con she, y además no encaja con la estructura requerida.\n\nLa opción C es incorrecta porque emplea pasado simple, creando una contradicción temporal."
  },
  {
    q: "Complete the sentence: \"She ___________ sushi in her life\"",
    options: [
      "has never eaten",
      "have never eaten",
      "has ever eat",
      "have never ate"
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. has never eaten.\n\nLa opción A es correcta porque la oración se refiere a una experiencia de vida hasta el momento presente, lo que exige Present Perfect Simple. Con la tercera persona del singular, she, se utiliza has, seguido de never y del participio pasado del verbo eat, que es eaten.\n\nLas opciones B y D son incorrectas porque utilizan have en lugar de has con she. Además, la opción D usa ate, que es pasado simple y no participio.\n\nLa opción C es incorrecta porque utiliza ever en lugar de never y deja el verbo en forma base, eat, en lugar del participio eaten."
  },
  {
    q: "Complete the sentence: \"When we were kids, we _________ cartoons every morning\"",
    options: [
      "used to watch",
      "use to watched",
      "was used to watch",
      "using to watch"
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. used to watch.\n\nLa opción A es correcta porque la estructura used to + verbo en infinitivo se emplea para hablar de hábitos repetidos en el pasado que ya no ocurren en el presente. Aquí describe correctamente el hábito de ver dibujos animados cada mañana cuando eran niños.\n\nLa opción B es incorrecta porque combina use to con watched, cuando el verbo principal debe ir en infinitivo.\n\nLa opción C es incorrecta porque añade el verbo to be, lo cual rompe la estructura correcta, y además usa was con we.\n\nLa opción D es incorrecta porque utiliza using, una forma en gerundio incompatible con esta estructura."
  },
  {
    q: "Complete this sentence with a question tag: \"You've been to Japan, ________?\"",
    options: [
      "don't you",
      "didn't you",
      "haven't you",
      "will you"
    ],
    correct: 2,
    explanation: "La respuesta correcta es la C. haven't you.\n\nLa opción C es correcta porque las question tags se forman con el mismo auxiliar de la oración principal y con polaridad opuesta. En la frase You've been to Japan, el auxiliar es have y la oración es afirmativa, por lo que la coletilla debe ser negativa: haven't you.\n\nLa opción A es incorrecta porque don't corresponde al Present Simple, no al Present Perfect.\n\nLa opción B es incorrecta porque didn't se usa con el Past Simple.\n\nLa opción D es incorrecta porque will no corresponde al tiempo verbal de la oración principal."
  },
  {
    q: "Fill in the gap with an appropriate connector: \"I wanted to go to the party. __________, I had to finish my homework first\".",
    options: [
      "For instance",
      "Because",
      "However",
      "Moreover"
    ],
    correct: 2,
    explanation: "La respuesta correcta es la C. However.\n\nLa opción C es correcta porque however es un conector de contraste que se utiliza para unir dos ideas opuestas o contradictorias. En este caso, contrasta el deseo de ir a la fiesta con el obstáculo de tener que terminar la tarea primero. Además, however encaja perfectamente con la puntuación de la oración, ya que conecta dos oraciones independientes.\n\nLa opción A es incorrecta porque for instance se utiliza para dar ejemplos, no para contrastar ideas.\n\nLa opción B es incorrecta porque because expresa causa, y aquí no se está indicando la razón del deseo de ir a la fiesta.\n\nLa opción D es incorrecta porque moreover es un conector de adición, usado para añadir información complementaria, no para introducir una oposición."
  },
  {
    q: "Fill in the gap with the correct comparative form of the adjective \"bad\": \"The weather today is _________ than it was yesterday\".",
    options: [
      "badder",
      "worse",
      "more bad",
      "baddest"
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. worse.\n\nLa opción B es correcta porque bad es un adjetivo irregular. Según las reglas gramaticales, su forma comparativa es worse y su forma superlativa es worst. Además, la presencia de than indica claramente que necesitamos un comparativo.\n\nLa opción A es incorrecta porque no se forma el comparativo de bad añadiendo -er.\n\nLa opción C es incorrecta porque more se usa con adjetivos largos regulares, no con adjetivos irregulares como bad.\n\nLa opción D es incorrecta porque intenta formar un superlativo y, además, lo hace de forma errónea."
  },
  {
    q: "Find the correct sentence:",
    options: [
      "There is some apples on the table.",
      "Are there any apples on the table?",
      "There isn't some milk in the fridge.",
      "Is there some oranges in the box?"
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. Are there any apples on the table?\n\nLa opción B es correcta porque utiliza correctamente la estructura are there para preguntar por la existencia de un sustantivo en plural, apples, y además emplea any, que es el cuantificador adecuado para preguntas generales.\n\nLa opción A es incorrecta porque mezcla there is, que es singular, con apples, que es plural.\n\nLa opción C es incorrecta porque en oraciones negativas debe usarse any, no some.\n\nLa opción D es incorrecta porque utiliza la forma singular is there con un sustantivo plural, oranges, y además usa some en una pregunta general."
  },
  {
    q: "Find the incorrect question.",
    options: [
      "Why do you study in the library?",
      "When she takes her last exam?",
      "Who is your brother?",
      "Where does she live?"
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. When she takes her last exam?\n\nLa opción B es la pregunta incorrecta porque le falta el verbo auxiliar obligatorio. En preguntas con partículas interrogativas en Present Simple, la estructura correcta es: Wh-word + auxiliar + sujeto + verbo principal. En este caso, con she, debería ser: When does she take her last exam?\n\nLa opción A es correcta porque utiliza adecuadamente el auxiliar do.\n\nLa opción C es correcta porque con el verbo to be no se necesita auxiliar extra.\n\nLa opción D es correcta porque utiliza correctamente el auxiliar does con la tercera persona del singular."
  },
  {
    q: "Find the INCORRECT sentence.",
    options: [
      "There are many papers on the table.",
      "Are there any papers on the table?",
      "There aren't no papers on the table.",
      "There aren't any papers on the table."
    ],
    correct: 2,
    explanation: "La respuesta correcta es la C. There aren't no papers on the table.\n\nLa opción C es la oración incorrecta porque comete un error de doble negación. En inglés, si el verbo ya está en negativo, como aren't, debe utilizarse any y no no. La forma correcta sería There aren't any papers on the table o There are no papers on the table.\n\nLa opción A es correcta porque emplea adecuadamente there are con un sustantivo plural y el cuantificador many.\n\nLa opción B es correcta porque utiliza la estructura interrogativa are there con any.\n\nLa opción D es correcta porque combina correctamente la forma negativa del verbo con el cuantificador any."
  },
  {
    q: "Identify the sentence that correctly uses the imperative form.",
    options: [
      "You must to close the door.",
      "Please, close the door!",
      "She is closing the door.",
      "You should closing the door."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. Please, close the door!\n\nLa opción B es correcta porque el imperativo se forma con el verbo en su forma base, sin sujeto explícito, ya que este se sobreentiende. Además, se puede añadir please para hacer la petición más cortés.\n\nLa opción A es incorrecta porque utiliza el modal must y además añade erróneamente to.\n\nLa opción C es incorrecta porque está en Present Continuous y describe una acción, no una orden.\n\nLa opción D es incorrecta porque usa should, que expresa consejo, y además combina mal la estructura con closing."
  },
  {
    q: "Pick the correct preposition of movement to complete the sentence: \"She walked _________the bridge to get to the other side.\"",
    options: [
      "Off",
      "into",
      "through",
      "across"
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D. across.\n\nLa opción D es correcta porque across significa al otro lado de y expresa movimiento de un lado a otro sobre una superficie, como un puente. La frase to get to the other side confirma precisamente esa idea.\n\nLa opción A es incorrecta porque off implica caerse o bajar de algo.\n\nLa opción B es incorrecta porque into significa dentro de, y no encaja con la idea de cruzar un puente.\n\nLa opción C es incorrecta porque through se usa normalmente para atravesar espacios cerrados o con volumen, como un túnel."
  },
  {
    q: "Transform the words of this sentence into a question: She / like / travel / around the world / ?",
    options: [
      "Does she like travelling around the world?",
      "Do she like travelling around the world?",
      "Does she likes travelling around the world?",
      "Does she like travel around the world?"
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. Does she like travelling around the world?\n\nLa opción A es correcta porque en preguntas de Present Simple con la tercera persona del singular se utiliza does y el verbo principal permanece en forma base. Además, después de like puede usarse el verbo en gerundio, travelling.\n\nLa opción B es incorrecta porque con she debe usarse does, no do.\n\nLa opción C es incorrecta porque, si ya aparece does, el verbo principal no puede llevar -s.\n\nLa opción D es incorrecta porque después de like no corresponde usar travel solo; debe ir como travelling o to travel."
  },
  {
    q: "What is the most appropriate connector for adding information?",
    options: [
      "Although",
      "Besides",
      "Instead",
      "Therefore"
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. Besides.\n\nLa opción B es correcta porque besides es un conector de adición. Se utiliza para añadir información extra a una idea o conversación.\n\nLa opción A es incorrecta porque although es un conector de contraste.\n\nLa opción C es incorrecta porque instead indica sustitución o alternativa.\n\nLa opción D es incorrecta porque therefore es un conector de causa y efecto."
  },
  {
    q: "Which gerund form is correct?",
    options: [
      "Crying",
      "Runing",
      "Makeing",
      "Swiming"
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. Crying.\n\nLa opción A es correcta porque sigue la norma general para formar el gerundio: añadir -ing a la forma base del verbo. Los verbos terminados en y, como cry, no cambian su estructura.\n\nLa opción B es incorrecta porque run debe duplicar la consonante final: running.\n\nLa opción C es incorrecta porque make pierde la e antes de añadir -ing: making.\n\nLa opción D es incorrecta porque swim también duplica la consonante final: swimming."
  },
  {
    q: "Which is the right adjective?",
    options: [
      "I was very frightened after watching that horror film.",
      "I was very frightening after watching that horror film.",
      "I was very frighten after watching that horror film.",
      "I was very frightful after watching that horror film."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. I was very frightened after watching that horror film.\n\nLa opción A es correcta porque los adjetivos terminados en -ed se utilizan para describir cómo se siente una persona. En este caso, el hablante expresa su sentimiento después de ver la película.\n\nLa opción B es incorrecta porque frightening describe la causa del miedo, no el sentimiento de la persona.\n\nLa opción C es incorrecta porque frighten es un verbo, no un adjetivo.\n\nLa opción D es incorrecta porque frightful significa espantoso o terrible, pero no describe el estado emocional de la persona."
  },
  {
    q: "Which of the following is NOT a use of the Present Continuous?",
    options: [
      "To describe actions happening at the moment of speaking.",
      "To express temporary actions.",
      "To talk about future arrangements or plans.",
      "To talk about habits and routines."
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D. To talk about habits and routines.\n\nLa opción D es el uso incorrecto del Present Continuous, ya que para hablar de hábitos y rutinas se utiliza el Present Simple.\n\nLa opción A es correcta porque el Present Continuous sirve para acciones que están ocurriendo en el momento de hablar.\n\nLa opción B es correcta porque también se usa para acciones o situaciones temporales.\n\nLa opción C es correcta porque puede emplearse para planes o acuerdos futuros ya fijados."
  },
  {
    q: "Which of these indefinite pronouns refer to people?",
    options: [
      "Something",
      "Anywhere",
      "Nobody",
      "Everything"
    ],
    correct: 2,
    explanation: "La respuesta correcta es la C. Nobody.\n\nLa opción C es correcta porque nobody es un pronombre indefinido que se refiere específicamente a personas.\n\nLa opción A es incorrecta porque something se refiere a cosas.\n\nLa opción B es incorrecta porque anywhere se refiere a lugares.\n\nLa opción D es incorrecta porque everything también se refiere a cosas."
  },
  {
    q: "Which of these words is a possessive pronoun?",
    options: [
      "Me",
      "She",
      "Their",
      "Theirs"
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D. Theirs.\n\nLa opción D es correcta porque theirs es un pronombre posesivo. Se utiliza para indicar posesión sustituyendo a un sustantivo ya mencionado y evitando su repetición.\n\nLa opción A es incorrecta porque me es un pronombre objeto.\n\nLa opción B es incorrecta porque she es un pronombre sujeto.\n\nLa opción C es incorrecta porque their es un adjetivo posesivo y debe ir delante de un sustantivo."
  },
  {
    q: "Which quantifier is used with countable nouns?",
    options: [
      "Much",
      "Little",
      "Many",
      "A little"
    ],
    correct: 2,
    explanation: "La respuesta correcta es la C. Many.\n\nLa opción C es correcta porque many se utiliza específicamente con sustantivos contables para indicar una cantidad elevada.\n\nLa opción A es incorrecta porque much se usa con sustantivos incontables.\n\nLa opción B es incorrecta porque little también se usa con incontables.\n\nLa opción D es incorrecta porque a little se utiliza igualmente con sustantivos incontables."
  },
  {
    q: "Which quantifier would you use for a sufficient amount of something?",
    options: [
      "The bag is too heavy.",
      "The coffee has too much sugar.",
      "There are too many chairs in this classroom.",
      "We don't have enough time to be on time."
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D. We don't have enough time to be on time.\n\nLa opción D es correcta porque enough + sustantivo se utiliza para expresar una cantidad suficiente de algo. En este caso, enough time indica la cantidad necesaria o suficiente de tiempo.\n\nLa opción A es incorrecta porque too heavy expresa exceso respecto a un adjetivo.\n\nLa opción B es incorrecta porque too much se usa para cantidades excesivas con incontables.\n\nLa opción C es incorrecta porque too many se usa para cantidades excesivas con contables."
  },
  {
    q: "Which sentence correctly uses a stative verb?",
    options: [
      "He is wanting ice cream.",
      "I remember your face.",
      "That car is belonging to me.",
      "You are liking football."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. I remember your face.\n\nLa opción B es correcta porque remember es un verbo estático y está correctamente utilizado en Present Simple. Los verbos estáticos describen estados, emociones, pensamientos o posesión, y normalmente no se usan en tiempos continuos.\n\nLa opción A es incorrecta porque want es un verbo estático y no debe usarse como is wanting.\n\nLa opción C es incorrecta porque belong tampoco admite forma continua.\n\nLa opción D es incorrecta porque like es un verbo estático y no debe aparecer como are liking."
  },
  {
    q: "Which sentence is an example of the First Conditional?",
    options: [
      "If it rains, the ground gets well.",
      "If you study, you will pass the exam.",
      "If she had a car, she would drive to work.",
      "She will go to the party if you invites her."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. If you study, you will pass the exam.\n\nLa opción B es correcta porque sigue la estructura del First Conditional: if + presente simple, will + verbo en infinitivo. Este condicional se utiliza para hablar de situaciones reales y posibles en el futuro.\n\nLa opción A es incorrecta porque corresponde al Zero Conditional, con ambos verbos en presente simple.\n\nLa opción C es incorrecta porque es un ejemplo del Second Conditional.\n\nLa opción D es incorrecta porque, aunque intenta formar un First Conditional, comete un error con la forma you invites, que debería ser you invite."
  },
  {
    q: "Which sentence is correct?",
    options: [
      "There are too many people in the room. We need more space.",
      "There are too much people in the room. We need more space.",
      "There are too enough people in the room. We need more space.",
      "There are very people in the room. We need more space."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. There are too many people in the room. We need more space.\n\nLa opción A es correcta porque people funciona como un sustantivo contable en plural, y para expresar una cantidad excesiva con sustantivos contables se utiliza too many.\n\nLa opción B es incorrecta porque too much se utiliza con sustantivos incontables.\n\nLa opción C es incorrecta porque mezcla too con enough, estructuras incompatibles en este contexto.\n\nLa opción D es incorrecta porque very no funciona como cuantificador para sustantivos."
  },
  {
    q: "Which type of speech uses quotation marks (\"\")?",
    options: [
      "Reported speech",
      "Direct speech",
      "Indirect speech",
      "All answers are correct"
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. Direct speech.\n\nLa opción B es correcta porque el direct speech se utiliza para reproducir las palabras literales y exactas de una persona, lo cual exige el uso de comillas.\n\nLas opciones A y C son incorrectas porque reported speech e indirect speech se refieren al estilo indirecto, que no utiliza comillas.\n\nLa opción D es incorrecta porque no todas las respuestas son correctas; el uso de comillas es exclusivo del estilo directo."
  }
]
        },

        unidad1: {
          name: "Unidad 1: Living in the present",
          questions: [
            {
              q: "Choose the correct sentence in the Present Simple.",
              options: [
                "She go always to the gym.",
                "She goes always to the gym.",
                "She always goes to the gym.",
                "She always go to the gym."
              ],
              correct: 2,
              explanation: "La respuesta correcta es: She always goes to the gym. El adverbio de frecuencia debe ir antes del verbo principal, y en tercera persona singular el verbo debe terminar en -s."
            },
            {
              q: "Choose the right answer.",
              options: [
                "She be a doctor.",
                "She is a doctor.",
                "She are a doctor.",
                "She am a doctor."
              ],
              correct: 1,
              explanation: "La respuesta correcta es: She is a doctor. El verbo 'to be' en tercera persona singular se conjuga como 'is'."
            },
            {
              q: "Choose the right answer.",
              options: [
                "I have not got a pet.",
                "I haven't got a pet",
                "I don't have a pet.",
                "All the above are correct."
              ],
              correct: 3,
              explanation: "La respuesta correcta es: All the above are correct. Las tres formas son válidas para expresar la negación con 'have/have got'."
            },
            {
              q: "In which of the following sentences is the adverb of frequency correctly placed?",
              options: [
                "They never are late for work.",
                "They are late never for work.",
                "They are never late for work.",
                "They are late for work never."
              ],
              correct: 2,
              explanation: "La respuesta correcta es: They are never late for work. Con el verbo 'to be', el adverbio de frecuencia va después del verbo."
            },
            {
              q: "Which gerund form is correct?",
              options: [
                "Crying",
                "Runing",
                "Makeing",
                "Swiming"
              ],
              correct: 0,
              explanation: "La respuesta correcta es: Crying. Es la única forma correcta. 'Running' tiene doble consonante, 'making' no usa 'e', y 'swimming' tiene doble consonante pero está mal escrito aquí como 'swiming'."
            },
            {
              q: "Which of the following is NOT a use of the Present Continuous?",
              options: [
                "To describe actions happening at the moment of speaking.",
                "To express temporary actions.",
                "To talk about future arrangements or plans.",
                "To talk about habits and routines."
              ],
              correct: 3,
              explanation: "La respuesta correcta es: To talk about habits and routines. El Present Continuous no se usa para hablar de hábitos y rutinas; para eso se usa el Present Simple."
            },
            {
              q: "Which of the following sentences correctly uses a stative verb?",
              options: [
                "She is knowing the answer",
                "I remember your name",
                "They are believing in ghosts.",
                "I'm wanting pizza"
              ],
              correct: 1,
              explanation: "La respuesta correcta es: I remember your name. Los verbos estativos (como 'remember') no se pueden usar en Present Continuous; deben usarse en Present Simple."
            },
            {
              q: "Which of the following sentences is in the Present Continuous?",
              options: [
                "He studies for his exam.",
                "He study for his exam.",
                "He is studying for his exam.",
                "He studying for his exam."
              ],
              correct: 2,
              explanation: "La respuesta correcta es: He is studying for his exam. El Present Continuous se forma con el auxiliar 'to be' + gerundio (-ing)."
            },
            {
              q: "Which of the following statements about the verb 'to have got' is correct?",
              options: [
                "It is commonly used in British English.",
                "It is only used in the present tense.",
                "For the other verb tenses we use the verb 'to have'.",
                "All the above are correct."
              ],
              correct: 3,
              explanation: "La respuesta correcta es: All the above are correct. 'Have got' es común en inglés británico, solo se usa en presente, y para otros tiempos se usa 'have'."
            },
            {
              q: "Which sentence correctly follows the spelling rules for third-person singular verbs in the Present Simple?",
              options: [
                "She watches TV in the evening.",
                "She go to school early.",
                "He study at the library.",
                "He fix his car every Sunday."
              ],
              correct: 0,
              explanation: "La respuesta correcta es: She watches TV in the evening. Cuando la tercera persona singular termina en una sílaba tónica con consonante-vocal-consonante, se duplica la consonante final. En este caso, 'watch' se convierte en 'watches'."
            }
          ]
        },

        unidad2: {
          name: "Unidad 2: What do you like?",
          questions: [
            {
              q: "Choose the correct sentence to express your preference:",
              options: [
                "I like pizza",
                "I liking pizza",
                "I am like pizza",
                "I likes pizza"
              ],
              correct: 0,
              explanation: "La respuesta correcta es: I like pizza. El verbo 'like' en primera persona singular no lleva 's' y se usa en forma simple para expresar preferencias."
            },
            {
              q: "Choose the correct sentence with some/any/no:",
              options: [
                "There isn't no milk in the fridge.",
                "There is no milk in the fridge.",
                "There is any food left.",
                "I don't have some pencils."
              ],
              correct: 1,
              explanation: "La respuesta correcta es: There is no milk in the fridge. 'No' se usa en oraciones afirmativas, mientras que 'any' en negativas y 'some' en positivas."
            },
            {
              q: "Choose the correct wh-question.",
              options: [
                "Where are you going?",
                "Where you are going?",
                "Are you where going?",
                "Are where going you?"
              ],
              correct: 0,
              explanation: "La respuesta correcta es: Where are you going? En las preguntas con wh-words, el orden es: wh-word + verbo auxiliar + sujeto + verbo principal."
            },
            {
              q: "Choose the sentence with the correct order of events using these connectors: \"first,\" \"then,\" and \"however\"",
              options: [
                "First, we went to the store. Then, we bought some groceries. However, we forgot the milk.",
                "Then, we forgot the milk. First, we went to the store. However, we bought some groceries.",
                "However, we went to the store first. Then, we bought some groceries.",
                "Then, we went to the store first. However, we forgot the milk."
              ],
              correct: 0,
              explanation: "La respuesta correcta es: First, we went to the store. Then, we bought some groceries. However, we forgot the milk. Los conectores deben seguir el orden lógico de los eventos."
            },
            {
              q: "Complete the sentence I have a meeting ____ Monday morning.",
              options: [
                "In",
                "At",
                "On",
                "By"
              ],
              correct: 2,
              explanation: "La respuesta correcta es: On. Se usa 'on' con días de la semana y fechas específicas (on Monday, on Friday, etc.)."
            },
            {
              q: "Find the CORRECT sentence.",
              options: [
                "There is some apples on the table.",
                "Are there any apples on the table?",
                "There isn´t some milk in the fridge",
                "Is there some oranges in the box?"
              ],
              correct: 1,
              explanation: "La respuesta correcta es: Are there any apples on the table? Es la única oración gramaticalmente correcta según las reglas de 'some/any'."
            },
            {
              q: "Find the INCORRECT question.",
              options: [
                "Why do you study in the library?",
                "When she takes her last exam?",
                "Who is your brother?",
                "Where does he live?"
              ],
              correct: 1,
              explanation: "La respuesta correcta es: When she takes her last exam? Debería ser: When does she take her last exam? (falta el auxiliar 'does' con la tercera persona singular)."
            },
            {
              q: "What is the correct question to express quantity?",
              options: [
                "How apples do you buy in the supermarket?",
                "How much apples do you buy in the supermarket?",
                "How many apples do you buy in the supermarket?",
                "How often apples do you buy in the supermarket?"
              ],
              correct: 2,
              explanation: "La respuesta correcta es: How many apples do you buy in the supermarket? Se usa 'how many' para sustantivos contables."
            },
            {
              q: "What is the most appropriate connector for adding information?",
              options: [
                "Although",
                "Besides",
                "Instead",
                "Therefore"
              ],
              correct: 1,
              explanation: "La respuesta correcta es: Besides. 'Besides' es un conector que añade información adicional, mientras que 'although' indica contraste, 'instead' indica alternativa y 'therefore' indica consecuencia."
            },
            {
              q: "Which of these words is a possessive pronoun?",
              options: [
                "Me",
                "She",
                "Their",
                "Theirs"
              ],
              correct: 3,
              explanation: "La respuesta correcta es: Theirs. Los pronombres posesivos son: mine, yours, his, hers, ours, theirs. 'Their' es un determinante posesivo, no un pronombre."
            }
          ]
        },

        unidad3: {
      name: "Unidad 3: Exploring the past",
      questions: [
        {
          q: "Choose the correct preposition of place for this sentence: \"The cat is ______ the sofa.\"",
          options: [
            "On",
            "Between",
            "At",
            "next"
          ],
          correct: 0,
          explanation: "La respuesta correcta es: On. Se usa 'on' para indicar que algo está sobre una superficie."
        },
        {
          q: "Choose the correct question tag for this sentence: \"Let's go for a walk, __________?\"",
          options: [
            "did we",
            "shall we",
            "don't we",
            "haven't we"
          ],
          correct: 1,
          explanation: "La respuesta correcta es: shall we. Cuando se usa 'let's', el question tag es 'shall we'."
        },
        {
          q: "Choose the correct question tag. \"She didn't call you, ______?\"",
          options: [
            "did she",
            "will she",
            "does she",
            "has she"
          ],
          correct: 0,
          explanation: "La respuesta correcta es: did she. El verbo principal está en pasado (didn't), así que el question tag también debe estar en pasado."
        },
        {
          q: "Choose the correct sentence in the Past Simple tense.",
          options: [
            "We watch a great movie yesterday.",
            "She study for the exam last night.",
            "They played football in the park last week.",
            "He stops at the supermarket on his way home."
          ],
          correct: 2,
          explanation: "La respuesta correcta es: They played football in the park last week. Es la única oración correctamente conjugada en Past Simple."
        },
        {
          q: "Choose the correct sentence in the Past Simple tense.",
          options: [
            "She buyed a new dress last weekend.",
            "We ate lunch at 2 p.m. yesterday.",
            "He has seen that film before.",
            "They gived me a present for my birthday."
          ],
          correct: 1,
          explanation: "La respuesta correcta es: We ate lunch at 2 p.m. yesterday. Es la única oración con Past Simple correctamente formada."
        },
        {
          q: "Choose the correct sentence using the verb To Be in the past tense.",
          options: [
            "They wasn't at home last night.",
            "We was at the cinema.",
            "I was late for the meeting.",
            "She were very tired after work."
          ],
          correct: 2,
          explanation: "La respuesta correcta es: I was late for the meeting. Con el pronombre 'I', el verbo 'to be' en pasado es 'was'."
        },
        {
          q: "Choose the sentence that is NOT correct in the Past Continuous tense.",
          options: [
            "While I was walking home, I saw an accident.",
            "He was cooking when I called him.",
            "We were playing soccer at 6 p.m. yesterday.",
            "She were reading a book when I arrived."
          ],
          correct: 3,
          explanation: "La respuesta correcta es: She were reading a book when I arrived. Debería ser 'She was reading' (el pronombre 'she' requiere 'was', no 'were')."
        },
        {
          q: "Complete the sentence in the Present Perfect Simple tense: \"She __________ London several times.\"",
          options: [
            "have visit",
            "has visited",
            "have visited",
            "has visit"
          ],
          correct: 1,
          explanation: "La respuesta correcta es: has visited. Con la tercera persona singular ('she') se usa 'has' + verbo en participio pasado."
        },
        {
          q: "Complete the sentences using the Present Perfect and Past Simple tenses: \"She __________ Lilly yesterday, but she __________ her today.\"",
          options: [
            "seed / haven't seen",
            "has seen / saw",
            "saw / hasn't seen",
            "sees / hasn't seen"
          ],
          correct: 2,
          explanation: "La respuesta correcta es: saw / hasn't seen. 'Saw' (Past Simple) va con 'yesterday' y 'hasn't seen' (Present Perfect) va con 'today'."
        },
        {
          q: "Complete this sentence: \"When we were kids, we ______ cartoons every morning.\"",
          options: [
            "used to watch",
            "use to watched",
            "was used to watch",
            "using to watch"
          ],
          correct: 0,
          explanation: "La respuesta correcta es: used to watch. La estructura 'used to + verbo' se usa para expresar acciones habituales en el pasado."
        }
      ]
    },

    unidad4: {
      name: "Unidad 4: What's next?",
      questions: [
        {
          q: "Choose the correct form of the future simple: She _________you as soon as she arrives.",
          options: [
            "will called",
            "is calling",
            "calls",
            "will call"
          ],
          correct: 3,
          explanation: "El futuro simple se forma utilizando 'will' seguido de la forma base del verbo. Por lo tanto, 'will call' es la única opción correcta."
        },
        {
          q: "Choose the correct imperative sentence:",
          options: [
            "You must to turn left.",
            "Stop talking and listen carefully.",
            "You turning left now.",
            "Turns left quickly!"
          ],
          correct: 1,
          explanation: "El imperativo se forma con la forma base del verbo sin la partícula 'to' y sin sujeto explícito. 'Stop talking and listen carefully' es la única que cumple esta regla."
        },
        {
          q: "Choose the correct sentence using the future perfect tense:",
          options: [
            "I will have finished my homework before 6 PM.",
            "I finish my homework before 6 PM.",
            "I will finish my homework before 6 PM.",
            "I am finishing my homework before 6 PM."
          ],
          correct: 0,
          explanation: "La estructura correcta para el futuro perfecto es: Sujeto + will have + participio pasado. Se usa para hablar de una acción que estará terminada antes de un momento específico en el futuro."
        },
        {
          q: "Choose the correct superlative adjective to complete the sentence: That was ___________ movie I have ever seen!",
          options: [
            "Funnier",
            "the most funny",
            "the funniest",
            "funnier tan"
          ],
          correct: 2,
          explanation: "Para formar el superlativo de 'funny' (palabra de dos sílabas que termina en 'y'), se cambia la 'y' por 'i', se añade '-est' y se coloca 'the' delante. La forma correcta es 'the funniest'."
        },
        {
          q: "Complete the sentence with the correct comparative adjective: This hotel is __________ than the one we stayed in last year.",
          options: [
            "more expensive",
            "most expensive",
            "expensiver",
            "the more expensive"
          ],
          correct: 0,
          explanation: "Para adjetivos largos de dos o más sílabas (como 'expensive'), se debe añadir 'more' antes del adjetivo. Por lo tanto, 'more expensive' es la forma comparativa correcta."
        },
        {
          q: "Fill in the gap with the correct option to express purpose. This tool is useful ________ cutting paper.",
          options: [
            "In",
            "to",
            "for",
            "By"
          ],
          correct: 2,
          explanation: "Para expresar el propósito general o la función de un objeto cuando le sigue un verbo en gerundio (terminado en -ing), se debe utilizar 'for'. La estructura es: 'for + gerundio'."
        },
        {
          q: "Pick the correct preposition of movement to complete the sentence: She walked _________the bridge to get to the other side.",
          options: [
            "Off",
            "into",
            "through",
            "Across"
          ],
          correct: 3,
          explanation: "La preposición de movimiento 'across' significa ir 'al otro lado de' e indica un movimiento hacia el lado opuesto. Es la preposición correcta para cruzar un puente."
        },
        {
          q: "Select the correct sentence using the present simple for scheduled events:",
          options: [
            "The train leaves at 8 AM.",
            "The train is leaving at 8 AM.",
            "The train will leave at 8 AM.",
            "The train going to leave at 8 AM"
          ],
          correct: 0,
          explanation: "Para hablar de eventos programados en el futuro que siguen horarios fijos (como el transporte público), se debe emplear el presente simple. 'The train leaves at 8 AM' es la forma correcta."
        },
        {
          q: "Use the correct verb form to complete this sentence: I like_____________ my bills online",
          options: [
            "paying",
            "payed",
            "pay",
            "Pays"
          ],
          correct: 0,
          explanation: "Después del verbo 'like', se debe usar el gerundio (verbo terminado en '-ing'). Por lo tanto, 'paying' es la forma correcta."
        },
        {
          q: "Which of these is an irregular adjective?",
          options: [
            "Taller",
            "better",
            "happier",
            "Slower"
          ],
          correct: 1,
          explanation: "'Better' es la forma comparativa del adjetivo irregular 'good', que no sigue las reglas ortográficas habituales. Los demás son adjetivos regulares que simplemente añaden '-er' o '-ier'."
        }
      ]
    },

    unidad5: {
      name: "Unidad 5: What would you do if?",
      questions: [
        {
          q: "Choose the correct relative pronoun:",
          options: [
            "She has a friend which works in a hospital.",
            "She has a friend who works in a hospital.",
            "She has a friend where works in a hospital.",
            "She has a friend whose works in a hospital."
          ],
          correct: 1,
          explanation: "Según las reglas de las oraciones de relativo, el pronombre 'who' se utiliza exclusivamente para referirse a personas. Como 'friend' (amigo/a) es una persona, 'who' es el único pronombre relativo adecuado en este caso."
        },
        {
          q: "Choose the correct Second conditional sentence:",
          options: [
            "If I have a million dollars, I buy a big house.",
            "If I had a million dollars, I would buy a big house.",
            "If I has a million dollars, I bought a big house.",
            "If I had a million dollars, I buy a big house."
          ],
          correct: 1,
          explanation: "La estructura gramatical del Segundo Condicional (Second Conditional) se forma usando If + sujeto + past simple, would + verbo. Se usa para describir situaciones imaginarias o improbables. 'Had' es el pasado simple de 'have', y se acompaña correctamente de 'would buy'."
        },
        {
          q: "Choose the right answer below:",
          options: [
            "I can't buy this jacket because I don't have too much money.",
            "I can't buy this jacket because I don't have too many money.",
            "I can't buy this jacket because I don't have very much money.",
            "I can't buy this jacket because I don't have too money."
          ],
          correct: 0,
          explanation: "En inglés, 'too much' se utiliza con sustantivos incontables (uncountable nouns). Como 'money' (dinero) es un sustantivo incontable, 'too much' es la única forma gramaticalmente correcta. ('too many' se usaría solo para sustantivos contables en plural)."
        },
        {
          q: "Complete the sentence with the correct demonstrative:",
          options: [
            "This book on the table is mine.",
            "These book on the table is mine.",
            "Those book on the table is mine.",
            "Them book on the table is mine."
          ],
          correct: 0,
          explanation: "Los demostrativos deben concordar en número con el sustantivo al que acompañan. 'This' se utiliza para indicar objetos singulares. Puesto que 'book' está en singular, no se pueden usar 'these' ni 'those', ya que ambos se usan con plurales."
        },
        {
          q: "Find below the right relative pronoun:",
          options: [
            "I will never forget the day who I met my best friend.",
            "I will never forget the day which I met my best friend.",
            "I will never forget the day when I met my best friend.",
            "I will never forget the day where I met my best friend."
          ],
          correct: 2,
          explanation: "De acuerdo con las reglas de los pronombres relativos, 'when' se utiliza específicamente para referirse al tiempo o a un momento definido (en este caso, 'the day' o 'el día')."
        },
        {
          q: "Choose the correct sentence using 'too' and 'enough':",
          options: [
            "The dress is enough small for me.",
            "The dress is too small for me.",
            "The dress is small too for me.",
            "The dress is small enough for me."
          ],
          correct: 1,
          explanation: "Se utiliza la estructura 'too + adjetivo' (en este caso, 'too small') para indicar que algo es excesivo o supone un problema. La opción D sería correcta para expresar 'small enough', pero la respuesta más clara es 'too small'."
        },
        {
          q: "Choose the correct Third Conditional sentence:",
          options: [
            "If we had left earlier, we would have missed the flight.",
            "If we had left earlier, we wouldn't have missed the flight.",
            "If we left earlier, we wouldn't have missed the flight.",
            "If we would have left earlier, we wouldn't have missed the flight."
          ],
          correct: 1,
          explanation: "La estructura correcta del Tercer Condicional (Third Conditional) se forma con If + past perfect simple, would have + past participle. La opción B es la única que sigue esta regla al usar 'had left' (pasado perfecto) y 'wouldn't have missed' (would have + participio pasado) para hablar de una situación imaginaria en el pasado."
        },
        {
          q: "Choose the correct use of 'too many':",
          options: [
            "There are too many people in the room. We need more space.",
            "There are too much people in the room. We need more space.",
            "There are too people in the room. We need more space.",
            "There are many too people in the room. We need more space."
          ],
          correct: 0,
          explanation: "Para expresar una cantidad excesiva con sustantivos contables en plural (como es el caso de 'people'), se debe utilizar el cuantificador 'too many'. La opción B es incorrecta porque 'too much' se utiliza exclusivamente con sustantivos incontables."
        },
        {
          q: "Choose the correct sentence with -ed and -ing adjectives:",
          options: [
            "I was very frightened after watching that horror film.",
            "I was very frightening after watching that horror film.",
            "I was very frightened while watching that horror film.",
            "I am very frightened when watching that horror film."
          ],
          correct: 0,
          explanation: "Los adjetivos terminados en '-ed' se utilizan para describir cómo se siente una persona internamente (en este caso, asustada tras ver la película). Los adjetivos que terminan en '-ing' se usan para describir la cosa o situación externa que causa ese sentimiento. Por lo tanto, para referirse a la emoción del sujeto 'I', lo correcto es 'frightened'."
        },
        {
          q: "Choose the correct sentence using 'whose':",
          options: [
            "My grandparents, whose house is in the town, love gardening.",
            "My grandparents, that house is in the countryside, love gardening.",
            "My grandparents, whose house is in the countryside, love gardening.",
            "My grandparents, where house is in the countryside, love gardening."
          ],
          correct: 2,
          explanation: "El pronombre relativo 'whose' se emplea para indicar posesión, tanto para personas como para cosas (en este caso, se refiere a la casa que pertenece a los abuelos). Al tratarse de una oración de relativo explicativa (non-defining relative clause), esta información extra va correctamente enmarcada entre comas."
        }
      ]
    },

        unidad6: {
          name: "Unidad 6: Work smarter",
          questions: [
            {
              q: "Choose the correct passive form of the active sentence: \"The manager wrote the email\".",
              options: [
                "The email writes the manager.",
                "The email was written by the manager.",
                "The email is wrote by the manager.",
                "The email was writing by the manager."
              ],
              correct: 1,
              explanation: "Para formar la voz pasiva, el objeto de la oración activa ('the email') pasa a ser el sujeto. El verbo 'to be' debe ir en el mismo tiempo que el verbo principal activo (pasado simple: 'was'), seguido del participio pasado del verbo principal ('written'), y finalmente el agente introducido por la preposición 'by' ('by the manager')."
            },
            {
              q: "Choose the correct reported speech for the sentence: Sarah said: \"I called Mark yesterday\".",
              options: [
                "Sarah said that she had called Mark the previous day.",
                "Sarah said that she calls Mark yesterday.",
                "Sarah said that Mark called her yesterday.",
                "Sarah said that she was calling Mark the previous day."
              ],
              correct: 0,
              explanation: "Al pasar al estilo indirecto (Reported Speech) con un verbo introductorio en pasado ('said'), se aplica el backshift. El pasado simple ('called') cambia a pasado perfecto ('had called'). Además, las expresiones de tiempo también cambian; 'yesterday' se convierte en 'the previous day' o 'the day before'."
            },
            {
              q: "Choose the correct sentence using \"much\":",
              options: [
                "There are much people at the event.",
                "There is much information online.",
                "I have much friends on social media.",
                "Much companies use digital tools."
              ],
              correct: 1,
              explanation: "La palabra 'much' se utiliza para indicar una cantidad grande, pero exclusivamente con sustantivos incontables. 'Information' es incontable, mientras que 'people', 'friends' y 'companies' son contables y deberían usar 'many'."
            },
            {
              q: "The agent in the passive voice uses the preposition:",
              options: [
                "by",
                "for",
                "to",
                "All answers are incorrect"
              ],
              correct: 0,
              explanation: "En la voz pasiva, el sujeto que realiza la acción original se convierte en el complemento agente, el cual siempre se introduce con la preposición 'by'."
            },
            {
              q: "What is a quantifier?",
              options: [
                "A word that describes a noun",
                "A word that indicates quantity without an exact number",
                "A word that replaces a noun",
                "A word that shows possession"
              ],
              correct: 1,
              explanation: "Un cuantificador (quantifier) se define como una palabra que se utiliza para indicar la cantidad o porción de algo, pero sin dar una cifra numérica exacta."
            },
            {
              q: "Which of the following is an example of the Saxon genitive?",
              options: [
                "Maria's phone",
                "The phone of Maria",
                "The phone's Maria",
                "The Maria phone"
              ],
              correct: 0,
              explanation: "La regla general del genitivo sajón consiste en añadir \"'s\" al sustantivo que posee algo (el poseedor). Por lo tanto, 'Maria's phone' indica correctamente que el teléfono pertenece a María."
            },
            {
              q: "Which of these indefinite pronouns refer to people?",
              options: [
                "Something",
                "Anywhere",
                "Nobody",
                "Everything"
              ],
              correct: 2,
              explanation: "Los pronombres indefinidos que se refieren a personas son aquellos compuestos por some-, any-, no- o every- seguidos de -one o -body (como someone, anybody, nobody, everyone). 'Something' y 'Everything' se refieren a cosas, y 'Anywhere' se refiere a lugares."
            },
            {
              q: "Which quantifier is used with countable nouns?",
              options: [
                "Much",
                "Little",
                "Many",
                "A little"
              ],
              correct: 2,
              explanation: "La palabra 'many' se utiliza exclusivamente con sustantivos contables para indicar una cantidad grande. Las opciones 'much', 'little' y 'a little' se emplean con sustantivos incontables."
            },
            {
              q: "Which sentence correctly uses a modal verb?",
              options: [
                "She must to finish the report today.",
                "He can speaks three languages.",
                "You should take a break.",
                "They might goes to the party."
              ],
              correct: 2,
              explanation: "Los verbos modales no cambian su forma dependiendo del sujeto (no se les añade '-s' en la tercera persona) y siempre van seguidos por la forma base del verbo principal (infinitivo sin 'to'). La opción C es la única correcta; la opción A usa incorrectamente la partícula 'to', y las opciones B y D conjugan el verbo principal terminando en '-s' o '-es', lo cual es un error."
            },
            {
              q: "Which type of speech uses quotation marks (\"\")? ",
              options: [
                "Reported speech",
                "Direct speech",
                "Indirect speech",
                "All answers are correct"
              ],
              correct: 1,
              explanation: "El estilo directo (Direct speech) es aquel en el que reproducimos las palabras literales que alguien ha dicho utilizando comillas (quotation marks). El estilo indirecto (Reported/Indirect speech) cuenta lo dicho sin reproducir las palabras exactas y sin comillas."
            }
          ]
        },
        unidad7: {
  name: "Unidad 1: Vocabulary Computers and peripherals",
  questions: [
    {
      q: "What part of the computer is known as its “brain”?",
      options: [
        "RAM",
        "CPU",
        "Hard drive",
        "Graphics card"
      ],
      correct: 1,
      explanation: "La CPU (Central Processing Unit) se conoce como el “cerebro” del ordenador porque procesa instrucciones y controla muchas de las operaciones principales del sistema."
    },
    {
      q: "Which device is an example of an input device?",
      options: [
        "Monitor",
        "Printer",
        "Keyboard",
        "Speaker"
      ],
      correct: 2,
      explanation: "El teclado es un dispositivo de entrada porque permite introducir información y comandos en el ordenador. El monitor, la impresora y el altavoz son dispositivos de salida."
    },
    {
      q: "What is the function of RAM in a computer?",
      options: [
        "Store permanent data",
        "Display images",
        "Store temporary working data",
        "Provide internet access"
      ],
      correct: 2,
      explanation: "La memoria RAM almacena datos temporales que el ordenador está usando en ese momento. No guarda información de forma permanente, ya que su contenido se pierde al apagar el equipo."
    },
    {
      q: "Which of the following is a portable computer with a touchscreen?",
      options: [
        "Mainframe",
        "Tablet",
        "Desktop computer",
        "Supercomputer"
      ],
      correct: 1,
      explanation: "Una tablet es un ordenador portátil con pantalla táctil. Está diseñada para usarse fácilmente con los dedos o con un lápiz digital."
    },
    {
      q: "A _____________ is a device that shows output from a computer.",
      options: [
        "Microphone",
        "Monitor",
        "Mouse",
        "Scanner"
      ],
      correct: 1,
      explanation: "Un monitor es un dispositivo de salida porque muestra información visual generada por el ordenador, como texto, imágenes, vídeos o ventanas de programas."
    },
    {
      q: "Which type of computer is used for scientific research and can do millions of calculations per second?",
      options: [
        "Smartphone",
        "Supercomputer",
        "Workstation",
        "Laptop"
      ],
      correct: 1,
      explanation: "Un superordenador se utiliza para tareas muy complejas, como investigación científica, simulaciones o cálculos masivos, porque puede realizar millones o incluso más operaciones por segundo."
    },
    {
      q: "What is a smartwatch mainly used for?",
      options: [
        "Graphic design",
        "Weather forecasting",
        "Communication and health tracking",
        "Video editing"
      ],
      correct: 2,
      explanation: "Un smartwatch se usa principalmente para comunicación, notificaciones y seguimiento de la salud, como medir pasos, frecuencia cardíaca o actividad física."
    },
    {
      q: "Which of these is not an input device?",
      options: [
        "Game controller",
        "Scanner",
        "Webcam",
        "Projector"
      ],
      correct: 3,
      explanation: "Un proyector no es un dispositivo de entrada, sino de salida, porque muestra la información del ordenador en una pantalla o superficie. El mando, el escáner y la webcam introducen datos en el sistema."
    },
    {
      q: "What kind of peripheral is a USB flash drive?",
      options: [
        "Input",
        "Output",
        "Input/Output",
        "None"
      ],
      correct: 2,
      explanation: "Una memoria USB es un periférico de entrada y salida porque permite guardar datos en ella y también leer datos desde ella."
    },
    {
      q: "The device that cools down the CPU is called:",
      options: [
        "Power supply",
        "Heat sink",
        "Graphics card",
        "Motherboard"
      ],
      correct: 1,
      explanation: "El heat sink o disipador de calor ayuda a enfriar la CPU absorbiendo y dispersando el calor que produce durante su funcionamiento."
    }
  ]
},

unidad8: {
  name: "Unidad 2: Vocabulary Operating systems and softwares",
  questions: [
    {
      q: "What is the main function of an operating system?",
      options: [
        "To play games",
        "To clean the screen",
        "To scan for viruses",
        "To control memory and programs"
      ],
      correct: 3,
      explanation: "La función principal de un sistema operativo es gestionar los recursos del ordenador, como la memoria, los programas, los archivos y los dispositivos. También permite que el usuario interactúe con el equipo."
    },
    {
      q: "Which of the following is a free and open-source operating system?",
      options: [
        "Windows",
        "macOS",
        "Linux",
        "Photoshop"
      ],
      correct: 2,
      explanation: "Linux es un sistema operativo libre y de código abierto. Esto significa que se puede usar, estudiar, modificar y compartir. Windows y macOS son sistemas propietarios, y Photoshop es un programa de edición de imágenes, no un sistema operativo."
    },
    {
      q: "What type of software is Microsoft Word?",
      options: [
        "Application software",
        "System software",
        "Programming software",
        "Antivirus software"
      ],
      correct: 0,
      explanation: "Microsoft Word es software de aplicación porque está diseñado para realizar una tarea concreta para el usuario: crear, editar y guardar documentos de texto."
    },
    {
      q: "Which software license allows you to change and share the software but must include the source code and same license?",
      options: [
        "BSD",
        "GPL",
        "Single-user license",
        "Trialware"
      ],
      correct: 1,
      explanation: "La licencia GPL permite modificar y compartir el software, pero exige que se incluya el código fuente y que las versiones derivadas mantengan la misma licencia."
    },
    {
      q: "What is “trialware”?",
      options: [
        "Software you can use forever for free",
        "Software you pay for every month",
        "Software free for a short time",
        "Software used in public libraries"
      ],
      correct: 2,
      explanation: "El trialware es software que se puede usar gratis durante un periodo limitado de tiempo. Después de ese periodo, normalmente hay que pagar para seguir usándolo."
    },
    {
      q: "What does the term “proprietary software” mean?",
      options: [
        "Free to modify",
        "Free to distribute",
        "Always open source",
        "Owned and restricted"
      ],
      correct: 3,
      explanation: "El software propietario pertenece a una empresa o autor y tiene restricciones de uso, modificación o distribución. Normalmente no permite acceder libremente al código fuente."
    },
    {
      q: "Which of these is an example of programming software?",
      options: [
        "Microsoft Excel",
        "Visual Studio Code",
        "Mozilla Firefox",
        "Zoom"
      ],
      correct: 1,
      explanation: "Visual Studio Code es un ejemplo de software de programación porque se utiliza para escribir, editar y trabajar con código. Excel, Firefox y Zoom son aplicaciones para otras tareas."
    },
    {
      q: "What does “public domain” software mean?",
      options: [
        "You can’t share it",
        "You must buy a license",
        "No copyright, free to use",
        "Only used by government"
      ],
      correct: 2,
      explanation: "El software de dominio público no tiene derechos de autor activos o el autor ha renunciado a ellos. Por eso se puede usar, copiar, modificar y compartir libremente."
    },
    {
      q: "What kind of software is free to use, but you can’t study or change the code?",
      options: [
        "Freeware",
        "Trialware",
        "Freemium",
        "Open source"
      ],
      correct: 0,
      explanation: "El freeware es software que se puede usar gratis, pero normalmente no permite acceder al código fuente, estudiarlo o modificarlo. Por eso no es lo mismo que el software de código abierto."
    },
    {
      q: "Which license allows a company to install the software on many computers?",
      options: [
        "Single-user license",
        "Trialware",
        "Subscription license",
        "Volume license"
      ],
      correct: 3,
      explanation: "Una licencia por volumen permite a una empresa, organización o institución instalar el software en varios ordenadores con una misma licencia o acuerdo."
    }
  ]
},
unidad9: {
  name: "Unidad 3: Vocabulary Word processing tools and keyboards",
 questions: [
    {
      q: "What is the main function of a word processor?",
      options: [
        "To browse websites",
        "To play music",
        "To write and edit text",
        "To send emails"
      ],
      correct: 2,
      explanation: "La función principal de un procesador de textos es escribir, editar, dar formato y guardar documentos de texto."
    },
    {
      q: "Which of these is not a word processor?",
      options: [
        "Microsoft Word",
        "Google Docs",
        "LibreOffice Writer",
        "Google Chrome"
      ],
      correct: 3,
      explanation: "Google Chrome no es un procesador de textos, sino un navegador web. Microsoft Word, Google Docs y LibreOffice Writer sí permiten crear y editar documentos de texto."
    },
    {
      q: "What feature in a word processor helps you find spelling mistakes?",
      options: [
        "Page layout",
        "Spell check",
        "Bullet points",
        "Print"
      ],
      correct: 1,
      explanation: "La función 'spell check' o corrector ortográfico ayuda a encontrar errores de escritura y sugerir correcciones en un documento."
    },
    {
      q: "What keyboard shortcut is used to copy selected text in Microsoft Word?",
      options: [
        "Ctrl + V",
        "Ctrl + X",
        "Ctrl + C",
        "Ctrl + S"
      ],
      correct: 2,
      explanation: "El atajo Ctrl + C se usa para copiar el texto seleccionado. Ctrl + V sirve para pegar, Ctrl + X para cortar y Ctrl + S para guardar."
    },
    {
      q: "Which shortcut opens the “Save As” dialog box?",
      options: [
        "Ctrl + G",
        "Ctrl + S",
        "F12",
        "Ctrl + A"
      ],
      correct: 2,
      explanation: "En Microsoft Word, la tecla F12 abre el cuadro de diálogo 'Save As' o 'Guardar como', que permite guardar el documento con otro nombre, ubicación o formato."
    },
    {
      q: "Which of these symbols is commonly used in email addresses?",
      options: [
        "#",
        "@",
        "%",
        "^"
      ],
      correct: 1,
      explanation: "El símbolo @, llamado 'at' en inglés o arroba en español, se utiliza en las direcciones de correo electrónico para separar el nombre de usuario del dominio."
    },
    {
      q: "Which key combination inserts a footnote in Microsoft Word?",
      options: [
        "Ctrl + Alt + P",
        "Ctrl + Alt + K",
        "Ctrl + Alt + D",
        "Ctrl + Alt + F"
      ],
      correct: 3,
      explanation: "En Microsoft Word, la combinación Ctrl + Alt + F inserta una nota al pie o 'footnote' en el documento."
    },
    {
      q: "Which of the following lets you add a picture to a document?",
      options: [
        "Font settings",
        "Page number",
        "Insert image",
        "Bullet list"
      ],
      correct: 2,
      explanation: "La opción 'Insert image' permite añadir una imagen o fotografía dentro de un documento."
    },
    {
      q: "What does the keyboard shortcut Ctrl + Z do?",
      options: [
        "Copy",
        "Paste",
        "Undo",
        "Redo"
      ],
      correct: 2,
      explanation: "El atajo Ctrl + Z sirve para deshacer la última acción realizada. Es útil cuando se quiere corregir rápidamente un cambio."
    },
    {
      q: "Which of these symbols is called an ampersand?",
      options: [
        "&",
        "*",
        "^",
        "#"
      ],
      correct: 0,
      explanation: "El símbolo & se llama 'ampersand' en inglés. Se utiliza para representar la palabra 'and', que significa 'y'."
    }
  ]
},

unidad10: {
  name: "Unidad 4: Vocabulary The Internet and Networks",
  questions: [
    {
      q: "What is the Internet?",
      options: [
        "A type of browser",
        "A language for websites",
        "A type of software",
        "A global network of connected computers and devices"
      ],
      correct: 3,
      explanation: "Internet es una red global de ordenadores, servidores y dispositivos conectados entre sí. Permite compartir información, comunicarse y acceder a servicios en línea."
    },
    {
      q: "What does WWW stand for?",
      options: [
        "World Web Window",
        "Wide Web World",
        "World Wide Web",
        "Web Wireless World"
      ],
      correct: 2,
      explanation: "WWW significa 'World Wide Web'. Es el sistema de páginas web y sitios web al que accedemos normalmente mediante un navegador."
    },
    {
      q: "What is the function of a web browser?",
      options: [
        "To create websites",
        "To access and view websites",
        "To format documents",
        "To control computer memory"
      ],
      correct: 1,
      explanation: "Un navegador web sirve para acceder a páginas web y visualizarlas. Ejemplos de navegadores son Google Chrome, Mozilla Firefox, Microsoft Edge y Safari."
    },
    {
      q: "Which of the following is a characteristic of a LAN (Local Area Network)?",
      options: [
        "Connects computers in a small area like a school",
        "Used only for mobile devices",
        "Covers a whole country",
        "Slower than WANs"
      ],
      correct: 0,
      explanation: "Una LAN (Local Area Network) conecta ordenadores y dispositivos en un área pequeña, como una casa, una oficina o un centro educativo."
    },
    {
      q: "What is a hyperlink?",
      options: [
        "A website address",
        "A type of network",
        "A clickable link that takes you to another web page",
        "A tool to check internet speed"
      ],
      correct: 2,
      explanation: "Un hyperlink o hipervínculo es un enlace en el que se puede hacer clic para ir a otra página web, documento, sección o recurso en línea."
    },
    {
      q: "What does HTML do?",
      options: [
        "Connects to networks",
        "Formats and displays web pages",
        "Downloads apps",
        "Creates user accounts"
      ],
      correct: 1,
      explanation: "HTML es el lenguaje básico usado para estructurar y mostrar el contenido de las páginas web, como textos, imágenes, enlaces y títulos."
    },
    {
      q: "What is the purpose of a server in a client-server network?",
      options: [
        "To print documents",
        "To browse the internet",
        "To delete files from clients",
        "To store and share resources with clients"
      ],
      correct: 3,
      explanation: "En una red cliente-servidor, el servidor proporciona recursos o servicios a otros equipos llamados clientes. Por ejemplo, puede almacenar archivos, páginas web o bases de datos."
    },
    {
      q: "Which of these is a phrasal verb that means “turn off a computer”?",
      options: [
        "Shut down",
        "Scroll down",
        "Sign up",
        "Plug in"
      ],
      correct: 0,
      explanation: "El phrasal verb 'shut down' significa apagar un ordenador o cerrar un sistema. 'Scroll down' significa desplazarse hacia abajo, 'sign up' registrarse y 'plug in' enchufar."
    },
    {
      q: "What does “back up” mean in computing?",
      options: [
        "Fix a broken device",
        "Log into a website",
        "Copy data to prevent loss",
        "Connect to Wi-Fi"
      ],
      correct: 2,
      explanation: "En informática, 'back up' significa hacer una copia de seguridad de los datos para evitar perderlos si ocurre un problema con el dispositivo o el sistema."
    },
    {
      q: "What is the difference between the Internet and the WWW?",
      options: [
        "The WWW is faster",
        "The Internet is the global network; the WWW is the system of websites",
        "They are the same thing",
        "The WWW works without the Internet"
      ],
      correct: 1,
      explanation: "Internet es la red global que conecta dispositivos y servidores. La WWW, o World Wide Web, es uno de los servicios que funciona sobre Internet y permite acceder a sitios y páginas web."
    }
  ]
},
unidad11: {
  name: "Unidad 5: Vocabulary Cybersecurity and cybercrime",
  questions: [
    {
      q: "What is cybersecurity?",
      options: [
        "A type of programming language",
        "Protection of systems and data from digital attacks",
        "A type of software for editing images",
        "Sharing information online"
      ],
      correct: 1,
      explanation: "La ciberseguridad consiste en proteger sistemas, redes, dispositivos y datos frente a ataques digitales, accesos no autorizados o robos de información."
    },
    {
      q: "What is malware?",
      options: [
        "A password manager",
        "A legal software tool",
        "Software designed to harm or damage a system",
        "A social media app"
      ],
      correct: 2,
      explanation: "El malware es software malicioso diseñado para dañar, alterar, bloquear o acceder sin permiso a un sistema informático."
    },
    {
      q: "What does the term “phishing” refer to?",
      options: [
        "Catching computer viruses",
        "Cleaning your hard drive",
        "Encrypting files",
        "Sending fake emails to steal personal data"
      ],
      correct: 3,
      explanation: "El phishing es una técnica de engaño en la que se envían mensajes o correos falsos para conseguir datos personales, contraseñas o información bancaria."
    },
    {
      q: "What is a firewall?",
      options: [
        "A program that increases internet speed",
        "A hardware device only used in offices",
        "A tool to block unauthorized access to a network",
        "A browser plugin"
      ],
      correct: 2,
      explanation: "Un firewall o cortafuegos controla el tráfico de red y ayuda a bloquear accesos no autorizados, protegiendo el sistema o la red."
    },
    {
      q: "What is a strong password?",
      options: [
        "A combination of letters, numbers, and symbols",
        "A password that is very short",
        "A password with your name and birthday",
        "The same password used everywhere"
      ],
      correct: 0,
      explanation: "Una contraseña segura suele combinar letras mayúsculas y minúsculas, números y símbolos. Además, debe ser difícil de adivinar y no reutilizarse en varias cuentas."
    },
    {
      q: "What is the goal of encryption?",
      options: [
        "To delete files permanently",
        "To hide data by converting it into code",
        "To compress files for storage",
        "To send emails faster"
      ],
      correct: 1,
      explanation: "La encriptación convierte los datos en un código para que solo puedan leerlos las personas autorizadas que tengan la clave o el método correcto para descifrarlos."
    },
    {
      q: "What is a hacker?",
      options: [
        "Someone who fixes computers",
        "A person who creates software legally",
        "A person who gains unauthorized access to systems",
        "An online gamer"
      ],
      correct: 2,
      explanation: "En este contexto, un hacker es una persona que accede a sistemas, redes o cuentas sin autorización. Este acceso puede poner en riesgo datos y servicios."
    },
    {
      q: "What is identity theft?",
      options: [
        "Losing your ID card",
        "Creating a fake account",
        "A password reset",
        "Stealing someone’s personal information for fraud"
      ],
      correct: 3,
      explanation: "El robo de identidad ocurre cuando alguien usa información personal de otra persona, como nombre, datos bancarios o documentos, para cometer fraude."
    },
    {
      q: "What does antivirus software do?",
      options: [
        "Detects and removes malicious software",
        "Updates social media apps",
        "Repairs damaged keyboards",
        "Speeds up Wi-Fi connection"
      ],
      correct: 0,
      explanation: "El software antivirus ayuda a detectar, bloquear y eliminar programas maliciosos, como virus, troyanos o spyware."
    },
    {
      q: "What should you do if you receive a suspicious email?",
      options: [
        "Click all the links to check them",
        "Reply with your personal information",
        "Delete it and report it as phishing",
        "Forward it to friends"
      ],
      correct: 2,
      explanation: "Si recibes un correo sospechoso, lo más seguro es no abrir enlaces ni descargar archivos. Debes eliminarlo y, si es posible, reportarlo como phishing."
    }
  ]
},
unidad12: {
  name: "Unidad 6: Vocabulary Information Technology Jobs",
  questions: [
    {
      q: "What does a “front-end developer” mainly do?",
      options: [
        "Manages network connections",
        "Repairs physical devices",
        "Writes user manuals",
        "Designs and codes user interfaces for websites"
      ],
      correct: 3,
      explanation: "Un front-end developer se encarga principalmente de diseñar y programar la parte visible de una página web o aplicación, es decir, la interfaz con la que interactúa el usuario."
    },
    {
      q: "What is the main role of a cybersecurity technician?",
      options: [
        "Repair printers",
        "Design social media ads",
        "Protect computer systems from threats",
        "Install air conditioning"
      ],
      correct: 2,
      explanation: "Un técnico de ciberseguridad protege sistemas informáticos, redes y datos frente a amenazas digitales, ataques, malware o accesos no autorizados."
    },
    {
      q: "Which of these is an example of a soft skill useful in job interviews?",
      options: [
        "Python coding",
        "Good communication",
        "Adobe Illustrator",
        "Typing speed"
      ],
      correct: 1,
      explanation: "La buena comunicación es una soft skill o habilidad blanda, porque está relacionada con la forma de interactuar con otras personas. Las demás opciones son habilidades técnicas o medibles."
    },
    {
      q: "What is a “cover letter”?",
      options: [
        "A letter that introduces yourself when applying for a job",
        "A document to block spam",
        "A computer error",
        "A firewall system"
      ],
      correct: 0,
      explanation: "Una cover letter o carta de presentación es un documento que acompaña al CV y sirve para presentarse, explicar el interés por un puesto y destacar habilidades relevantes."
    },
    {
      q: "What should you do at the end of a job interview?",
      options: [
        "Leave without saying anything",
        "Ask for money",
        "Say “thank you” and ask about next steps",
        "Turn off the computer"
      ],
      correct: 2,
      explanation: "Al final de una entrevista de trabajo es recomendable dar las gracias y preguntar educadamente por los siguientes pasos del proceso de selección."
    },
    {
      q: "What does a UX designer focus on?",
      options: [
        "Security systems",
        "User experience and interface usability",
        "Installing operating systems",
        "Data backup"
      ],
      correct: 1,
      explanation: "Un UX designer se centra en la experiencia del usuario y en que una interfaz sea fácil, útil y agradable de usar."
    },
    {
      q: "What is the best way to describe your weaknesses in an interview?",
      options: [
        "Hide them completely",
        "Blame others",
        "Say you have none",
        "Be honest and show how you’re improving"
      ],
      correct: 3,
      explanation: "En una entrevista, lo mejor es hablar de una debilidad con honestidad y explicar qué estás haciendo para mejorarla. Esto muestra autoconocimiento y actitud de aprendizaje."
    },
    {
      q: "What document lists your skills, experience, and education?",
      options: [
        "Cover letter",
        "Report",
        "CV or résumé",
        "Invoice"
      ],
      correct: 2,
      explanation: "Un CV o résumé es el documento que resume la formación, experiencia laboral, habilidades y otros datos relevantes de una persona para solicitar un empleo."
    },
    {
      q: "What is the role of a back-end developer?",
      options: [
        "Design graphics",
        "Manage the server side of websites and databases",
        "Translate technical manuals",
        "Install antivirus software"
      ],
      correct: 1,
      explanation: "Un back-end developer trabaja en la parte interna de una web o aplicación, como servidores, bases de datos, lógica del sistema y comunicación con el front-end."
    },
    {
      q: "Which of these is a hard skill for IT jobs?",
      options: [
        "Java programming",
        "Problem-solving",
        "Teamwork",
        "Punctuality"
      ],
      correct: 0,
      explanation: "La programación en Java es una hard skill porque es una habilidad técnica específica que se puede aprender, practicar y medir. Problem-solving, teamwork y punctuality son soft skills."
    }
  ]
}   

      }
    },

    
    
    asignatura2: {
      name: "Ampliación y planificación de empresas",
      description: "Tests de Ampliación y planificación de empresas",
      exams: {
        semestral: {
          name: "Prueba Semestral",
          questions: [
  {
    q: "¿Cuál de las siguientes es una tendencia actual relativa a la comunicación interna?:",
    options: [
      "Motor de digitalización.",
      "Employer Branding.",
      "Apps internas.",
      "Todas son correctas."
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D. Todas son correctas.\n\nLas tendencias actuales relativas a la comunicación interna en las organizaciones incluyen todas las opciones listadas en la pregunta.\n\nLa opción A es correcta, ya que la comunicación interna actúa como un motor de digitalización, involucrando a toda la plantilla en el uso de la tecnología para crear un ecosistema más abierto.\n\nLa opción B es correcta, debido a que el employer branding convierte a los empleados en embajadores de la empresa y en altavoces internos de sus políticas.\n\nLa opción C es correcta, porque las apps internas se utilizan como un canal interactivo que permite a los trabajadores comunicarse con sus compañeros y acceder rápidamente a la información que necesitan para su trabajo diario, mejorando así su sentimiento de pertenencia.\n\nAdemás de estas tres, las fuentes también señalan otras tendencias actuales como la creación de lugares de trabajo digitales y la comunicación inside out.\n\nAl ser válidas todas las opciones anteriores, la respuesta correcta es la D."
  },
  {
    q: "¿Cuál de las siguientes no es una de las 5 fuerzas de Porter?:",
    options: [
      "El flujo del proceso de compraventa.",
      "La amenaza de productos sustitutivos.",
      "El poder de negociación de los proveedores.",
      "Las barreras de entrada."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. El flujo del proceso de compraventa.\n\nEl flujo del proceso de compraventa no forma parte del modelo de las cinco fuerzas de Porter, sino que se refiere a la cadena de emisión de documentos administrativos, como presupuesto, pedido, albarán, factura y pago, que rigen la gestión administrativa de una empresa.\n\nSegún las fuentes, las cinco fuerzas fundamentales de Porter para analizar el microentorno de una empresa son la amenaza de nuevos competidores, el poder de negociación de los clientes, el poder de negociación de los proveedores, la rivalidad entre los actuales competidores y la amenaza de productos sustitutivos.\n\nLa opción B es falsa, ya que la amenaza de productos sustitutivos sí forma parte del modelo.\n\nLa opción C es falsa, debido a que el poder de negociación de los proveedores también es una de las cinco fuerzas.\n\nLa opción D es falsa, porque las barreras de entrada están directamente relacionadas con la amenaza de nuevos competidores.\n\nPor tanto, la única opción que no pertenece al modelo es la A."
  },
  {
    q: "¿Cuál de las siguientes no sería una estrategia del plan de marketing en función del producto?:",
    options: [
      "Estrategia de penetración.",
      "Estrategia de desarrollo de producto.",
      "Estrategia de enraizamiento.",
      "Estrategia de diversificación."
    ],
    correct: 2,
    explanation: "La respuesta correcta es la C. Estrategia de enraizamiento.\n\nSegún las fuentes, las estrategias genéricas del plan de marketing en función del producto son únicamente cuatro: estrategia de penetración, estrategia de desarrollo de mercado, estrategia de desarrollo de producto y estrategia de diversificación.\n\nLa estrategia de penetración busca el aumento de la cuota de mercado dentro del propio mercado de la empresa. La estrategia de desarrollo de producto modifica o sustituye el producto para mejorarlo y conseguir mayor incursión en el mercado. La estrategia de diversificación combina las estrategias de desarrollo de mercado y de desarrollo de producto.\n\nLas opciones A, B y D sí forman parte de las estrategias del plan de marketing.\n\nLa opción C es la única que no figura como estrategia reconocida en el material.\n\nPor lo tanto, la respuesta correcta es la C."
  },
  {
    q: "¿Cuál es el objetivo principal del marketing relacional?:",
    options: [
      "Incrementar las ventas a corto plazo.",
      "Mantener una relación significativa a largo plazo con el público objetivo.",
      "Realizar promociones y descuentos.",
      "Atraer nuevos clientes a través de la publicidad masiva."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. Mantener una relación significativa a largo plazo con el público objetivo.\n\nEl marketing relacional engloba todas las iniciativas y actuaciones que desarrolla una organización al interactuar con los públicos que la rodean. Su finalidad principal es lograr una relación duradera mediante canales de comunicación que construyan un ambiente de confianza y aceptación.\n\nLa opción A es falsa, ya que el marketing relacional no se centra principalmente en incrementar ventas a corto plazo, sino en construir vínculos estables.\n\nLa opción C es falsa, debido a que las promociones y descuentos pueden formar parte de acciones concretas, pero no constituyen su objetivo principal.\n\nLa opción D es falsa, porque atraer nuevos clientes a través de publicidad masiva se relaciona más con enfoques promocionales tradicionales que con el marketing relacional.\n\nPor ello, la opción correcta es la B."
  },
  {
    q: "¿Cuál es la definición más completa de marketing?:",
    options: [
      "El proceso de ventas de bienes y servicios.",
      "El estudio de la competencia y el comportamiento del consumidor.",
      "La actividad de publicidad y análisis de mercado.",
      "La planificación y ejecución de la concepción del producto, fijación de precios, promoción y distribución de ideas, bienes y servicios para crear relaciones de intercambio que satisfagan objetivos individuales y organizacionales."
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D. La planificación y ejecución de la concepción del producto, fijación de precios, promoción y distribución de ideas, bienes y servicios para crear relaciones de intercambio que satisfagan objetivos individuales y organizacionales.\n\nDe acuerdo con las fuentes, el marketing se define exactamente con estos términos. Frecuentemente se comete el error de reducir el concepto de marketing a solo algunas de las actividades que forman parte de él, como pueden ser las ventas, la publicidad o el análisis de mercado, lo que desvirtúa su verdadero significado.\n\nLa opción A es falsa, ya que reduce el marketing solo al proceso de ventas.\n\nLa opción B es falsa, debido a que se limita al estudio de la competencia y del consumidor.\n\nLa opción C es falsa, porque lo identifica únicamente con publicidad y análisis de mercado.\n\nLa definición global y completa abarca todo el proceso integral sustentado en producto, precio, promoción y distribución, por lo que la opción correcta es la D."
  },
  {
    q: "¿Cuál es la principal diferencia entre marketing estratégico y marketing operativo?:",
    options: [
      "El marketing estratégico se centra en el corto plazo, mientras que el operativo se centra en el largo plazo.",
      "El marketing estratégico se ocupa de la implementación de acciones, mientras que el operativo se ocupa del análisis de necesidades del público objetivo.",
      "El marketing estratégico se ocupa de la publicidad, mientras que el marketing operativo se centra en las ventas.",
      "El marketing estratégico se centra en el análisis continuo y la identificación de necesidades del público objetivo, mientras que el marketing operativo se focaliza en la puesta en marcha de medidas para aprovechar oportunidades."
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D. El marketing estratégico se centra en el análisis continuo y la identificación de necesidades del público objetivo, mientras que el marketing operativo se focaliza en la puesta en marcha de medidas para aprovechar oportunidades.\n\nDe acuerdo con las fuentes, el marketing estratégico se centra en el análisis continuo del entorno y de la competencia, así como en la identificación de las necesidades y anhelos del público objetivo. Su propósito es dirigir las acciones de la empresa para cubrir esas necesidades, facilitando la detección de nuevas oportunidades de negocio y preparando a la organización para adaptarse a los cambios del mercado.\n\nPor su parte, el marketing operativo se focaliza en la acción y en la implementación práctica de las medidas adecuadas para aprovechar de forma óptima las oportunidades previamente identificadas.\n\nLa opción A es falsa, ya que invierte los plazos habituales de ambos enfoques.\n\nLa opción B es falsa, porque intercambia las funciones de cada uno.\n\nLa opción C es falsa, debido a que simplifica en exceso ambos conceptos.\n\nPor tanto, la respuesta correcta es la D."
  },
  {
    q: "¿Cuál es la principal herramienta del marketing estratégico?:",
    options: [
      "Análisis DAFO.",
      "Plan de marketing.",
      "Investigación de mercado.",
      "Estrategia de precios."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. Plan de marketing.\n\nEl marketing estratégico se centra en el análisis continuo y la identificación de las necesidades del público objetivo, con el fin de dirigir las metas de la empresa hacia la cobertura de dichas necesidades. Para lograr esto, su herramienta primordial es el plan de marketing, un documento estructurado que permite a las organizaciones alinear sus objetivos y dar respuesta a medio y largo plazo a tres cuestiones empresariales básicas: quiénes somos, qué queremos y cómo conseguirlo.\n\nLa opción A es falsa, ya que el análisis DAFO es una herramienta importante, pero no se presenta como la principal herramienta global del marketing estratégico.\n\nLa opción C es falsa, debido a que la investigación de mercado forma parte del análisis, pero no constituye por sí sola la herramienta principal.\n\nLa opción D es falsa, porque la estrategia de precios es solo una parte concreta de la actuación comercial.\n\nPor ello, la opción correcta es la B."
  },
  {
    q: "¿En qué se basa la decisión que se toma para cubrir necesidades?:",
    options: [
      "En un impulso.",
      "En una comparativa.",
      "En una encuesta.",
      "En una imitación de lo que hace la sociedad."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. En una comparativa.\n\nPara decidir cómo cubrir sus necesidades, el individuo realiza un análisis que tiene en cuenta la relación coste-beneficio que cada opción le reporta. Por tanto, se trata de una elección racional basada en una comparativa entre aquello que se gana o satisface y aquello a lo que se renuncia o se pierde al tomar la decisión.\n\nLa opción A es falsa, ya que la teoría no presenta esta decisión como un impulso espontáneo.\n\nLa opción C es falsa, debido a que una encuesta puede aportar información, pero no define el fundamento de la decisión individual.\n\nLa opción D es falsa, porque imitar lo que hace la sociedad no constituye el criterio esencial señalado por el material.\n\nPor ello, la respuesta correcta es la B."
  },
  {
    q: "¿Qué análisis no forma parte del análisis de la situación en el plan de marketing?:",
    options: [
      "Análisis de la demanda.",
      "Análisis de la competencia.",
      "Análisis del producto.",
      "Análisis interno de la empresa."
    ],
    correct: 2,
    explanation: "La respuesta correcta es la C. Análisis del producto.\n\nDe acuerdo con las fuentes proporcionadas, el análisis de la situación dentro de un plan de marketing se divide en cuatro apartados específicos: análisis de la demanda, análisis de la competencia, análisis del entorno y análisis interno de la empresa.\n\nPor lo tanto, el análisis del producto no se considera un apartado dentro del análisis de la situación.\n\nLa opción A es falsa, ya que el análisis de la demanda sí forma parte del análisis de la situación.\n\nLa opción B es falsa, debido a que el análisis de la competencia también está incluido.\n\nLa opción D es falsa, porque el análisis interno de la empresa es otro de los apartados reconocidos.\n\nPor ello, la única opción que no forma parte de este análisis es la C."
  },
  {
    q: "¿Qué herramienta permite analizar las debilidades, amenazas, fortalezas y oportunidades de una empresa?:",
    options: [
      "Análisis PEST.",
      "Análisis DAFO.",
      "Investigación de mercado.",
      "Matriz de crecimiento."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. Análisis DAFO.\n\nSegún las fuentes proporcionadas, la matriz de análisis DAFO, siglas de Debilidades, Amenazas, Fortalezas y Oportunidades, es una herramienta que permite recoger información del entorno para adaptar la empresa a la sociedad, al mismo tiempo que evalúa su estructura interna y la competencia para lograr un funcionamiento óptimo.\n\nPara llevar a cabo este análisis, la matriz se divide en dos vertientes: análisis interno, que evalúa fortalezas y debilidades, y análisis externo, que evalúa oportunidades y amenazas.\n\nLa opción A es falsa, ya que el análisis PEST se centra en factores del entorno, pero no estudia conjuntamente fortalezas y debilidades internas.\n\nLa opción C es falsa, debido a que la investigación de mercado es una herramienta distinta y más amplia.\n\nLa opción D es falsa, porque la matriz de crecimiento no corresponde al análisis DAFO.\n\nPor tanto, la respuesta correcta es la B."
  },
  {
    q: "A las personas que, sin haber sido dotadas de autoridad, tienen la capacidad de influenciar sobre los demás por su carisma y personalidad, se les denomina:",
    options: [
      "Líderes.",
      "Directores.",
      "Jefes.",
      "Mandos."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. Líderes.\n\nUn líder se define como una persona que tiene capacidad de influencia y que, aunque nadie le haya dotado de autoridad formal, la genera por sí mismo gracias a su carisma y a una personalidad que hace que otros le sigan.\n\nLa opción B es falsa, ya que un director ocupa normalmente un cargo formal dentro de la organización, pero eso no implica necesariamente el liderazgo carismático descrito en el enunciado.\n\nLa opción C es falsa, debido a que un jefe posee autoridad jerárquica formal impuesta por la empresa para dirigir y exigir resultados a sus subordinados.\n\nLa opción D es falsa, porque el término mandos se refiere a posiciones de supervisión o responsabilidad formal dentro de la estructura organizativa.\n\nPor tanto, la respuesta correcta es la A."
  },
  {
    q: "Al responsable de recursos humanos se le presuponen varias habilidades, entre ellas:",
    options: [
      "Tener motivación y ser capaz de trasmitirla al equipo.",
      "Comunicar efectivamente.",
      "Ser resolutivo y determinado en la toma de decisiones.",
      "Todas son correctas."
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D. Todas son correctas.\n\nTeniendo en cuenta que las personas conforman el mayor recurso de una empresa, la figura de quien gestiona este capital humano es primordial para la organización. Por este motivo, al responsable o director de Recursos Humanos se le presuponen diversas habilidades clave, entre las que se encuentran tener motivación y ser capaz de transmitirla al equipo, comunicar efectivamente y ser resolutivo y determinado en la toma de decisiones.\n\nAdemás de estas competencias, las fuentes indican que un buen responsable de RRHH también debe conocer internamente la organización, estar formado y actualizado, poseer habilidades de negociación y resolución de conflictos, y tener capacidad para tratar con personas diversas.\n\nAl ser válidas todas las opciones anteriores, la respuesta correcta es la D."
  },
  {
    q: "Cuando hablamos de segmentación, la estrategia de expansión de mercado:",
    options: [
      "Se centrará en más de un segmento, pero con un solo producto.",
      "Actuará en un solo segmento con un solo producto.",
      "Ofrecerá distintos productos a un solo segmento.",
      "Adaptará el producto a las particularidades de cada segmento."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. Se centrará en más de un segmento, pero con un solo producto.\n\nSegún las fuentes, al realizar la segmentación del mercado, la estrategia de expansión de mercado consiste precisamente en dirigir un único producto a varios segmentos distintos. Esta estrategia se suele aplicar cuando la organización cuenta con un producto que es muy potente.\n\nLa opción B define a la estrategia de concentración, que actúa en un solo segmento con un solo producto.\n\nLa opción C corresponde a la estrategia de expansión de productos, que ofrece distintos productos a un solo segmento.\n\nLa opción D hace referencia a la estrategia de diferenciación, que adapta el producto a las particularidades de cada segmento.\n\nPor tanto, la respuesta correcta es la A."
  },
  {
    q: "Dentro de las teorías del liderazgo, la teoría del gran hombre afirma que:",
    options: [
      "Los rasgos del líder son innatos y no se pueden adquirir ni con entrenamiento ni con experiencia.",
      "El comportamiento del líder depende de la percepción que tenga de la naturaleza de sus subordinados,",
      "Solo puede existir un líder en la organización, que ejercerá su mando con mano de hierro.",
      "El líder teje una malla gerencial para desarrollar sus funciones."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. Los rasgos del líder son innatos y no se pueden adquirir ni con entrenamiento ni con experiencia.\n\nSegún las fuentes, la teoría del gran hombre o de rasgos defiende que los líderes nacen, no se hacen. Esta teoría asume que existe una forma ideal de liderar y que los líderes poseen de nacimiento ciertas características comunes y fuertemente enraizadas en su personalidad que no se pueden obtener mediante la experiencia o la formación.\n\nLa opción B define la Teoría X e Y de McGregor, donde el estilo de dirección depende de la percepción que tiene el líder sobre la naturaleza de sus subordinados.\n\nLa opción C es falsa, ya que no corresponde a una formulación reconocida de la teoría del gran hombre.\n\nLa opción D hace referencia a la teoría de la malla gerencial de Blake y Mouton.\n\nPor ello, la respuesta correcta es la A."
  },
  {
    q: "Documento formal que incorpora una orden de pago, por la que una persona ordena pagar una determinada cantidad de dinero al poseedor de esta a su vencimiento:",
    options: [
      "Cheque.",
      "Letra de cambio.",
      "Recibo normalizado.",
      "Transferencia bancaria."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. Letra de cambio.\n\nSegún las fuentes, la letra de cambio se define exactamente como un documento formal que incorpora una orden de pago, mediante la cual una persona ordena pagar una cantidad determinada de dinero a su poseedor en la fecha de su vencimiento.\n\nUna característica principal y distintiva de este documento es que el derecho de cobro se puede transmitir a un tercero.\n\nLa opción A es falsa, ya que el cheque es otro medio de pago distinto y no responde exactamente a la definición dada.\n\nLa opción C es falsa, debido a que el recibo normalizado consiste en domiciliar pagos periódicos en una entidad bancaria.\n\nLa opción D es falsa, porque la transferencia bancaria es una operación de pago entre cuentas, no un documento formal con las características descritas.\n\nPor tanto, la respuesta correcta es la B."
  },
  {
    q: "El Estado puede conseguir los ingresos públicos de:",
    options: [
      "Las donaciones y la deuda pública.",
      "La extracción o expropiación.",
      "Los ingresos contractuales.",
      "Todas son correctas."
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D. Todas son correctas.\n\nSegún las fuentes proporcionadas, para que el Estado y las administraciones puedan cubrir el gasto público, es necesario obtener ingresos, los cuales se consiguen a través de varias vías: mediante la extracción o expropiación, a través de los ingresos contractuales, mediante donaciones y por la emisión de deuda pública.\n\nLa opción A es correcta, ya que las donaciones y la deuda pública forman parte de las fuentes de ingresos públicos.\n\nLa opción B es correcta, debido a que la extracción o expropiación incluye ingresos derivados del poder sancionador y fiscal.\n\nLa opción C es correcta, porque los ingresos contractuales son los que recibe el Estado por la prestación de servicios.\n\nAl ser válidas todas las opciones anteriores, la respuesta correcta es la D."
  },
  {
    q: "El estilo de liderazgo en el que el líder interviene solo cuando lo cree conveniente, dejando máxima libertad a sus empleados y controlando lo mínimo imprescindible, se denomina:",
    options: [
      "Liderazgo laissez faire.",
      "Liderazgo democrático.",
      "Liderazgo paternalista.",
      "Liderazgo visionario."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. Liderazgo laissez faire.\n\nSegún las fuentes, el liderazgo de no intervención o laissez faire, también denominado delegativo, se define exactamente así: el líder interviene solo cuando lo cree conveniente, dejando máxima libertad a sus empleados y controlando lo mínimo imprescindible.\n\nLa opción B es falsa, ya que el liderazgo democrático fomenta la comunicación y tiene en cuenta la opinión del equipo en la toma de decisiones.\n\nLa opción C es falsa, debido a que el liderazgo paternalista se caracteriza porque el líder toma las decisiones y adopta una actitud protectora hacia su equipo.\n\nLa opción D es falsa, porque el liderazgo visionario se basa en transmitir con claridad una meta común para que el equipo la comparta.\n\nPor ello, la respuesta correcta es la A."
  },
  {
    q: "El estilo de liderazgo en el que el líder tiene claro dónde quiere ir e intenta que el equipo visualice su meta y la comparta, se denomina:",
    options: [
      "Liderazgo laissez faire.",
      "Liderazgo democrático.",
      "Liderazgo paternalista.",
      "Liderazgo visionario."
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D. Liderazgo visionario.\n\nDe acuerdo con las fuentes, el liderazgo visionario se caracteriza porque el líder moviliza al equipo transmitiendo con claridad una meta común; es decir, tiene claro dónde quiere ir e intenta que el equipo visualice su meta y la comparta. Este estilo de dirección además favorece un buen ambiente de trabajo.\n\nLa opción A describe el liderazgo laissez faire, en el que el líder interviene muy poco.\n\nLa opción B corresponde al liderazgo democrático o participativo, donde se fomenta la comunicación y la participación del grupo.\n\nLa opción C hace referencia al liderazgo paternalista, en el que el líder toma las decisiones y protege al equipo.\n\nPor tanto, la respuesta correcta es la D."
  },
  {
    q: "El factor que impulsa a las personas a iniciar, mantener o terminar una actividad, un comportamiento o una actitud se denomina:",
    options: [
      "Motivación.",
      "Pirámide de necesidades.",
      "Autoestima.",
      "Higiénico."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. Motivación.\n\nSegún las fuentes, la motivación se define exactamente como el factor que impulsa a las personas a iniciar, mantener o terminar una actividad, un comportamiento o una actitud. Se trata de un estímulo que empuja al individuo a cubrir sus necesidades y encontrar satisfacción.\n\nLa opción B es falsa, ya que la pirámide de necesidades es un modelo teórico sobre la jerarquía de las necesidades humanas, no el factor impulsor en sí mismo.\n\nLa opción C es falsa, debido a que la autoestima es una necesidad o dimensión personal, pero no define de forma general el concepto preguntado.\n\nLa opción D es falsa, porque higiénico hace referencia a los factores higiénicos de ciertas teorías de motivación, no al concepto global de impulso de la conducta.\n\nPor ello, la respuesta correcta es la A."
  },
  {
    q: "El impuesto que se encarga de gravar el consumo es:",
    options: [
      "El IVA.",
      "El IRPF.",
      "El Impuesto sobre Sociedades.",
      "La declaración censal."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. El IVA.\n\nDe acuerdo con las fuentes, el Impuesto sobre el Valor Añadido o IVA es el tributo indirecto que se encarga de gravar el consumo de bienes y la prestación de servicios. Este impuesto recae sobre todo el proceso productivo y afecta a todos los consumidores finales por igual.\n\nLa opción B es falsa, ya que el IRPF grava la obtención de rentas de las personas físicas.\n\nLa opción C es falsa, debido a que el Impuesto sobre Sociedades grava los beneficios obtenidos por empresas y entidades jurídicas.\n\nLa opción D es falsa, porque la declaración censal no es un impuesto, sino una obligación fiscal para darse de alta en el censo correspondiente.\n\nPor tanto, la respuesta correcta es la A."
  },
  {
    q: "El Impuesto sobre Sociedades:",
    options: [
      "Tiene carácter indirecto.",
      "Grava la ganancia de rentas por parte de personas físicas y entidades públicas.",
      "Es de naturaleza personal porque tiene en cuenta determinadas circunstancias particulares de cada contribuyente.",
      "Ninguna es correcta."
    ],
    correct: 2,
    explanation: "La respuesta correcta es la C. Es de naturaleza personal porque tiene en cuenta determinadas circunstancias particulares de cada contribuyente.\n\nSegún las fuentes, el Impuesto sobre Sociedades tiene una naturaleza personal precisamente porque valora las circunstancias concretas de cada contribuyente para determinar la cuantía que debe abonar.\n\nLa opción A es falsa, ya que el Impuesto sobre Sociedades no tiene carácter indirecto, sino directo.\n\nLa opción B es falsa, debido a que no grava a las personas físicas, sino a empresas, entidades jurídicas y algunas entidades no jurídicas residentes.\n\nLa opción D es falsa, porque sí existe una afirmación correcta, que es la opción C.\n\nPor ello, la respuesta correcta es la C."
  },
  {
    q: "El presupuesto familiar se compone de:",
    options: [
      "Gastos fijos.",
      "Gastos corrientes.",
      "Gastos ocasionales.",
      "Todas son correctas."
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D. Todas son correctas.\n\nSegún las fuentes, el presupuesto familiar es una herramienta básica de planificación financiera que sirve para prever y anticipar los ingresos y gastos de una persona o familia. Para que refleje fielmente la realidad, debe componerse de gastos fijos, gastos corrientes y gastos ocasionales.\n\nLa opción A es correcta, ya que los gastos fijos son aquellos obligatorios o derivados de un contrato, como la hipoteca o el alquiler.\n\nLa opción B es correcta, debido a que los gastos corrientes son los necesarios para la vida diaria, como la comida o el transporte.\n\nLa opción C es correcta, porque los gastos ocasionales son aquellos que se producen de manera irregular, como una avería o un gasto médico imprevisto.\n\nAl ser válidas todas las opciones anteriores, la respuesta correcta es la D."
  },
  {
    q: "Engloba todas las tareas dirigidas a la obtención y transformación de los recursos que permiten desarrollar la actividad de la empresa y aprovechar las oportunidades de mercado, delimitando el plan de actuación que llevará a la generación de beneficios económicos:",
    options: [
      "Ciclo de explotación.",
      "Sistema de mercado.",
      "Aprovisionamiento.",
      "Marketing relacional."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. Ciclo de explotación.\n\nSegún las fuentes, el ciclo de explotación se define exactamente como el conjunto de tareas dirigidas a la obtención y transformación de los recursos que permiten desarrollar la actividad de la empresa y aprovechar las oportunidades de mercado, delimitando así el plan de actuación para generar beneficios económicos y alcanzar los objetivos propuestos.\n\nLa opción B es falsa, ya que sistema de mercado no corresponde a la definición descrita.\n\nLa opción C es falsa, debido a que el aprovisionamiento es solo uno de los subsistemas que componen el ciclo de explotación.\n\nLa opción D es falsa, porque el marketing relacional tiene la finalidad de mantener relaciones duraderas con el público objetivo, no de englobar todas las tareas productivas y operativas de la empresa.\n\nPor tanto, la respuesta correcta es la A."
  },
  {
    q: "Entre los objetivos del análisis de los puestos de trabajo se encuentra:",
    options: [
      "Ayudar al reclutamiento y selección de personal.",
      "Detectar necesidades de formación.",
      "Prever los costes salariales.",
      "Todas son correctas."
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D. Todas son correctas.\n\nDe acuerdo con las fuentes proporcionadas, el análisis de los puestos de trabajo persigue múltiples propósitos fundamentales para la gestión de los recursos humanos. Entre sus objetivos explícitos se encuentran ayudar al reclutamiento y selección de personal, detectar necesidades de formación y prever los costes salariales en base a los sueldos establecidos para cada puesto.\n\nAdemás de estas funciones, este análisis también permite diseñar planes de prevención de riesgos laborales, determinar planes de carrera y controlar si el personal realiza correctamente sus funciones.\n\nAl ser verdaderas todas las opciones anteriores, la respuesta correcta es la D."
  },
  {
    q: "Es una modificación de la jerarquía de Maslow que clasifica las necesidades básicas en tres subgrupos (existencia, relación y crecimiento):",
    options: [
      "Teoría de McGregor.",
      "Pirámide de las tres esquinas.",
      "Teoría ERG.",
      "Jerarquía de Adams."
    ],
    correct: 2,
    explanation: "La respuesta correcta es la C. Teoría ERG.\n\nSegún las fuentes, la Teoría ERG es una modificación de la jerarquía de Maslow que agrupa las necesidades básicas en tres subgrupos: existencia, relación y crecimiento. Además, a diferencia del modelo de Maslow, esta teoría plantea que puede operar más de una necesidad de forma simultánea en un mismo momento.\n\nLa opción A es falsa, ya que la Teoría de McGregor, también conocida como Teoría X e Y, se centra en estilos de liderazgo y dirección.\n\nLa opción B es falsa, debido a que pirámide de las tres esquinas no es una formulación teórica reconocida en este contexto.\n\nLa opción D es falsa, porque la teoría de Adams se relaciona con la equidad y la comparación entre esfuerzo y recompensa.\n\nPor ello, la respuesta correcta es la C."
  },
  {
    q: "La Agencia Tributaria:",
    options: [
      "Es una entidad de derecho público adscrita al Ministerio de Hacienda.",
      "Se misión es aplicar el sistema tributario y hacer cumplir el artículo 31 de la Constitución.",
      "Se creó en 1992.",
      "Todas son correctas."
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D. Todas son correctas.\n\nDe acuerdo con las fuentes proporcionadas, la Agencia Tributaria se define por tener todas estas características: se creó en el año 1992, es una entidad de derecho público adscrita al Ministerio de Hacienda y su misión es aplicar el sistema tributario y hacer cumplir el artículo 31 de la Constitución, el cual establece que todos los ciudadanos han de contribuir al sostenimiento de los gastos públicos de acuerdo con su capacidad económica.\n\nLa opción A es correcta, ya que la Agencia Tributaria está adscrita al Ministerio de Hacienda.\n\nLa opción B es correcta, debido a que su misión es aplicar el sistema tributario y velar por el cumplimiento del deber constitucional de contribuir.\n\nLa opción C es correcta, porque fue creada en 1992.\n\nAl ser válidas todas las opciones anteriores, la respuesta correcta es la D."
  },
  {
    q: "La demanda dependerá, entre otros, de:",
    options: [
      "El comportamiento del consumidor.",
      "El precio del producto.",
      "La renta disponible y su distribución.",
      "Todas son correctas."
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D. Todas son correctas.\n\nDe acuerdo con las fuentes, la demanda de un producto dependerá de varias cuestiones, entre las que se incluyen explícitamente todas las opciones mencionadas: el comportamiento del consumidor, el precio del producto y la renta disponible y su distribución.\n\nLa renta disponible influye porque cuanto más alto sea su nivel, mayor será la demanda general. El comportamiento del consumidor también es determinante, ya que está condicionado por factores internos y externos que afectan a los hábitos de compra. Por último, el precio del producto incide directamente en la demanda, pues cuanto más se ajuste a las expectativas y condiciones de los clientes, más alta será esta.\n\nAdemás, las fuentes indican que la demanda también depende del precio de otros bienes, especialmente de los productos competidores y sustitutivos.\n\nAl ser correctas todas las opciones, la respuesta válida es la D."
  },
  {
    q: "La organización formal:",
    options: [
      "Es aquella donde la estructura organizativa la definen los directivos y se refleja en un organigrama con los puestos de trabajo, relaciones jerárquicas y funciones.",
      "Es aquella donde la estructura organizativa está conformada según las relaciones personales que surgen de forma natural entre los trabajadores.",
      "Es aquella que procura que su estructura esté en todo momento provista de personal, en sentido tanto cuantitativo como cualitativo.",
      "Es aquella que impulsa la transformación digital implicando a todos los integrantes en el uso de la tecnología para fomentar un ecosistema abierto y digitalizado."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. Es aquella donde la estructura organizativa la definen los directivos y se refleja en un organigrama con los puestos de trabajo, relaciones jerárquicas y funciones.\n\nDe acuerdo con las fuentes proporcionadas, dentro de una empresa conviven dos tipos de organizaciones. La organización formal es la estructura diseñada y establecida por los directivos para poder desarrollar la actividad de la empresa. Esta se refleja visualmente en el organigrama, una representación gráfica que muestra los puestos de trabajo, las personas que los ocupan, las funciones de cada uno y las relaciones jerárquicas.\n\nLa opción B describe la organización informal, que surge espontáneamente a través de las relaciones personales entre trabajadores.\n\nLa opción C hace referencia a una finalidad propia de la planificación de recursos humanos, no a la definición de organización formal.\n\nLa opción D alude a tendencias de digitalización y comunicación interna, no a la estructura organizativa formal.\n\nPor ello, la respuesta correcta es la A."
  },
  {
    q: "La organización informal:",
    options: [
      "Es aquella donde la estructura organizativa la define la dirección y se refleja en un organigrama con los puestos de trabajo, relaciones jerárquicas y funciones.",
      "Es aquella donde la estructura organizativa está conformada según las relaciones personales que surgen de forma natural entre los trabajadores.",
      "Es aquella que procura que su estructura esté en todo momento provista de personal, en sentido tanto cuantitativo como cualitativo.",
      "Es aquella que impulsa la transformación digital implicando a todos los integrantes en el uso de la tecnología para fomentar un ecosistema abierto y digitalizado."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. Es aquella donde la estructura organizativa está conformada según las relaciones personales que surgen de forma natural entre los trabajadores.\n\nSegún las fuentes, la organización informal se constituye de manera espontánea a través de las relaciones personales que surgen de forma natural entre los empleados. Estas relaciones pueden darse tanto dentro como fuera del entorno de la empresa, y los directivos no tienen ningún tipo de control sobre ellas, puesto que son independientes de la estructura organizativa oficial.\n\nLa opción A describe la organización formal, ya que se refiere a la estructura definida por la dirección y reflejada en un organigrama.\n\nLa opción C se refiere a la planificación de personal y a la cobertura cuantitativa y cualitativa de la estructura, no a la organización informal.\n\nLa opción D trata sobre la transformación digital y no sobre el concepto de organización informal.\n\nPor tanto, la respuesta correcta es la B."
  },
  {
    q: "La planificación para establecer el personal de una organización se realiza en dos direcciones:",
    options: [
      "Expansión laboral y fusión de centros.",
      "Aumento de personal y reducción de personal.",
      "Renovación de puestos y reciclaje de puestos actuales.",
      "Ninguna empresa realiza ya planificaciones de los recursos humanos."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. Aumento de personal y reducción de personal.\n\nSegún las fuentes, la planificación para establecer los recursos humanos de una organización se realiza en dos direcciones principales: aumento del personal, que consiste en seleccionar y contratar nuevos empleados, y reducción de personal, que se refiere a despedir o prejubilar trabajadores.\n\nLa opción A es falsa, ya que no recoge las dos direcciones fundamentales señaladas en el material.\n\nLa opción C es falsa, debido a que renovación o reciclaje de puestos no aparecen como la clasificación básica de esta planificación.\n\nLa opción D es falsa, porque las empresas sí realizan planificación de recursos humanos como parte de su gestión.\n\nPor ello, la respuesta correcta es la B."
  },
  {
    q: "La T.A.E. (Tasa Anual Equivalente) es la suma de:",
    options: [
      "Comisión de apertura, comisión de estudio y comisión por cancelación.",
      "Interés nominal, comisiones y gastos.",
      "Amortización fija, amortización permanente e impuestos.",
      "Préstamos, créditos y sus correspondientes tipos de interés."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. Interés nominal, comisiones y gastos.\n\nSegún las fuentes, la Tasa Anual Equivalente es un indicador que brinda información sobre el coste real anual de un préstamo. Para calcularla, se utiliza exactamente la fórmula mencionada en la opción B: interés nominal más comisiones más gastos.\n\nLa opción A es falsa, ya que aunque menciona comisiones frecuentes, la TAE no se compone solo de esas comisiones, sino también del interés nominal y de otros gastos.\n\nLa opción C es falsa, debido a que amortización fija, amortización permanente e impuestos no forman la fórmula de la TAE.\n\nLa opción D es falsa, porque mezclar préstamos, créditos y tipos de interés no define este indicador.\n\nPor tanto, la respuesta correcta es la B."
  },
  {
    q: "Las normas internas que son establecidas por la dirección para determinar objetivos y prácticas de comunicación comunes para toda la empresa son lo que se denomina:",
    options: [
      "Planificación de RRHH.",
      "Política de comunicación.",
      "Comunicación vertical.",
      "Flujo comunicativo."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. Política de comunicación.\n\nDe acuerdo con las fuentes, la política de comunicación se define exactamente como las normas internas establecidas por la dirección para determinar objetivos y prácticas de comunicación comunes para toda la empresa. Esta política suele recogerse en una memoria que contiene directrices, indicadores y métodos de registro sobre la comunicación empresarial.\n\nLa opción A es falsa, ya que la planificación de RRHH se refiere a prever necesidades de personal, no a normas de comunicación.\n\nLa opción C es falsa, debido a que la comunicación vertical es un tipo de comunicación interna según la dirección del mensaje, no el conjunto de normas internas.\n\nLa opción D es falsa, porque el flujo comunicativo es el cauce por el que se mueve la información, no la política que fija objetivos y prácticas.\n\nPor ello, la respuesta correcta es la B."
  },
  {
    q: "Las prestaciones pecuniarias exigidas por una Administración pública, como consecuencia de la realización del supuesto de hecho al que la ley vincula el deber de contribuir, se denominan:",
    options: [
      "Tesorerías.",
      "Recibos.",
      "Tributos.",
      "Letras de cambio."
    ],
    correct: 2,
    explanation: "La respuesta correcta es la C. Tributos.\n\nSegún las fuentes, los tributos se definen exactamente como las prestaciones pecuniarias exigidas por una Administración pública como consecuencia de la realización del supuesto de hecho al que la ley vincula el deber de contribuir. Su fin primordial es obtener los ingresos necesarios para financiar y sostener los gastos públicos.\n\nLa opción A es falsa, ya que las tesorerías se relacionan con la previsión de cobros y pagos, no con una obligación tributaria.\n\nLa opción B es falsa, debido a que los recibos son justificantes de pago o instrumentos de cobro, no la categoría jurídica mencionada.\n\nLa opción D es falsa, porque las letras de cambio son documentos formales de pago aplazado.\n\nPor tanto, la respuesta correcta es la C."
  },
  {
    q: "Los grupos profesionales se definen por:",
    options: [
      "Las características del trabajador.",
      "La titulación del trabajador.",
      "Las aptitudes del trabajador.",
      "Todas son correctas."
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D. Todas son correctas.\n\nSegún las fuentes, un grupo profesional es la forma de clasificación profesional que organiza el acceso a los distintos puestos de trabajo en una empresa. De acuerdo con el artículo 22 del Estatuto de los Trabajadores, este concepto agrupa unitariamente y se define en base a tres aspectos: las características del trabajador, la titulación que posee y sus aptitudes profesionales.\n\nLa opción A es correcta, ya que las características personales y profesionales forman parte de la definición del grupo.\n\nLa opción B es correcta, debido a que la titulación es uno de los criterios considerados.\n\nLa opción C es correcta, porque las aptitudes del trabajador también se valoran.\n\nAl ser válidas todas las opciones anteriores, la respuesta correcta es la D."
  },
  {
    q: "Los indicadores más habituales en el balance social son:",
    options: [
      "Las variables, los tipos y las consecuencias.",
      "La eficiencia, la eficacia y el impacto.",
      "Inputs, outputs e insiders.",
      "Locales, regionales, nacionales e internacionales."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. La eficiencia, la eficacia y el impacto.\n\nSegún las fuentes, en la elaboración del balance social, que es una herramienta que ayuda a evaluar la acción social de la empresa, se deben definir variables e indicadores que midan su evolución. Los indicadores más habituales como medio de control de gestión se relacionan exactamente con la eficacia, la eficiencia y el impacto.\n\nLa eficacia mide el grado de consecución de los objetivos propuestos, la eficiencia valora el grado de aprovechamiento de los recursos y el impacto evalúa el coste asumido en relación con el beneficio generado.\n\nLas opciones A, C y D no corresponden a la clasificación de indicadores que recoge el material.\n\nPor ello, la respuesta correcta es la B."
  },
  {
    q: "Los préstamos personales:",
    options: [
      "Suelen tener un plazo máximo de amortización de hasta 15 años.",
      "Sus intereses siempre son inferiores a los de los créditos hipotecarios.",
      "Se conocen normalmente como préstamos al consumo.",
      "Todas son correctas."
    ],
    correct: 2,
    explanation: "La respuesta correcta es la C. Se conocen normalmente como préstamos al consumo.\n\nSegún las fuentes, los préstamos personales reciben comúnmente el nombre de préstamos al consumo, ya que su finalidad es facilitar compras en el momento en que surge la necesidad o el deseo sin tener que esperar a reunir el dinero.\n\nLa opción A es falsa, ya que por norma general el plazo máximo de amortización de estos préstamos no suele superar los 8 años, no 15.\n\nLa opción B es falsa, debido a que los intereses de los préstamos personales son superiores a los de los créditos hipotecarios, no inferiores.\n\nLa opción D es falsa, porque no todas las afirmaciones anteriores son correctas.\n\nPor tanto, la respuesta correcta es la C."
  },
  {
    q: "Los recursos humanos se conciben desde tres enfoques:",
    options: [
      "Político-legal, socioeconómico y laboral.",
      "Personal, empresarial y social.",
      "Administrativo-legal, contable-costes y de gestión.",
      "Actitudinal, competencial y aptitudinal."
    ],
    correct: 2,
    explanation: "La respuesta correcta es la C. Administrativo-legal, contable-costes y de gestión.\n\nSegún las fuentes, el enfoque y tratamiento de los recursos humanos dentro de una empresa se concibe exactamente desde estas tres perspectivas: el enfoque administrativo-legal, el enfoque contable-costes y el enfoque de gestión.\n\nEl enfoque administrativo-legal se refiere a las gestiones necesarias para la utilización formal del personal, el enfoque contable-costes analiza los gastos que las personas suponen para la organización, y el enfoque de gestión abarca las actividades necesarias para dirigir y aprovechar a los trabajadores.\n\nLas opciones A, B y D no coinciden con la clasificación exacta que presenta el material.\n\nPor ello, la respuesta correcta es la C."
  },
  {
    q: "Para la planificación de los recursos humanos:",
    options: [
      "Es necesario plantear constantes aumentos de personal.",
      "Se marcan objetivos logísticos y estratégicos.",
      "Las desviaciones tienen siempre motivos extraordinarios.",
      "Todas son correctas."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. Se marcan objetivos logísticos y estratégicos.\n\nDe acuerdo con las fuentes, la planificación del personal persigue exactamente dos tipos de objetivos: logísticos y estratégicos. Los objetivos logísticos se marcan a corto plazo para asegurar que se cuenta con el número adecuado de personas y la cualificación ajustada a cada puesto, mientras que los estratégicos se plantean a largo plazo para prever cambios en la empresa o en el entorno que afecten a las necesidades de personal.\n\nLa opción A es falsa, ya que la planificación no exige constantes aumentos de personal, sino que también puede contemplar reducciones.\n\nLa opción C es falsa, debido a que las desviaciones respecto a lo planificado no siempre tienen causas extraordinarias; también pueden deberse a motivos ordinarios como bajas, absentismo o vacaciones.\n\nLa opción D es falsa, porque no todas las afirmaciones anteriores son correctas.\n\nPor tanto, la respuesta correcta es la B."
  },
  {
    q: "Para poder elaborar un presupuesto familiar lo más fiel posible a la realidad, el primer paso es:",
    options: [
      "Identificar gastos e ingresos.",
      "Contactar con un asesor fiscal.",
      "Establecer el ahorro con un ingreso fijo.",
      "Descargar el programa Excel."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. Identificar gastos e ingresos.\n\nSegún las fuentes, para elaborar un presupuesto familiar lo más fiel a la realidad posible, el primer paso recomendado es identificar los gastos e ingresos. Esto implica registrar todas las fuentes de ingresos y anotar cada uno de los gastos que se realicen, por pequeños que sean, para obtener una media realista de lo que se gasta cada mes.\n\nLa opción B es falsa, ya que no se menciona como paso necesario en el proceso.\n\nLa opción C es falsa, debido a que fijar el ahorro como un gasto fijo obligatorio es un paso posterior, no el primero.\n\nLa opción D es falsa, porque descargar un programa no aparece como requisito esencial en los textos.\n\nPor ello, la respuesta correcta es la A."
  },
  {
    q: "Renunciar a consumir hoy para consumir más en el futuro, ¿a qué concepto hace referencia?:",
    options: [
      "Consumo.",
      "Financiación.",
      "Planificación.",
      "Ahorro."
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D. Ahorro.\n\nSegún las fuentes, el ahorro consiste en reservar una parte de los ingresos para usarlos más adelante, en lugar de gastarlos en consumo inmediato. En definitiva, los textos lo definen de forma exacta como la acción de renunciar a consumir hoy para consumir más en el futuro.\n\nLa opción A es falsa, ya que el consumo implica precisamente satisfacer necesidades en el presente.\n\nLa opción B es falsa, debido a que la financiación permite consumir hoy recurriendo a fondos ajenos, lo que obliga a pagar más adelante.\n\nLa opción C es falsa, porque la planificación es una herramienta organizativa más amplia que puede ayudar a ahorrar, pero no equivale al concepto descrito.\n\nPor tanto, la respuesta correcta es la D."
  }
]
        },

        unidad1: {
          name: "Unidad 1: Economía y administración | nociones básicas de economía",
          questions: [
            {
              q: "¿Cuál de las siguientes no es una característica del préstamo hipotecario?",
              options: [
                "La cuantía concedida dependerá del valor de la vivienda",
                "Habitualmente la cuantía concedida no superará el 80% del valor de tasación",
                "Su plazo máximo de amortización no suele exceder de 8 años",
                "Suele utilizarse para la compra de bienes inmuebles"
              ],
              correct: 2,
              explanation: "El plazo máximo de amortización de un préstamo hipotecario suele exceder ampliamente los 8 años, normalmente oscila entre 15 y 30 años. Las otras opciones sí son características del préstamo hipotecario."
            },
            {
              q: "¿Cuál de los siguientes es un agente que actúa en la economía?",
              options: [
                "Familias",
                "Empresas",
                "Estado",
                "Todas son correctas"
              ],
              correct: 3,
              explanation: "Familias, empresas y estado son los tres agentes económicos principales que participan en la economía de mercado."
            },
            {
              q: "¿En qué se basa la decisión que se toma para cubrir necesidades?",
              options: [
                "En un impulso",
                "En una comparativa",
                "En una encuesta",
                "En una imitación de lo que hace la sociedad"
              ],
              correct: 1,
              explanation: "Las decisiones racionales para cubrir necesidades se basan en una comparativa entre opciones disponibles, considerando beneficios, costes y disponibilidad de recursos."
            },
            {
              q: "Cuando se toma una decisión, los costes del pasado que no deben influir en la decisión futura se denominan:",
              options: [
                "El coste operacional",
                "El coste duplicado",
                "El coste irrecuperable",
                "El coste de ahorro"
              ],
              correct: 2,
              explanation: "Los costes irrecuperables son gastos pasados que ya se han realizado y no pueden recuperarse, por lo que no deben considerarse al tomar decisiones futuras."
            },
            {
              q: "El coste total de un préstamo será la suma de:",
              options: [
                "Capital inicial e intereses",
                "Interés fijo e interés variable",
                "Nominal, amortización, comisiones y tasas",
                "Nominal, intereses, comisiones y gastos"
              ],
              correct: 3,
              explanation: "El coste total de un préstamo incluye el importe nominal solicitado, más los intereses generados, más las comisiones del banco y los gastos asociados (tasación, seguros, etc.)."
            },
            {
              q: "El presupuesto familiar se compone de:",
              options: [
                "Gastos fijos",
                "Gastos corrientes",
                "Gastos ocasionales",
                "Todas son correctas"
              ],
              correct: 3,
              explanation: "Un presupuesto familiar integra gastos fijos (hipoteca, servicios), gastos corrientes (alimentación, transporte) y gastos ocasionales (reparaciones, ocio), junto con los ingresos."
            },
            {
              q: "La capacidad de endeudamiento:",
              options: [
                "Será como máximo del 35% de los ingresos netos",
                "Será como máximo del 45% de los ingresos netos",
                "Es equivalente al límite de endeudamiento",
                "Es el total de los ingresos netos"
              ],
              correct: 0,
              explanation: "La capacidad de endeudamiento recomendada es como máximo del 35% de los ingresos netos mensuales para mantener una situación financiera saludable."
            },
            {
              q: "La cuantía recomendada para el fondo de emergencia es aquella que permite mantener todos los gastos durante:",
              options: [
                "6 meses",
                "3 meses",
                "12 meses",
                "Toda la vida del individuo"
              ],
              correct: 0,
              explanation: "Se recomienda tener un fondo de emergencia que cubra entre 3 y 6 meses de gastos, siendo 6 meses el nivel más conservador y seguro para afrontar imprevistos."
            },
            {
              q: "Las tarjetas revolving:",
              options: [
                "Son las que emiten las empresas comerciales",
                "Se consideran una deuda eterna",
                "Realizan el cargo de manera inmediata en la cuenta bancaria",
                "Todas son correctas"
              ],
              correct: 1,
              explanation: "Las tarjetas revolving generan intereses muy altos sobre el saldo pendiente, lo que puede convertirlas en una deuda prácticamente eterna si solo se pagan los intereses mínimos."
            },
            {
              q: "Renunciar a consumir hoy para consumir más en el futuro, ¿a qué concepto hace referencia?",
              options: [
                "Consumo",
                "Financiación",
                "Planificación",
                "Ahorro"
              ],
              correct: 3,
              explanation: "El ahorro es el acto de renunciar al consumo presente para acumular recursos y poder consumir más en el futuro, generando riqueza y seguridad económica."
            }
          ]
        },

        unidad2: {
          name: "Unidad 2: El sistema fiscal",
          questions: [
            {
              q: "¿Cómo se crea valor en un producto?",
              options: [
                "Incrementando la cuota de mercado",
                "Mediante una buena cadena de proveedores en el aprovisionamiento",
                "Utilizando nuevas tecnologías y personal de élite",
                "Añadiéndole utilidad para que satisfaga necesidades"
              ],
              correct: 3,
              explanation: "El valor se crea en un producto añadiéndole utilidad, es decir, haciéndolo capaz de satisfacer necesidades o deseos de los consumidores de forma más efectiva."
            },
            {
              q: "¿Qué tipo de tributo es aquel que no conlleva contraprestación directa y que se dedica a la financiación general del gasto público?",
              options: [
                "Impuestos",
                "Contribuciones especiales",
                "Tasas",
                "Sablazos"
              ],
              correct: 0,
              explanation: "Los impuestos son tributos que no exigen contraprestación directa y se destinan a financiar el gasto público general del Estado."
            },
            {
              q: "Cuando el vendedor quiere dejar constancia de la oferta de un determinado bien o servicio y sus condiciones de entrega, utilizará:",
              options: [
                "La factura",
                "El presupuesto",
                "El albarán",
                "El pedido"
              ],
              correct: 1,
              explanation: "El presupuesto es el documento que el vendedor presenta para dejar constancia de su oferta, especificando el bien o servicio, cantidad, precio y condiciones de entrega."
            },
            {
              q: "El documento formal que incorpora una orden de pago, por la que una persona ordena pagar una determinada cantidad de dinero al poseedor de esta a su vencimiento:",
              options: [
                "Cheque",
                "Letra de cambio",
                "Recibo normalizado",
                "Transferencia bancaria"
              ],
              correct: 1,
              explanation: "La letra de cambio es un documento mercantil que contiene una orden incondicional de pago de una cantidad determinada, en una fecha convenida, al tenedor del documento."
            },
            {
              q: "El documento que recoge los cobros y pagos que tiene previstos la empresa, en base a las operaciones que va a realizar a corto plazo, se denomina:",
              options: [
                "Plan de marketing",
                "Plan de tesorería",
                "Plan contable",
                "Sistema tributario"
              ],
              correct: 1,
              explanation: "El plan de tesorería es un documento que proyecta los cobros y pagos previstos de la empresa a corto plazo, permitiendo gestionar la liquidez financiera."
            },
            {
              q: "El Estado puede conseguir los ingresos públicos de:",
              options: [
                "Las donaciones y la deuda pública",
                "La extracción o expropiación",
                "Los ingresos contractuales",
                "Todas son correctas"
              ],
              correct: 3,
              explanation: "El Estado obtiene ingresos públicos de múltiples fuentes: tributos, donaciones, deuda pública, expropiaciones e ingresos por servicios contractuales."
            },
            {
              q: "El impuesto que se encarga de gravar el consumo es:",
              options: [
                "El IVA",
                "El IRPF",
                "El Impuesto sobre Sociedades",
                "La declaración censal"
              ],
              correct: 0,
              explanation: "El IVA (Impuesto sobre el Valor Añadido) es el tributo directo que grava el consumo de bienes y servicios en cada fase de la cadena de distribución."
            },
            {
              q: "El impuesto que se encarga de gravar las rentas de cada persona física es:",
              options: [
                "El IVA",
                "El IRPF",
                "El Impuesto sobre Sociedades",
                "La declaración censal"
              ],
              correct: 1,
              explanation: "El IRPF (Impuesto sobre la Renta de las Personas Físicas) grava los ingresos y rentas obtenidas por personas físicas procedentes del trabajo, capital o actividades económicas."
            },
            {
              q: "La base liquidable del IRPF es:",
              options: [
                "Igual a la base imponible",
                "La parte que queda exenta de la aplicación del tributo",
                "La cantidad que finalmente es sometida al gravamen",
                "El tipo impositivo progresivo"
              ],
              correct: 2,
              explanation: "La base liquidable del IRPF es la cantidad que finalmente se somete al tipo de gravamen después de restar de la base imponible las reducciones y deducciones aplicables."
            },
            {
              q: "Según el análisis PESTEL, el factor ecológico del macroentorno hace referencia a:",
              options: [
                "Inflación, política monetaria, desempleo",
                "Demografía, educación, estilo de vida",
                "Contabilidad, legislación, salubridad",
                "Energía, concienciación ambiental, restricción de emisiones"
              ],
              correct: 3,
              explanation: "En PESTEL, el factor ecológico (E) analiza aspectos ambientales como el consumo energético, la conciencia ambiental de los consumidores y las restricciones en emisiones de CO2."
            }
          ]
        },

        unidad3: {
          name: "Unidad 3: Concepto de marketing y análisis de mercado",
          questions: [
            {
              q: "¿Cuál de las siguientes no es una orientación para la actividad comercial según el enfoque del marketing?",
              options: [
                "Orientación hacia el producto",
                "Orientación hacia las ventas",
                "Orientación hacia el cliente o consumidor",
                "Orientación hacia la innovación tecnológica"
              ],
              correct: 3,
              explanation: "Las orientaciones principales del marketing son: hacia el producto, hacia las ventas y hacia el cliente/consumidor. La innovación tecnológica no es una orientación básica del marketing."
            },
            {
              q: "¿Cuál de los siguientes elementos no pertenece al concepto de mercado?",
              options: [
                "Beneficios obtenidos por la empresa",
                "Conjunto de individuos con necesidades",
                "Recursos y capacidad de compra",
                "Lugar de intercambio comercial"
              ],
              correct: 0,
              explanation: "El mercado está compuesto por individuos con necesidades, recursos y capacidad de compra en un lugar de intercambio. Los beneficios no son un elemento constitutivo del mercado."
            },
            {
              q: "¿Cuál es el objetivo principal del marketing relacional?",
              options: [
                "Incrementar las ventas a corto plazo",
                "Mantener una relación significativa a largo plazo con el público objetivo",
                "Realizar promociones y descuentos",
                "Atraer nuevos clientes a través de la publicidad masiva"
              ],
              correct: 1,
              explanation: "El marketing relacional se enfoca en construir y mantener relaciones duraderas y significativas con los clientes a lo largo del tiempo, buscando lealtad y retención."
            },
            {
              q: "¿Cuál es la definición más completa de marketing?",
              options: [
                "El proceso de ventas de productos y servicios",
                "El estudio de competencia y comportamiento del consumidor",
                "La actividad de publicidad y análisis de mercado",
                "La planificación y ejecución de la concepción del producto, fijación de precios, promoción y distribución de ideas, bienes y servicios para crear relaciones de intercambio que satisfagan objetivos individuales y organizacionales"
              ],
              correct: 3,
              explanation: "El marketing es un proceso integral que incluye la concepción del producto, fijación de precios, promoción, distribución y creación de relaciones de intercambio benéficas."
            },
            {
              q: "¿Cuál es la principal diferencia entre marketing estratégico y marketing operativo?",
              options: [
                "El marketing estratégico se centra en el corto plazo, mientras que el operativo se centra en el largo plazo",
                "El marketing estratégico se ocupa de la implementación de acciones, mientras que el operativo se ocupa del análisis de necesidades",
                "El marketing estratégico se ocupa de la publicidad, mientras que el marketing operativo se centra en las ventas",
                "El marketing estratégico se centra en el análisis continuo y la identificación de necesidades del público objetivo, mientras que el marketing operativo se focaliza en la puesta en marcha de medidas para aprovechar oportunidades"
              ],
              correct: 3,
              explanation: "El marketing estratégico analiza el mercado y define objetivos a largo plazo, mientras que el marketing operativo ejecuta las acciones y tácticas para implementar la estrategia."
            },
            {
              q: "¿Cuáles son las funciones del marketing en la empresa?",
              options: [
                "Funciones de producción y funciones de comercialización",
                "Funciones de dirección y gestión y funciones de acción",
                "Funciones de evaluación del mercado",
                "Funciones de análisis y funciones de planificación y decisión"
              ],
              correct: 3,
              explanation: "Las funciones clave del marketing son: análisis (investigación de mercado, comportamiento del consumidor) y planificación/decisión (estrategia, objetivos, tácticas)."
            },
            {
              q: "¿Qué caracteriza al marketing emocional?",
              options: [
                "La segmentación del mercado basada en datos demográficos",
                "El uso intensivo de técnicas de venta agresivas",
                "La implementación de estrategias de precios competitivos",
                "La creación de una conexión emocional entre el producto y el consumidor"
              ],
              correct: 3,
              explanation: "El marketing emocional busca generar una conexión emocional fuerte entre el consumidor y el producto o marca, apelando a sentimientos y valores."
            },
            {
              q: "¿Qué enfoque de marketing se centra en la anticipación de problemas y necesidades futuras del mercado?",
              options: [
                "Orientación hacia el producto",
                "Orientación hacia las ventas",
                "Orientación hacia la competencia",
                "Orientación hacia el mercado"
              ],
              correct: 3,
              explanation: "La orientación hacia el mercado implica escuchar continuamente al consumidor, anticipar sus necesidades futuras y adaptar la oferta de la empresa proactivamente."
            },
            {
              q: "¿Qué es el Producto Mínimo Viable (PMV) en el contexto del método Lean Startup?",
              options: [
                "Una versión de prueba del producto con características básicas necesarias para satisfacer las necesidades de los clientes",
                "Un producto final completo",
                "Un concepto teórico sin implementación real",
                "Un plan de marketing detallado"
              ],
              correct: 0,
              explanation: "El PMV es una versión simplificada del producto con solo las características esenciales, diseñada para validar la idea con clientes reales y realizar aprendizajes rápidos."
            },
            {
              q: "El marketing interno se refiere a:",
              options: [
                "Las acciones del marketing dentro de la organización dirigidas a sus propios integrantes",
                "Las estrategias de comunicación de la empresa hacia su público objetivo",
                "La publicidad realizada dentro del país de origen de la empresa",
                "Las ventas directas a los empleados de la empresa"
              ],
              correct: 0,
              explanation: "El marketing interno incluye acciones de comunicación y motivación dirigidas a los empleados para alinearlos con los objetivos y valores de la empresa."
            }
          ]
        },

        unidad4: {
          name: "Unidad 4: Plan de Marketing",
          questions: [
            {
              q: "¿Cuál de las siguientes NO es una estrategia según la ventaja competitiva?",
              options: [
                "Estrategia de costes",
                "Estrategia de diferenciación",
                "Estrategia de enfoque",
                "Estrategia de diversificación"
              ],
              correct: 3,
              explanation: "Las estrategias genéricas de ventaja competitiva según Michael Porter son: costes, diferenciación y enfoque. La diversificación no es una estrategia de ventaja competitiva."
            },
            {
              q: "¿Cuál de los siguientes no es un criterio para clasificar los datos en el análisis de mercado?",
              options: [
                "Por su naturaleza",
                "Por su ubicación",
                "Por su fuente",
                "Por su costo"
              ],
              correct: 3,
              explanation: "Los datos se clasifican por su naturaleza (cualitativos/cuantitativos), por su fuente (primarios/secundarios) y por su ubicación (internos/externos), no por su costo."
            },
            {
              q: "¿Cuál es la primera fase en el proceso de análisis de mercados?",
              options: [
                "Análisis de la información",
                "Búsqueda y obtención de la información",
                "Planteamiento de la investigación",
                "Obtención y presentación de resultados"
              ],
              correct: 2,
              explanation: "La primera fase es el planteamiento de la investigación, donde se definen objetivos, variables y la metodología a seguir en el análisis de mercado."
            },
            {
              q: "¿Cuál es la principal herramienta del marketing estratégico?",
              options: [
                "Análisis DAFO",
                "Plan de marketing",
                "Investigación de mercado",
                "Estrategia de precios"
              ],
              correct: 1,
              explanation: "El plan de marketing es la herramienta principal que integra el análisis DAFO, la investigación de mercado y define las estrategias y acciones a ejecutar."
            },
            {
              q: "¿Qué análisis no forma parte del análisis de la situación en el plan de marketing?",
              options: [
                "Análisis de la demanda",
                "Análisis de la competencia",
                "Análisis del producto",
                "Análisis interno de la empresa"
              ],
              correct: 2,
              explanation: "El análisis de la situación incluye: análisis de la demanda, competencia e interno de la empresa. El análisis del producto forma parte de la definición estratégica, no de la situación."
            },
            {
              q: "¿Qué apartado del plan de marketing se enfoca en definir las metas comerciales a medio y largo plazo?",
              options: [
                "Análisis de la situación",
                "Evaluación y control",
                "Definición estratégica",
                "Implantación de la estrategia"
              ],
              correct: 2,
              explanation: "La definición estratégica es el apartado donde se establecen los objetivos comerciales a medio y largo plazo, así como las estrategias para alcanzarlos."
            },
            {
              q: "¿Qué herramienta permite analizar las debilidades, amenazas, fortalezas y oportunidades de una empresa?",
              options: [
                "Análisis PEST",
                "Análisis DAFO",
                "Investigación de mercado",
                "Matriz de crecimiento"
              ],
              correct: 1,
              explanation: "El análisis DAFO (Debilidades, Amenazas, Fortalezas, Oportunidades) es la herramienta que integra el análisis interno y externo de la empresa."
            },
            {
              q: "¿Qué política del marketing mix se relaciona con la forma y el lugar en el que los bienes y servicios se ponen a disposición del público?",
              options: [
                "Política de precio",
                "Política de producto",
                "Política de distribución",
                "Política de comunicación"
              ],
              correct: 2,
              explanation: "La política de distribución (Place) define cómo, dónde y cuándo los consumidores acceden a los productos o servicios."
            },
            {
              q: "El informe final de la investigación:",
              options: [
                "Tendrá un carácter formal, público y subjetivo",
                "Es un vídeo de presentación",
                "Se centra en clasificar las opiniones que se hayan obtenido y valorarlas en base a los criterios",
                "Debe ser ordenado, preciso, objetivo y confidencial"
              ],
              correct: 3,
              explanation: "El informe debe tener carácter formal, privado/confidencial, ser objetivo basándose en datos, estar bien estructurado y ser preciso en sus conclusiones."
            },
            {
              q: "La política de comunicación:",
              options: [
                "Se relaciona con la forma y el lugar en el que los bienes y servicios se ponen a disposición del público",
                "Tiene como fin informar, recordar y persuadir a los consumidores potenciales",
                "Es sinónimo de hacer publicidad",
                "Permite determinar las secciones del mercado más afines y adecuadas"
              ],
              correct: 1,
              explanation: "La política de comunicación (Promotion) busca informar sobre el producto, recordar su existencia y persuadir a través de publicidad, relations públicas y promociones."
            }
          ]
        },

        unidad5: {
          name: "Unidad 5: Los Recursos Humanos en la empresa",
          questions: [
            {
              q: "Al responsable de recursos humanos se le presuponen varias habilidades, entre ellas:",
              options: [
                "Tener motivación y ser capaz de trasmitirla al equipo",
                "Comunicar efectivamente",
                "Ser resolutivo y determinado en la toma de decisiones",
                "Todas son correctas"
              ],
              correct: 3,
              explanation: "El responsable de RRHH debe poseer múltiples habilidades: liderazgo y motivación, comunicación efectiva, capacidad de decisión, entre otras."
            },
            {
              q: "Calcular las nóminas y realizar el pago a los trabajadores se ubica dentro de la siguiente función:",
              options: [
                "Función de empleo",
                "Función de administración del personal",
                "Función de retribución o contraprestación de servicios",
                "Función de desarrollo y servicios sociales"
              ],
              correct: 2,
              explanation: "La función de retribución o contraprestación de servicios incluye todas las acciones relacionadas con la compensación al trabajador: nóminas, beneficios sociales, etc."
            },
            {
              q: "El modelo de gestión por competencias forma parte de los:",
              options: [
                "Modelos tradicionales",
                "Modelos actuales",
                "Modelos históricos",
                "Ninguna es correcta"
              ],
              correct: 1,
              explanation: "La gestión por competencias es un enfoque moderno que evalúa a los trabajadores según sus capacidades, habilidades y conocimientos específicos, no solo su experiencia."
            },
            {
              q: "El plan de actuación, para que el personal esté ajustado tanto cuantitativa como cualitativamente a los objetivos que se hayan planteado en la previsión previa, incluirá:",
              options: [
                "Prioridades y temporalización",
                "Asignación de presupuestos",
                "Responsabilidades",
                "Todas son correctas"
              ],
              correct: 3,
              explanation: "El plan de actuación debe especificar qué acciones se realizarán, cuándo, quién es responsable de cada una y cuál es el presupuesto asignado."
            },
            {
              q: "La función de desarrollo y servicios sociales del departamento de RRHH se encarga de:",
              options: [
                "Proveer a la empresa de personal",
                "La gestión burocrática de contratos, justificantes, bajas, etc.",
                "Motivación, satisfacción y correcto desempeño en el puesto",
                "Nóminas y realización del pago a los trabajadores"
              ],
              correct: 2,
              explanation: "Esta función busca mejorar las condiciones de trabajo, motivación y bienestar de los empleados, promoviendo su desarrollo profesional y personal."
            },
            {
              q: "La metodología de análisis de puestos de trabajo en la que el empleado que desempeña el puesto responde a un test sobre sus funciones y tareas, se denomina:",
              options: [
                "Observación directa",
                "Cuestionarios",
                "Entrevista",
                "Diarios de trabajo"
              ],
              correct: 1,
              explanation: "Los cuestionarios son instrumentos estandarizados donde los trabajadores registran por escrito información sobre sus tareas y funciones de manera estructurada."
            },
            {
              q: "La metodología de análisis de puestos de trabajo en la que los empleados registran cada jornada sus tareas, el tiempo dedicado a ellas, las personas a las que dan feedback de su trabajo y todas las observaciones que consideren relevantes, se denomina:",
              options: [
                "Observación directa",
                "Cuestionarios",
                "Entrevista",
                "Diarios de trabajo"
              ],
              correct: 3,
              explanation: "Los diarios de trabajo permiten recopilar información detallada y continua sobre las actividades diarias, tiempos y observaciones relevantes de cada puesto."
            },
            {
              q: "Los grupos profesionales se definen por:",
              options: [
                "Las características del trabajador",
                "La titulación del trabajador",
                "Las aptitudes del trabajador",
                "Todas son correctas"
              ],
              correct: 3,
              explanation: "Los grupos profesionales consideran múltiples factores: características personales, titulación académica, experiencia y aptitudes específicas de cada trabajador."
            },
            {
              q: "Para la planificación de los recursos humanos:",
              options: [
                "Es necesario plantear constantes aumentos de personal",
                "Se marcan objetivos logísticos y estratégicos",
                "Las desviaciones tienen siempre motivos extraordinarios",
                "Todas son correctas"
              ],
              correct: 1,
              explanation: "La planificación de RRHH establece objetivos tanto operativos (logísticos) como estratégicos, alineándose con los objetivos generales de la empresa."
            },
            {
              q: "Una organización informal:",
              options: [
                "Es aquella donde la estructura organizativa la define la dirección y se refleja en un organigrama con los puestos de trabajo, relaciones jerárquicas y funciones",
                "Es aquella donde la estructura organizativa está conformada según las relaciones personales que surgen de forma natural entre los trabajadores",
                "Es aquella que procura que su estructura esté en todo momento provista de personal, en sentido tanto cuantitativo como cualitativo",
                "Es aquella que impulsa la transformación digital implicando a todos los integrantes en el uso de la tecnología para fomentar un ecosistema abierto y digitalizado"
              ],
              correct: 1,
              explanation: "La organización informal es aquella que surge naturalmente de las relaciones interpersonales entre los trabajadores, sin estar planificada por la dirección."
            }
          ]
        },

        unidad6: {
          name: "Unidad 6: Liderazgo y Motivación",
          questions: [
            {
              q: "A las personas que, sin haber sido dotadas de autoridad, tienen la capacidad de influenciar sobre los demás por su carisma y personalidad, se les denomina:",
              options: [
                "Líderes",
                "Directores",
                "Jefes",
                "Mandos"
              ],
              correct: 0,
              explanation: "Los líderes son personas con capacidad natural de influencia y carisma, sin necesidad de autoridad formal. Se diferencian de los jefes y directores que tienen autoridad delegada."
            },
            {
              q: "¿Cuál de las siguientes es una tendencia actual relativa a la comunicación interna?",
              options: [
                "Motor de digitalización",
                "Employer Branding",
                "Apps internas",
                "Todas son correctas"
              ],
              correct: 3,
              explanation: "Las tendencias actuales en comunicación interna incluyen la transformación digital, el employer branding (marca empleadora) y el uso de aplicaciones internas para mejorar la conexión con empleados."
            },
            {
              q: "El estilo de liderazgo en el que el líder interviene solo cuando lo cree conveniente, dejando máxima libertad a sus empleados y controlando lo mínimo imprescindible, se denomina:",
              options: [
                "Liderazgo laissez faire",
                "Liderazgo democrático",
                "Liderazgo paternalista",
                "Liderazgo visionario"
              ],
              correct: 0,
              explanation: "El liderazgo laissez faire se caracteriza por baja intervención, máxima autonomía del equipo y mínimo control, confiando en la responsabilidad de los empleados."
            },
            {
              q: "El estilo de liderazgo en el que el líder tiene claro dónde quiere ir e intenta que el equipo visualice su meta y la comparta, se denomina:",
              options: [
                "Liderazgo laissez faire",
                "Liderazgo democrático",
                "Liderazgo paternalista",
                "Liderazgo visionario"
              ],
              correct: 3,
              explanation: "El liderazgo visionario inspira al equipo con una visión clara del futuro, comunicando objetivos aspiracionales y motivando a trabajar conjuntamente hacia esa meta."
            },
            {
              q: "El enfoque de liderazgo que defiende que la efectividad del liderazgo depende de la naturaleza de la circunstancia en la que se ejerza, lo conocemos como:",
              options: [
                "Enfoque situacional",
                "Enfoque funcional",
                "Enfoque empírico",
                "Ninguna es correcta"
              ],
              correct: 0,
              explanation: "El enfoque situacional propone que no existe un único estilo de liderazgo efectivo, sino que depende del contexto, el equipo y la situación específica."
            },
            {
              q: "Según la teoría de Herzberg, las variables que por sí mismas no producen motivación, pero cuya ausencia sí produce insatisfacción, se conocen como:",
              options: [
                "Factores motivacionales",
                "Factores higiénicos",
                "Factores laborales",
                "Factores de afiliación"
              ],
              correct: 1,
              explanation: "Los factores higiénicos (salario, condiciones de trabajo, seguridad) no motivan por sí solos, pero su ausencia crea insatisfacción e inconformidad."
            },
            {
              q: "La teoría que describe el estilo de liderazgo mediante la identificación de cinco niveles que mezclan diferentes rangos de preocupación por las personas y las tareas, se denomina:",
              options: [
                "Teoría del gran hombre o de rasgos",
                "Teoría X e Y de McGregor",
                "Teoría de Boyatzis y McKee",
                "Teoría de la malla gerencial de Blake y Mouton"
              ],
              correct: 3,
              explanation: "La teoría de la malla gerencial de Blake y Mouton presenta una matriz con dos dimensiones: preocupación por la producción (tareas) y preocupación por las personas, con distintos estilos."
            },
            {
              q: "Este autor diseñó una pirámide de necesidades en la que las necesidades expuestas en la base eran de supervivencia y, a medida que se ascendía, se desarrollaban nociones relativas al crecimiento personal y social del individuo:",
              options: [
                "Abraham Maslow",
                "McClelland",
                "Herzberg",
                "McGregor"
              ],
              correct: 0,
              explanation: "Abraham Maslow desarrolló la pirámide de necesidades que va desde necesidades fisiológicas hasta autorrealización, mostrando la jerarquía de motivaciones humanas."
            },
            {
              q: "Las habilidades interpersonales, también conocidas como habilidades ________,se refieren a la capacidad de una persona para interactuar de manera efectiva con los demás:",
              options: [
                "Duras",
                "Ásperas",
                "Blandas",
                "Opacas"
              ],
              correct: 2,
              explanation: "Las habilidades blandas o soft skills incluyen comunicación, empatía, trabajo en equipo y liderazgo, esenciales para interacciones interpersonales efectivas."
            },
            {
              q: "La capacidad de comprender y compartir los sentimientos de otros se denomina:",
              options: [
                "Comunicación efectiva",
                "Empatía",
                "Resolución de conflictos",
                "Adaptabilidad"
              ],
              correct: 1,
              explanation: "La empatía es la capacidad de ponerse en el lugar del otro, entender sus emociones y perspectivas, fundamental para relaciones interpersonales saludables."
            }
          ]
        }
      }
    },
    
    asignatura3: {
      name: "Programación",
      description: "Tests de Programación - 15 Unidades",
      exams: {
        semestral: {
          name: "Prueba Semestral",
          questions: [
  {
    q: "¿Como podemos cerrar una conexión de la base de datos?",
    options: [
      "No hay mecanismos para cerrar la conexión.",
      "Haciendo uso del método .close() sobre el objeto Connection",
      "Estableciendo en la conexión que se autocierre cuando no se use.",
      "Todas las anteriores son incorrectas."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. Haciendo uso del método .close() sobre el objeto Connection.\n\nSegún el material de estudio, dentro del procedimiento para establecer y manejar la conexión a una base de datos relacional mediante la API JDBC, el último paso obligatorio es cerrar la declaración y la conexión haciendo uso del método close().\n\nEn los diferentes ejemplos prácticos expuestos en el temario se aprecia explícitamente cómo, tras crear el objeto Connection y operar con la base de datos, se invoca la instrucción conexion.close(); para liberar los recursos y finalizar la comunicación de forma segura.\n\nLa opción A es falsa, ya que el temario detalla explícitamente que sí existen métodos integrados en la API para terminar la conexión con la base de datos, concretamente close().\n\nLa opción C es falsa, debido a que en ningún apartado del material sobre JDBC se menciona la posibilidad de configurar un autocierre por desuso. El cierre debe realizarse explícitamente mediante código o gestionándolo con estructuras de control adecuadas.\n\nAl ser correcta la opción B, la opción D queda lógicamente descartada."
  },
  {
    q: "¿Como podemos comprobar si un fichero o directorio existe?",
    options: [
      "Usando isFile()",
      "Usando isDirectory()",
      "Usando exists()",
      "Usando getPath()"
    ],
    correct: 2,
    explanation: "La respuesta correcta es la C. Usando exists().\n\nSegún el material de estudio, concretamente en la tabla de operaciones y métodos de la clase File, se establece explícitamente que el método exists() es el que comprueba si la ruta existe. Dado que una ruta puede apuntar tanto a un fichero como a un directorio, este es el método adecuado para verificar su existencia general.\n\nLa opción A es falsa, ya que el método isFile() no comprueba la existencia general, sino que determina específicamente si el elemento de la ruta es un fichero.\n\nLa opción B es falsa, debido a que isDirectory() se utiliza específicamente para comprobar si la ruta corresponde a un directorio.\n\nLa opción D es falsa, porque getPath() únicamente sirve para obtener la ruta en formato de texto y no realiza ninguna comprobación sobre si dicho archivo o directorio existe realmente en el sistema.\n\nAl ser correcta la opción C, las demás quedan descartadas."
  },
  {
    q: "¿Cuál es la palabra reservada que convierte a un campo en común entre todos los objetos de una clase?",
    options: [
      "Static.",
      "getter.",
      "setter.",
      "Todas las anteriores son incorrectas."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. Static.\n\nSegún el material de estudio, concretamente en el apartado dedicado a los campos o atributos de una clase, se establece explícitamente que opcionalmente se puede incluir la palabra reservada static para hacer ese campo común entre todos los objetos de esa clase. A este tipo de campos se les denomina campos estáticos, campos de clase o variables de clase.\n\nEl resumen de la unidad también confirma que Static es la palabra reservada que convierte la visibilidad en un campo común entre todos los objetos de esa clase.\n\nLas opciones B y C son falsas, ya que getter y setter no son palabras reservadas para definir campos comunes, sino nombres habituales para los métodos observadores y modificadores.\n\nAl ser correcta la opción A, la opción D queda lógicamente descartada."
  },
  {
    q: "¿Es posible cambiar el tamaño de un array durante su ejecución?",
    options: [
      "Sí.",
      "Sí, solo cuando tenga un primer valor asignado.",
      "Sí, en cualquier momento.",
      "No, solo se puede indicar su tamaño en la declaración inicial."
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D. No, solo se puede indicar su tamaño en la declaración inicial.\n\nSegún el material de estudio, concretamente en el resumen dedicado a las estructuras de almacenamiento, se establece de forma explícita que los arrays son objetos estáticos y secuenciales, y no es posible cambiar su tipo de datos ni su tamaño para incrementarlo o decrementarlo en ejecución.\n\nEl temario define al array como una estructura que contiene un número fijo de valores. Por tanto, si durante el programa se necesita añadir o eliminar elementos superando esa capacidad, la única solución es crear un nuevo array con un tamaño distinto y copiar los datos del anterior.\n\nLas opciones A, B y C son falsas porque afirman que sí es posible cambiar dinámicamente el tamaño del mismo array, lo cual contradice su naturaleza estática.\n\nPara disponer de estructuras dinámicas, el temario indica que se deben usar colecciones como ArrayList o LinkedList."
  },
  {
    q: "¿Qué es una colección?",
    options: [
      "Una estructura estática que almacena elementos de forma secuencial con un tamaño ilimitado de valores.",
      "Una estructura estática que almacena elementos con un tamaño limitado de valores.",
      "Una estructura dinámica que almacena un grupo de elementos limitado.",
      "Una estructura dinámica que almacena un grupo de elementos ilimitado."
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D. Una estructura dinámica que almacena un grupo de elementos ilimitado.\n\nSegún el material de estudio, concretamente en el resumen dedicado a las colecciones, se define textualmente que las colecciones son estructuras dinámicas de un tamaño ilimitado que facilitan el tratamiento de un conjunto de valores. La teoría destaca que permiten agrupar elementos de una misma tipología y variar su tamaño según las necesidades del programa en tiempo de ejecución.\n\nLas opciones A y B son falsas, ya que definen a la colección como una estructura estática. El temario especifica que la estructura estática corresponde a los arrays.\n\nLa opción C es falsa, debido a que indica que el grupo de elementos es limitado, cuando precisamente una de las principales ventajas de las colecciones es su tamaño dinámico e ilimitado.\n\nPor ello, la opción correcta es la D."
  },
  {
    q: "¿Qué es una excepción?",
    options: [
      "Un error producido en tiempo de ejecución y que altera el flujo normal del programa.",
      "Un evento producido en tiempo de compilación y que altera el flujo normal del programa.",
      "Un código excepcional que se usa cuando se produce un evento.",
      "Un código excepcional que se usa en casos especiales."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. Un error producido en tiempo de ejecución y que altera el flujo normal del programa.\n\nSegún el material de estudio, concretamente en el resumen sobre el control y manejo de excepciones, se establece literalmente que las excepciones son eventos producidos por un error que alteran el flujo normal de ejecución. La teoría detalla además que se trata de eventos ante situaciones no previstas por errores funcionales o lógicos y que se producen en tiempo de ejecución.\n\nLa opción B es falsa, ya que indica que el error se produce en tiempo de compilación, cuando el temario subraya que las excepciones se manifiestan en tiempo de ejecución.\n\nLas opciones C y D son falsas porque definen la excepción como un código, cuando en realidad la excepción es el evento anómalo en sí. El código que utiliza el programador para manejarla es la estructura try/catch/finally.\n\nPor tanto, la respuesta correcta es la A."
  },
  {
    q: "¿Qué tipo de colección hace uso de una clave como identificador?",
    options: [
      "HashMap.",
      "ArrayList.",
      "HashSet.",
      "ArrayDeque."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. HashMap.\n\nSegún el material de estudio, concretamente en el apartado dedicado a la interfaz Map, se establece de forma explícita que este tipo de estructura requiere hacer uso de un identificador para cada elemento, denominado clave-valor. El temario detalla que HashMap es una de las principales colecciones que implementan esta interfaz, guardando los datos a modo de diccionario donde la clave asocia de forma única a cada elemento.\n\nLa opción B es falsa, ya que ArrayList pertenece a la interfaz List y su acceso es secuencial e indexado, sin claves.\n\nLa opción C es falsa, debido a que HashSet forma parte de Set, cuya principal característica es no permitir duplicados.\n\nLa opción D es falsa, porque ArrayDeque implementa Queue y se utiliza para estructuras tipo cola o pila, no para almacenar elementos mediante claves.\n\nPor ello, la respuesta correcta es la A."
  },
  {
    q: "Al capturar una excepción que realiza este método printStackTrace()",
    options: [
      "Imprime la causa del error.",
      "Obtiene el código de error de la excepción",
      "Obtiene el mensaje de la excepción",
      "Imprime el flujo de llamadas donde ocurrió el error."
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D. Imprime el flujo de llamadas donde ocurrió el error.\n\nSegún el material de estudio, concretamente en el apartado sobre los miembros de una excepción, se detalla que la función del método printStackTrace() es imprimir todo el flujo de llamadas a los métodos hasta donde se ha producido el error.\n\nLa opción A es falsa, ya que para obtener la causa del error se utiliza el método getCause().\n\nLa opción C es falsa, debido a que el mensaje de la excepción se obtiene mediante getMessage().\n\nLa opción B es falsa, porque printStackTrace() no extrae un código de error, sino la traza o historial de llamadas.\n\nPor tanto, la respuesta correcta es la D."
  },
  {
    q: "Código traducido para que pueda ser interpretado por el microprocesador:",
    options: [
      "Código fuente.",
      "Código máquina.",
      "Código intermedio.",
      "Todas las anteriores son incorrectas."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. Código máquina.\n\nSegún el material de estudio, concretamente en el apartado de conceptos fundamentales sobre lenguajes de programación, se define literalmente al código máquina o código objeto como el código traducido para que pueda ser interpretado por el microprocesador.\n\nLa opción A es falsa, ya que el código fuente es el programa escrito en un lenguaje de alto nivel, cercano al lenguaje humano, y no reconocido directamente por la computadora sin traducción.\n\nLa opción C es falsa, debido a que el código intermedio, como el bytecode en Java, no se puede ejecutar directamente en el sistema operativo y requiere una segunda traducción o interpretación mediante una máquina virtual.\n\nAl ser correcta la opción B, la opción D queda descartada."
  },
  {
    q: "Coloca cada componente horizontalmente de izquierda a derecha. Si sobrepasa la fila comienza en la siguiente.:",
    options: [
      "BorderLayout.",
      "CardLayout.",
      "FlowLayout.",
      "GridLayout."
    ],
    correct: 2,
    explanation: "La respuesta correcta es la C. FlowLayout.\n\nSegún el material de estudio, concretamente en el apartado dedicado a los layouts o manejadores de componentes, se define de forma literal que FlowLayout coloca cada componente horizontalmente de izquierda a derecha y, si sobrepasa la fila, comienza en la siguiente.\n\nLa opción A es falsa, ya que BorderLayout permite colocar elementos en el centro y en los cuatro bordes.\n\nLa opción B es falsa, debido a que CardLayout gestiona los componentes en el mismo espacio mostrando uno cada vez.\n\nLa opción D es falsa, porque GridLayout distribuye los elementos en una tabla de filas y columnas, no con un flujo libre de línea.\n\nPor ello, la respuesta correcta es la C."
  },
  {
    q: "Como podemos capturar una excepción",
    options: [
      "Incluir el código que puede provocar una excepción dentro del bloque try.",
      "Incluir el código que puede provocar una excepción dentro del bloque catch.",
      "Incluir el código que puede provocar una excepción dentro del bloque finally.",
      "Incluir el código que puede provocar una excepción dentro de un método exclusivo."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. Incluir el código que puede provocar una excepción dentro del bloque try.\n\nSegún el material de estudio, concretamente en el apartado de captura de excepciones, para capturar y tratar una excepción se debe hacer uso de la estructura try/catch/finally. La teoría especifica de forma literal que dentro de try se pondrá todo el código que puede producir el error.\n\nLa opción B es falsa, ya que el bloque catch está destinado al tratamiento del error una vez capturado, no a contener el código que lo provoca.\n\nLa opción C es falsa, debido a que finally se usa para el código que debe ejecutarse siempre, se produzca o no una excepción.\n\nLa opción D es falsa, porque incluir el código en un método exclusivo no forma parte del mecanismo de captura de excepciones en Java.\n\nPor ello, la respuesta correcta es la A."
  },
  {
    q: "El código fuente en java se identifica por:",
    options: [
      "Usar la extensión .class",
      "Usar la extensión .doc",
      "Usar la extensión .ear",
      "Usar la extensión .java"
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D. Usar la extensión .java.\n\nSegún el material de estudio, concretamente en el apartado dedicado a los tipos de archivos empleados, se establece de forma literal que cuando utilizamos Java, el código fuente debe ser almacenado en un archivo de texto plano cuya extensión sea .java.\n\nLa opción A es falsa, ya que la extensión .class identifica al código intermedio o bytecode generado tras compilar el código fuente.\n\nLa opción C es falsa, debido a que la extensión .ear se utiliza para empaquetar módulos en aplicaciones empresariales.\n\nLa opción B es falsa porque .doc es una extensión ajena a los archivos empleados para programar en Java.\n\nPor tanto, la respuesta correcta es la D."
  },
  {
    q: "El código intermedio compilado en java se identifica por:",
    options: [
      "Usar la extensión .class",
      "Usar la extensión .doc",
      "Usar la extensión .ear",
      "Usar la extensión .java"
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. Usar la extensión .class.\n\nSegún el material de estudio, concretamente en el apartado dedicado a los tipos de archivos empleados, se establece de forma literal que al compilar con éxito un programa Java se devolverá un archivo que contenga código intermedio o bytecode cuya extensión será .class.\n\nLa opción B es falsa porque .doc no corresponde a ningún tipo de archivo de programación Java.\n\nLa opción C es falsa, ya que .ear se emplea para empaquetar módulos empresariales y no para identificar el código intermedio.\n\nLa opción D es falsa, debido a que .java se utiliza para identificar el código fuente original.\n\nPor ello, la respuesta correcta es la A."
  },
  {
    q: "El Pseudocódigo es",
    options: [
      "Un lenguaje de programación",
      "Un lenguaje descriptivo para desarrollar algoritmos.",
      "Código binario o hexadecimal.",
      "Una estructura de control."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. Un lenguaje descriptivo para desarrollar algoritmos.\n\nSegún el material de estudio, concretamente en los apartados dedicados al pseudocódigo, se define como un lenguaje intermedio similar al lenguaje natural cuyo objetivo principal es desarrollar algoritmos. La teoría detalla que permite describir y estructurar de manera clara la lógica de un programa antes de pasarlo a un lenguaje de programación específico.\n\nLa opción A es falsa, ya que el temario especifica expresamente que el pseudocódigo no es un lenguaje de programación.\n\nLa opción C es falsa, debido a que el pseudocódigo no tiene una traducción directa a código binario y no se ejecuta por sí mismo.\n\nLa opción D es falsa, porque el pseudocódigo utiliza estructuras de control, pero no es una estructura de control en sí mismo.\n\nPor tanto, la respuesta correcta es la B."
  },
  {
    q: "En la utilización de los sistemas de ficheros, ¿Qué hace el método listFiles()?",
    options: [
      "Comprueba si la ruta existe.",
      "Comprueba si es un directorio",
      "Obtiene un listado de ficheros que hay en la ruta.",
      "Obtiene el directorio padre."
    ],
    correct: 2,
    explanation: "La respuesta correcta es la C. Obtiene un listado de ficheros que hay en la ruta.\n\nSegún el material de estudio, concretamente en las tablas que detallan las operaciones y métodos de la clase File, se establece de forma explícita que el método listFiles() obtiene un listado de tipo File de los ficheros que hay en la ruta.\n\nLa opción A es falsa, ya que para comprobar si la ruta existe se utiliza exists().\n\nLa opción B es falsa, debido a que para comprobar si una ruta corresponde a un directorio se usa isDirectory().\n\nLa opción D es falsa, porque el método empleado para obtener el directorio padre es getParent().\n\nPor ello, la respuesta correcta es la C."
  },
  {
    q: "En una aplicación en java:",
    options: [
      "Tiene que haber una clase denominada .x",
      "Es obligatorio usar paquetes.",
      "Tiene que haber un método main.",
      "Puede no haber ninguna clase."
    ],
    correct: 2,
    explanation: "La respuesta correcta es la C. Tiene que haber un método main.\n\nSegún el material de estudio, concretamente en el apartado dedicado al método main, se establece explícitamente que cualquier aplicación debe tener un método main en una clase para indicar el punto de inicio. La teoría detalla que todos los programas en Java necesitan este punto de entrada para comenzar su ejecución.\n\nLa opción A es falsa, ya que en ningún punto del temario se exige una clase denominada .x.\n\nLa opción B es falsa, debido a que aunque los paquetes son recomendables para organizar el proyecto, no son obligatorios para que una aplicación básica pueda ejecutarse.\n\nLa opción D es falsa, porque en Java todo el código debe estar dentro de una clase.\n\nPor ello, la respuesta correcta es la C."
  },
  {
    q: "Es habitual trabajar directamente con ficheros de tipo de datos",
    options: [
      "De bytes o caracteres.",
      "De enteros.",
      "De cadena de caracteres.",
      "De hexadecimal."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. De bytes o caracteres.\n\nSegún el material de estudio, concretamente en los apartados dedicados a los tipos de flujo y los tipos de ficheros, se establece de forma explícita que la clasificación principal de los flujos para el manejo de información se divide en flujos de bytes y flujos de caracteres.\n\nLa opción C es incompleta, ya que aunque menciona las cadenas de caracteres, omite los ficheros de bytes, que son igualmente fundamentales.\n\nLas opciones B y D son falsas, puesto que enteros y hexadecimal no representan la clasificación base de los ficheros o flujos, aunque dentro de un fichero binario puedan almacenarse datos enteros.\n\nPor tanto, la respuesta correcta es la A."
  },
  {
    q: "Estos, char, int, boolean y double, son:",
    options: [
      "Constantes.",
      "Tipos de datos primitivos.",
      "Operadores.",
      "Ninguna de las anteriores."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. Tipos de datos primitivos.\n\nSegún el material de estudio, concretamente en los apartados dedicados a los tipos de datos primitivos, se establece de forma explícita que int, double, char y boolean pertenecen a esta categoría básica de datos definida en el lenguaje por defecto.\n\nLa opción A es falsa, ya que las constantes son elementos que mantienen un valor fijo y se declaran usando variables inmutables, pero no son tipos de datos en sí.\n\nLa opción C es falsa, debido a que los operadores sirven para realizar operaciones aritméticas, lógicas o relacionales, no para definir el tipo de la información.\n\nAl ser correcta la opción B, la opción D queda descartada."
  },
  {
    q: "Indica que controlador permite introducir texto en un campo",
    options: [
      "Button.",
      "Label.",
      "Checkbox.",
      "TextField."
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D. TextField.\n\nSegún el material de estudio, concretamente en los apartados dedicados a los controles de interfaces gráficas, se define de forma literal al componente TextField como un campo para introducir texto.\n\nLa opción A es falsa, ya que Button es un botón destinado a realizar acciones al hacer clic.\n\nLa opción B es falsa, debido a que Label es una etiqueta de información usada para mostrar texto, no para introducirlo.\n\nLa opción C es falsa, porque Checkbox es un botón de selección que permite marcar o desmarcar opciones, no escribir texto.\n\nPor tanto, la respuesta correcta es la D."
  },
  {
    q: "La estructura basada en bucles es:",
    options: [
      "Secuencial.",
      "Alternativa.",
      "Iterativa.",
      "Ninguna de las anteriores."
    ],
    correct: 2,
    explanation: "La respuesta correcta es la C. Iterativa.\n\nSegún el material de estudio, concretamente en los apartados dedicados a las estructuras de control, se establece de forma explícita que la estructura iterativa es la que crea un bucle en el que se repetirán las diferentes instrucciones mientras se cumpla una condición propuesta. El temario también se refiere a ellas como estructuras de repetición o bucles, como for, while o do while.\n\nLa opción A es falsa, ya que la estructura secuencial consiste simplemente en ejecutar una instrucción tras otra siguiendo el orden preasignado.\n\nLa opción B es falsa, debido a que la estructura alternativa corresponde a las condicionales como if/else o switch, que seleccionan un camino pero no repiten código.\n\nAl ser correcta la opción C, la opción D queda lógicamente descartada."
  },
  {
    q: "La estructura de una clase está compuesta por:",
    options: [
      "Solo variables",
      "Solo métodos",
      "Campos y métodos.",
      "Métodos y funciones."
    ],
    correct: 2,
    explanation: "La respuesta correcta es la C. Campos y métodos.\n\nSegún el material de estudio, concretamente en el apartado dedicado a la estructura y miembros de una clase, se establece explícitamente que las clases se componen de dos partes: campos y métodos. La teoría detalla que los campos o atributos permiten guardar la información y propiedades que debe contener la clase, mientras que los métodos dotan de acciones a esa clase haciendo uso de dichos datos.\n\nLas opciones A y B son falsas, ya que afirmar que una clase está compuesta solo por variables o solo por métodos es incompleto.\n\nLa opción D es falsa, debido a que métodos y funciones hacen referencia a la misma categoría de comportamiento y omiten la parte estructural de almacenamiento de datos."
  },
  {
    q: "La estructura if",
    options: [
      "Permite hacer saltos incondicionales",
      "Permite ejecutar una parte de código según una condición.",
      "Permite ejecutar varias veces una parte de código.",
      "Solo se ejecuta una vez."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. Permite ejecutar una parte de código según una condición.\n\nSegún el material de estudio, concretamente en el apartado dedicado a las estructuras de selección, la sentencia if sirve para evaluar una condición y, dependiendo del resultado, actuar de una cierta manera. Solo si la condición se cumple se ejecutará el bloque de instrucciones correspondiente.\n\nLa opción A es falsa, ya que los saltos incondicionales corresponden a sentencias como break y continue.\n\nLa opción C es falsa, debido a que ejecutar varias veces una parte de código corresponde a estructuras iterativas como for, while o do while.\n\nLa opción D es falsa, porque aunque un if no sea una estructura repetitiva, su función no es simplemente ejecutarse una vez, sino evaluar una condición."
  },
  {
    q: "La notación Big-0",
    options: [
      "Es un tipo de dato",
      "Permite medir la complejidad algorítmica.",
      "Es una herramienta para calcular los usuarios que puede soportar una aplicación",
      "Es una estructura de programación"
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. Permite medir la complejidad algorítmica.\n\nSegún el material de estudio, concretamente en los apartados dedicados a la recursividad y complejidad algorítmica, se establece de forma explícita que la notación Big-O es la unidad de medida para estudiar el consumo de recursos de la complejidad algorítmica. Esta notación se emplea para valorar cómo se comporta un algoritmo en función del tamaño de los datos de entrada.\n\nLa opción A es falsa, ya que un tipo de dato sirve para definir el formato de la información almacenada.\n\nLa opción C es falsa, debido a que Big-O no es una herramienta práctica para calcular usuarios concurrentes.\n\nLa opción D es falsa, porque no es una estructura de programación, sino una métrica."
  },
  {
    q: "Las clases abstractas:",
    options: [
      "Pueden ser instanciadas normalmente.",
      "Pueden ser instanciadas per requieren de la palabra reservada abstract.",
      "No puede ser instanciada ni empleada de otro modo.",
      "No puede ser instanciada, pero sí empleada para la herencia."
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D. No puede ser instanciada, pero sí empleada para la herencia.\n\nSegún el material de estudio, concretamente en los apartados dedicados a las clases y métodos abstractos, se establece explícitamente que de una clase abstracta nunca se generan instancias. La teoría detalla que este tipo de clases sirve exclusivamente para la herencia, actuando como plantilla o superclase para indicar cómo deben implementarse los métodos en las clases hijas.\n\nLas opciones A y B son falsas, ya que una clase abstracta no puede instanciarse bajo ninguna circunstancia.\n\nLa opción C es falsa, debido a que aunque no puede instanciarse, sí puede y debe emplearse como base para la herencia."
  },
  {
    q: "No es una forma de polimorfismo:",
    options: [
      "Asignación polimorfa.",
      "Ejecución polimorfa.",
      "Herencia polimorfa.",
      "Todas las anteriores son incorrectas."
    ],
    correct: 2,
    explanation: "La respuesta correcta es la C. Herencia polimorfa.\n\nSegún el material de estudio, concretamente en los apartados dedicados al polimorfismo, se establece de forma explícita que solo existen dos formas de polimorfismo: la asignación polimorfa y la ejecución polimorfa. Aunque el polimorfismo está estrechamente relacionado con la herencia, el concepto de herencia polimorfa no existe como forma reconocida.\n\nLa opción A es falsa, ya que sí es una forma válida de polimorfismo.\n\nLa opción B es falsa, debido a que también es una forma válida.\n\nAl existir una opción inventada, la opción D queda descartada."
  },
  {
    q: "Para establecer cualquier conexión a una base de datos desde Java, es necesario:",
    options: [
      "Emplear un driver específico.",
      "Emplear el objeto statement.",
      "Emplear una librería con ficheros .iso.",
      "Todas las anteriores son incorrectas."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. Emplear un driver específico.\n\nSegún el material de estudio, concretamente en el apartado dedicado al establecimiento de la conexión, se establece literalmente que para establecer cualquier conexión a una base de datos desde Java es necesario usar un driver específico dependiendo del tipo de base de datos y proveedor.\n\nLa opción B es falsa, ya que el objeto Statement no se utiliza para establecer la conexión inicial, sino para operar con la base de datos una vez conectados.\n\nLa opción C es falsa, debido a que el temario especifica que los drivers son librerías en ficheros .jar, no .iso.\n\nPor ello, la respuesta correcta es la A."
  },
  {
    q: "Para indicar a una clase que se almacene a una base de datos orientada a objetos, usaremos la etiqueta.",
    options: [
      "@Entity",
      "@Embedded",
      "@Transient",
      "@Id"
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. @Entity.\n\nSegún el material de estudio, concretamente en el apartado dedicado a las clases persistentes, se establece de forma literal que para que la clase sea almacenada se tendrá que indicar la etiqueta @Entity antes de la definición de la clase. Esta anotación sirve para definir una clase como persistente dentro de la base de datos.\n\nLa opción B es falsa, ya que @Embedded se utiliza para incrustar una clase dentro de otra como campo.\n\nLa opción C es falsa, debido a que @Transient indica que un campo no se guardará en la base de datos.\n\nLa opción D es falsa, porque @Id se usa para definir el identificador único o clave primaria de un campo."
  },
  {
    q: "Para montar la cadena de conexión ¿Que datos necesitamos?",
    options: [
      "Solo el nombre de la base de datos.",
      "La URL de la base de datos, el usuario y la contraseña.",
      "El nombre de la base de datos y la tabla que queremos consultar.",
      "No hace falta ningún dato, el driver ya dispone de los datos para conectarse."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. La URL de la base de datos, el usuario y la contraseña.\n\nSegún el material de estudio, tanto en bases de datos orientadas a objetos como en relacionales, se necesitan estos datos fundamentales para poder conectarse. La teoría especifica que la conexión se crea haciendo uso de la URL, el usuario y la contraseña.\n\nLa opción A es falsa, ya que solo el nombre de la base de datos es insuficiente.\n\nLa opción C es falsa, debido a que la tabla que queremos consultar no forma parte de los parámetros de conexión, sino de las sentencias SQL posteriores.\n\nLa opción D es falsa, porque el driver no conoce automáticamente los datos concretos de conexión del servidor."
  },
  {
    q: "Podemos decir de la herencia:",
    options: [
      "Es una relación jerárquica entre una clase padre y una clase hija.",
      "En java solo se puede heredar de una superclase o clase padre.",
      "Las clases hijas o subclases heredan toda la funcionalidad de la clase padre.",
      "Todas las anteriores son correctas"
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D. Todas las anteriores son correctas.\n\nSegún el material de estudio, concretamente en el apartado dedicado a la herencia, todas las afirmaciones expuestas son ciertas. La herencia se define como una relación jerárquica entre una clase padre y una clase hija, en Java solo es posible una herencia simple de una única clase, y las clases hijas heredan la funcionalidad de la clase padre.\n\nLa opción A es correcta porque describe la naturaleza jerárquica de la herencia.\n\nLa opción B es correcta ya que Java no permite herencia múltiple entre clases.\n\nLa opción C es correcta porque las subclases heredan la funcionalidad de la superclase.\n\nAl ser válidas las tres afirmaciones, la respuesta global correcta es la D."
  },
  {
    q: "Que campos de una clase no se guardaran en una base de datos orientada a objetos",
    options: [
      "Todos los campos se guardan siempre.",
      "Los campos que se declaren como final, static, transient o lleve la etiqueta @Transient",
      "Los que tengan visibilidad privada.",
      "Los que lleven la etiqueta @FieldNotIncluded."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. Los campos que se declaren como final, static, transient o lleve la etiqueta @Transient.\n\nSegún el material de estudio, concretamente en el apartado dedicado a los campos persistentes, se establece de forma explícita que todos los campos de una clase se guardarán en la base de datos por defecto, a excepción de aquellos declarados como final, static o transient, o si llevan la etiqueta @Transient.\n\nLa opción A es falsa, ya que el propio temario contempla excepciones.\n\nLa opción C es falsa, debido a que tener visibilidad privada no impide que el campo se persista; de hecho, suele ser la convención recomendada.\n\nLa opción D es falsa, porque @FieldNotIncluded no es una anotación estándar válida en JPA."
  },
  {
    q: "Que tipos de recursividad existen:",
    options: [
      "Simple, multiple, cruzada o anidada.",
      "Simple, multiple, cruzada o anillada.",
      "Doble, unificada, indirecta o anillada.",
      "Doble, anillada, simple o cruzada."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. Simple, multiple, cruzada o anidada.\n\nSegún el material de estudio, concretamente en el apartado dedicado a los tipos de recursividad, se estipula de forma explícita que existen cuatro tipos principales: recursividad simple, múltiple, cruzada o indirecta, y anidada.\n\nLas opciones B, C y D son falsas porque introducen clasificaciones inventadas o erróneas, como anillada, doble o unificada, que no forman parte de la clasificación oficial."
  },
  {
    q: "Queremos realizar las acciones de un semáforo, Verde para continuar, Amarillo y Rojo para parar. ¿Cómo se puede hacer?",
    options: [
      "Con una estructura switch",
      "Con una estructura if-else",
      "Con una estructura if-else if",
      "Todas las anteriores son correctas."
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D. Todas las anteriores son correctas.\n\nSegún el material de estudio, concretamente en los apartados dedicados a las estructuras de selección o alternativa, cualquiera de las tres opciones propuestas sirve para implementar la lógica de un semáforo.\n\nLa opción A es correcta porque switch permite evaluar el valor de una variable y definir distintos casos.\n\nLa opción B es correcta porque if-else permite evaluar una condición principal y una alternativa.\n\nLa opción C es correcta porque if-else if permite encadenar varias condiciones específicas.\n\nAl ser válidas las tres estructuras, la respuesta correcta es la D."
  },
  {
    q: "Queremos sumar los 10 primeros números para que dé como resultado 55 ¿Qué código es correcto?",
    options: [
      "for (int i = 1; i <= 10; i++) { resultado += i; }",
      "int i=1; while(i<10) { resultado += i; }",
      "int i=1;do { i++; resultado +=i; } while(i<=10);",
      "Todas las anteriores son correctas."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. for (int i = 1; i <= 10; i++) { resultado += i; }.\n\nSegún el material de estudio y los ejemplos prácticos de sumas iterativas, esta es la única opción que implementa correctamente la lógica. El bucle for inicializa i en 1, continúa mientras i sea menor o igual a 10 y acumula correctamente los valores del 1 al 10.\n\nLa opción B es falsa porque el bucle while carece de incremento dentro del bloque, lo que provocaría un bucle infinito.\n\nLa opción C es falsa porque incrementa i antes de sumar, perdiéndose el valor 1 y alterando la lógica del resultado.\n\nAl ser erróneas B y C, la opción D queda descartada."
  },
  {
    q: "Se considera la plantilla o estructura del elemento principal de POO:",
    options: [
      "Clase.",
      "Campo.",
      "Objeto.",
      "Ninguna de las anteriores es correcta."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. Clase.\n\nSegún el material de estudio, concretamente en los apartados dedicados al concepto de clase, se establece de forma explícita que la clase es el elemento principal de la programación orientada a objetos y funciona como la plantilla o estructura con la cual se crean e instancian los objetos.\n\nLa opción B es falsa, ya que el campo es solo un elemento interno de la clase.\n\nLa opción C es falsa, debido a que el objeto es la instanciación práctica de la clase, no su plantilla.\n\nAl ser correcta la opción A, la opción D queda descartada."
  },
  {
    q: "Se puede decir de un constructor que...",
    options: [
      "Se encarga de crear instancias de objetos.",
      "Se encarga de destruir instancias de objetos.",
      "Un método personalizado que realizar una función concreta, por ejemplo, una suma.",
      "Es un atributo de una clase."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. Se encarga de crear instancias de objetos.\n\nSegún el material de estudio, un constructor se define como un tipo especial de método que pertenece a una clase concreta y se utiliza para instanciar objetos que pertenecen a esta. También se describe como la subrutina que permite instanciar objetos a partir de una clase.\n\nLa opción B es falsa, ya que destruir objetos corresponde al concepto de destructor, que en Java se sustituye en la práctica por el recolector de basura.\n\nLa opción C es falsa, porque eso describe a un método personalizado, no a un constructor.\n\nLa opción D es falsa, debido a que un constructor es un método especial, no un atributo."
  },
  {
    q: "Si queremos acceder al primer elemento de un array, usaremos...",
    options: [
      "array[1]",
      "array[array.length]",
      "array[0]",
      "array[1][1]"
    ],
    correct: 2,
    explanation: "La respuesta correcta es la C. array[0].\n\nSegún el material de estudio, concretamente en los apartados dedicados al acceso y recorrido de arrays, se establece de forma explícita que el primer elemento tiene la posición 0. El índice de un array siempre comienza en 0 y termina en la cantidad total de elementos menos uno.\n\nLa opción A es falsa, ya que array[1] accede al segundo elemento.\n\nLa opción B es falsa, debido a que array.length devuelve el tamaño total, pero el último índice válido es length - 1.\n\nLa opción D es falsa porque corresponde a la sintaxis de un array multidimensional y, aun así, no señalaría el primer elemento absoluto."
  },
  {
    q: "Todas las excepciones deben de heredar de:",
    options: [
      "La clase que contiene el método main o cualquier subclase.",
      "La clase Throwable o cualquier subclase.",
      "La clase System o cualquier subclase.",
      "Ninguna de las anteriores."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. La clase Throwable o cualquier subclase.\n\nSegún el material de estudio, concretamente en el apartado dedicado a la jerarquía de excepciones, se establece de forma explícita que todas las excepciones tienen una jerarquía usando como raíz java.lang.Throwable y por debajo Exception y Error. La teoría detalla que, si se necesita definir una nueva excepción, esta ha de heredar obligatoriamente de Throwable o cualquiera de sus hijos.\n\nLa opción A es falsa, ya que la clase que contiene el método main solo actúa como punto de entrada del programa.\n\nLa opción C es falsa, debido a que System se emplea para el manejo de entrada y salida estándar, no para la jerarquía de excepciones.\n\nAl ser correcta la opción B, la opción D queda descartada."
  },
  {
    q: "TreeSet",
    options: [
      "No existe este tipo de colección",
      "Es una colección que permite tener elementos duplicados",
      "Los datos se organizan en forma de árbol jerárquico",
      "Usa la interfaz map."
    ],
    correct: 2,
    explanation: "La respuesta correcta es la C. Los datos se organizan en forma de árbol jerárquico.\n\nSegún el material de estudio, concretamente en el apartado dedicado a las colecciones, se establece de forma explícita que TreeSet es una estructura en árbol binario. La teoría detalla que este tipo de estructura organiza jerárquicamente sus elementos y los mantiene ordenados según sus valores o un criterio definido.\n\nLa opción A es falsa, ya que TreeSet es una colección existente y ampliamente descrita en Java.\n\nLa opción B es falsa, debido a que al pertenecer a Set no permite elementos duplicados.\n\nLa opción D es falsa, porque TreeSet no usa Map, sino la interfaz Set."
  },
  {
    q: "Un caso base es",
    options: [
      "Una plantilla para hacer recursividad",
      "Una condición de terminación de la recursividad.",
      "Un ejemplo de recursividad.",
      "Ninguna de las anteriores"
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. Una condición de terminación de la recursividad.\n\nSegún el material de estudio, concretamente en los apartados dedicados a la recursividad, se establece de forma explícita que al dividir un problema recursivo en subproblemas más pequeños es necesario plantear una condición de terminación para esos casos más pequeños, denominada caso base. El glosario también lo define como la parte de la recursividad que hace que termine el flujo de llamadas para evitar bucles infinitos.\n\nLa opción A es falsa, ya que no es una plantilla, sino una condición lógica concreta.\n\nLa opción C es falsa, debido a que no es un ejemplo, sino un componente estructural obligatorio.\n\nAl ser correcta la opción B, la opción D queda descartada."
  },
  {
    q: "Una aplicación...",
    options: [
      "No necesita manejar información.",
      "Necesita el manejo de información dependiendo de la funcionalidad.",
      "Necesita el manejo de información existiendo solo una entrada de datos.",
      "Necesita el manejo de información existiendo una entrada y salida de datos."
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D. Necesita el manejo de información existiendo una entrada y salida de datos.\n\nSegún el material de estudio, concretamente en el resumen sobre estructuras de control, se establece de forma literal que cualquier programa necesita del manejo de información, siendo necesaria una entrada por donde recibe los datos y una salida para mostrar los datos hacia el usuario. La teoría enfatiza que todo programa interactúa con elementos externos tanto para entrada como para salida de información.\n\nLa opción A es falsa, ya que contradice el principio básico de que cualquier programa necesita manejar información.\n\nLa opción B es falsa, debido a que el manejo de información no es opcional, sino general a cualquier programa.\n\nLa opción C es falsa, porque ignora que además de entrada debe existir una salida de datos.\n\nPor ello, la respuesta correcta es la D."
  }
]
        },

        unidad1: {
          name: "Unidad 1: Introducción a la programación",
          questions: [
  {
    q: "Acoplamiento patológico:",
    options: [
      "Se produce siempre que entre dos o más módulos se usen las mismas fuentes externas de datos.",
      "Se produce siempre que los módulos usen los mismos datos globales.",
      "Se produce siempre que un módulo acceda a otro para leer o modificar los datos internos del último.",
      "Todas las anteriores son correctas."
    ],
    correct: 2,
    explanation: "La respuesta correcta es la C. Se produce siempre que un módulo acceda a otro para leer o modificar los datos internos del último.\nSegún el material de estudio, concretamente en el apartado dedicado a la cohesión y el acoplamiento dentro de la programación modular, el acoplamiento patológico o por contenido se define explícitamente como aquel que \"se produce siempre que un módulo acceda a otro para leer o modificar los datos internos del último\".\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que describe el acoplamiento externo, el cual ocurre cuando dos o más módulos usan las mismas fuentes externas de datos.\nLa opción B es falsa, debido a que define el acoplamiento global, que se da siempre que los módulos usan los mismos datos globales.\nAl ser únicamente correcta la C para el término consultado, la opción D también es incorrecta."
  },
  {
    q: "Dentro de la simbología de los diagramas de flujo cuál de estas afirmaciones es falsa:",
    options: [
      "Las operaciones que se vayan realizando deben de seguir un orden en concreto, y este orden se indica con flechas.",
      "Las decisiones se indican en un rombo donde pondremos tantas líneas de flujo como alternativas finales tengamos.",
      "Las operaciones de cálculo interno del programa se describen con una bandera.",
      "Cada uno de los diagramas de flujo comienzan y terminan con terminal que se representa con un óvalo o elipse."
    ],
    correct: 2,
    explanation: "La respuesta correcta es la C. Las operaciones de cálculo interno del programa se describen con una bandera.\nEsta afirmación es la falsa porque, según el material de estudio correspondiente a la simbología de los diagramas de flujo, \"las operaciones de cálculo interno del programa se describen con un rectángulo\", no con una bandera.\nA modo de aclaración:\nLa opción A es verdadera.\nLa opción B es verdadera.\nLa opción D es verdadera."
  },
  {
    q: "El valor Booleano:",
    options: [
      "Es numérico.",
      "Es secuencial.",
      "Es modular.",
      "Ninguna de las anteriores."
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D. Ninguna de las anteriores.\nSegún el material de estudio, un valor Booleano se define como un tipo con dos valores: verdadero o falso.\nAclaraciones:\nLa opción A es falsa.\nLa opción B es falsa.\nLa opción C es falsa."
  },
  {
    q: "En la cohesión comunicacional:",
    options: [
      "Los elementos software que constituyen el módulo tienen una sola tarea definida.",
      "La salida de una instrucción debe de coincidir de manera estricta con la entrada.",
      "Conviven varias actividades paralelas que no siguen un orden específico y que comparten los mismos datos de entrada y salida.",
      "Ninguna de las anteriores es correcta."
    ],
    correct: 2,
    explanation: "La respuesta correcta es la C. Conviven varias actividades paralelas que no siguen un orden específico y que comparten los mismos datos de entrada y salida.\nSegún el material de estudio, se define literalmente así.\nAclaraciones:\nLa opción A es cohesión funcional.\nLa opción B es cohesión secuencial.\nLa opción D es incorrecta."
  },
  {
    q: "En la cohesión lógica:",
    options: [
      "Los elementos software que constituyen el módulo tienen una sola tarea definida.",
      "La salida de una instrucción debe de coincidir de manera estricta con la entrada.",
      "Conviven varias actividades paralelas que no siguen un orden específico y que comparten los mismos datos de entrada y salida.",
      "Ninguna de las anteriores."
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D. Ninguna de las anteriores es correcta.\nSegún el material de estudio, la cohesión lógica se define como aquella en la que los elementos están destinados a realizar actividades de la misma categoría general.\nAclaraciones:\nLa opción A es funcional.\nLa opción B es secuencial.\nLa opción C es comunicacional."
  },
  {
    q: "Es una representación gráfica de elementos y sus relaciones:",
    options: [
      "Paradigma.",
      "Diagrama.",
      "Iteración",
      "Ninguna."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. Diagrama.\nSegún el material de estudio, un diagrama es la representación gráfica de elementos y sus relaciones.\nAclaraciones:\nLa opción A es falsa.\nLa opción C es falsa."
  },
  {
    q: "La cohesión es una cualidad de la estructura:",
    options: [
      "Secuencial.",
      "Alternativa.",
      "Iterativa.",
      "Ninguna de las anteriores."
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D.\nSegún el material de estudio, la cohesión es una cualidad de los módulos, no de estructuras de control.\nAclaraciones:\nLas otras opciones son tipos de estructuras de control."
  },
  {
    q: "La cohesión funcional, secuencial y comunicacional son cohesiones:",
    options: [
      "Procedurales.",
      "Fuertes.",
      "Débiles.",
      "Ninguna."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. Fuertes.\nSegún el material de estudio, estas cohesiones pertenecen al grupo fuerte.\nAclaraciones:\nLa opción A es incorrecta.\nLa opción C es incorrecta."
  },
  {
    q: "La estructura basada en bucles es:",
    options: [
      "Secuencial.",
      "Alternativa.",
      "Iterativa.",
      "Ninguna."
    ],
    correct: 2,
    explanation: "La respuesta correcta es la C. Iterativa.\nSegún el material de estudio, los bucles son estructuras iterativas.\nAclaraciones:\nLas demás no usan bucles."
  },
  {
    q: "La programación surgió como un intento para:",
    options: [
      "Automatizar procesos.",
      "Dividir problemas.",
      "Usar paradigmas.",
      "Ninguno."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. Automatizar procesos.\nSegún el material de estudio, surgió para automatizar tareas.\nAclaraciones:\nLa opción B es programación modular.\nLa opción C es paradigma."
  }
]
        },

        unidad2: {
          name: "Unidad 2: POO",
          questions: [
  {
    q: "De una clase podemos extraer las … que necesitemos:",
    options: [
      "Instancias.",
      "Abstracciones.",
      "Propiedades.",
      "Ninguna de las anteriores."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. Instancias.\nSegún el material de estudio, una clase actúa como un modelo o plantilla de la cual \"podemos obtener la cantidad de objetos instanciados que se requieran\".\nEl temario especifica textualmente que cada una de las instancias (u objetos) \"son los resultados específicos extraídos a partir de él\".\n\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción B es falsa, ya que la abstracción no es un elemento físico o lógico que se extraiga repetidamente de una clase, sino un mecanismo o concepto que permite reducir la complejidad de los objetos minimizando la información a representar, dejando solo los aspectos fundamentales.\nLa opción C es falsa, debido a que las propiedades son los elementos que definen los atributos y forman parte de la estructura interna (miembros) con la que se diseña la propia clase, no son el producto resultante (los objetos) que se instancian o extraen a partir de dicho modelo."
  },
  {
    q: "De una clase podemos obtener la cantidad de objetos instanciados que se requieran:",
    options: [
      "Es cierto.",
      "Es falso.",
      "Es cierto, pero el número de las instancias es limitado.",
      "Ninguno de los anteriores, las clases no se instancian."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. Es cierto.\nSegún el material de estudio, el enunciado es literalmente correcto, ya que se especifica textualmente que \"De una clase podemos obtener la cantidad de objetos instanciados que se requieran\".\nPor este motivo, una clase es considerada como una plantilla o modelo con el cual se pueden crear y definir todos esos objetos.\n\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción B es falsa, ya que el enunciado es una afirmación verdadera dentro de los conceptos básicos de la Programación Orientada a Objetos.\nLa opción C es falsa, debido a que el temario no establece que exista un límite estricto o predeterminado.\nLa opción D es falsa, porque las clases sí se instancian."
  },
  {
    q: "El encapsulamiento:",
    options: [
      "Agrupación en un mismo elemento de los datos y las operaciones relacionadas con estos.",
      "Mecanismo que permite reducir la complejidad de los objetos minimizando la información a representar, dejando solo los aspectos más relevantes",
      "Permite reutilizar el código de forma sencilla.",
      "Ninguna de las anteriores."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. Agrupación en un mismo elemento de los datos y las operaciones relacionadas con estos.\nSegún el material de estudio, el encapsulamiento se define como la \"agrupación en un mismo elemento de los datos y las operaciones relacionadas con estos\".\nSu propósito es ocultar los datos y acceder mediante interfaces.\n\nAclaraciones:\nLa opción B describe abstracción.\nLa opción C describe reutilización."
  },
  {
    q: "Elementos que actúan como variables propias de cada instancia de una clase y que definen un atributo de un objeto:",
    options: [
      "Propiedad.",
      "Método.",
      "Constructor.",
      "Ninguna de las anteriores."
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D.\nSegún el material de estudio, el término correcto es \"campo\".\n\nAclaraciones:\nLa opción A es acceso indirecto.\nLa opción B son acciones.\nLa opción C instancia objetos."
  },
  {
    q: "En el área intermedia de los diagramas de clase:",
    options: [
      "Se encuentra el Nombre de la clase.",
      "Se encuentra el Campos de la clase.",
      "Se encuentran los Métodos.",
      "Ninguna de las anteriores."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B.\nSegún el material, el área intermedia contiene los campos.\n\nEstructura:\nSuperior → nombre\nIntermedia → campos\nInferior → métodos"
  },
  {
    q: "Es el elemento principal de POO:",
    options: [
      "Clase.",
      "Campo.",
      "Objeto.",
      "Ninguna."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. Clase.\nSegún el material, la clase es el elemento principal.\n\nAclaraciones:\nCampo → atributo\nObjeto → instancia"
  },
  {
    q: "Están formados por datos primitivos:",
    options: [
      "Objetos primitivos.",
      "Objetos instanciados.",
      "Objetos simples y compuestos.",
      "Ninguna."
    ],
    correct: 2,
    explanation: "La respuesta correcta es la C.\nSegún el material, los objetos simples y compuestos contienen datos primitivos.\n\nAclaraciones:\nA es incorrecto.\nB es genérico."
  },
  {
    q: "La forma de declarar propiedades en Java:",
    options: [
      "Es sencilla y permite reutilizar el código",
      "No es sencilla, pero permite reutilizar el código.",
      "No es sencilla ni permite reutilizar el código.",
      "Todas las anteriores son incorrectas, Java no ofrece mecanismos para declararlas."
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D.\nSegún el material, Java no tiene mecanismo específico.\n\nSe usan campos + getters/setters."
  },
  {
    q: "La visibilidad pública se representa con:",
    options: [
      "+.",
      "-.",
      "#.",
      "&."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. +.\nSegún el material:\n+ → público\n- → privado\n# → protegido"
  },
  {
    q: "No es una forma de polimorfismo:",
    options: [
      "Asignación polimorfa.",
      "Ejecución polimorfa.",
      "Herencia polimorfa.",
      "Ninguna."
    ],
    correct: 2,
    explanation: "La respuesta correcta es la C.\nSegún el material, solo existen asignación y ejecución polimorfa.\n\nHerencia polimorfa no existe."
  }
]
        },

        unidad3: {
          name: "Unidad 3: Lenguajes",
          questions: [
  {
    q: ".war es una extensión que:",
    options: [
      "Almacena texto plano.",
      "Almacena bytecode.",
      "Es un archivo comprimido con ZIP.",
      "Ninguna de las anteriores es correcta."
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D. Ninguna de las anteriores es correcta.\nSegún el material de estudio, concretamente en el apartado donde se explican los tipos de archivos empleados en Java, la extensión .war (Web Application Archive) se define explícitamente como archivos que \"contienen aquellos archivos que conforman una aplicación web que se haya desarrollado con Java (Servlets, JSP, etc.) y, además, facilitan su despliegue\".\nComo esta definición no aparece en ninguna de las opciones anteriores, la correcta es la D.\nA modo de aclaración sobre a qué extensiones corresponden las demás opciones:\nLa opción A es falsa, ya que los archivos que se utilizan para almacenar el código fuente en texto plano son los que tienen la extensión .java.\nLa opción B es falsa, debido a que los archivos que contienen el código intermedio o bytecode son los que se generan con la extensión .class tras la compilación.\nLa opción C es falsa, porque el temario asocia textualmente el \"algoritmo de compresión Zip\" a los archivos con extensión .jar (Java Archive), los cuales sirven para empaquetar los .class y otros recursos."
  },
  {
    q: "Código traducido para que pueda ser interpretado por el microprocesador:",
    options: [
      "Código fuente.",
      "Código máquina.",
      "Código intermedio.",
      "Todas las anteriores son incorrectas."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. Código máquina.\nSegún el material de estudio, concretamente en los conceptos fundamentales de los lenguajes de programación, el código máquina (también llamado código objeto) se define de forma explícita como el \"código traducido para que pueda ser interpretado por el microprocesador\".\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que el código fuente se define como el \"programa en lenguaje de alto nivel, aquel cercano al lenguaje humano y no reconocido por la computadora sin pasar por traducción\".\nLa opción C es falsa, debido a que el código intermedio (como el bytecode en Java) es un código generado por el compilador que \"no se puede ejecutar directamente en el sistema operativo\", sino que requiere de un elemento especial (como una máquina virtual) para llevar a cabo una segunda traducción que la máquina finalmente pueda entender.\nAl ser correcta la opción B, la opción D queda lógicamente descartada."
  },
  {
    q: "CIL o MSIL es una forma de .NET de llamar a:",
    options: [
      "El código fuente.",
      "El código intermedio.",
      "El código máquina.",
      "Ninguno de los anteriores es correcto."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. El código intermedio.\nSegún el material de estudio, concretamente al explicar cómo funcionan los compiladores modernos, se especifica textualmente que \"CIL o MSIL es como se le denominaría al código intermedio en el mundo .NET y la máquina virtual que lo traduciría sería CLR (Common Language Runtime)\".\nEste código intermedio es el equivalente al bytecode que se utiliza en el ecosistema de Java.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa.\nLa opción C es falsa.\nAl ser correcta la opción B, la opción D queda lógicamente descartada."
  },
  {
    q: "El compilador de basura se ejecuta en varios pasos, el último de ellos es:",
    options: [
      "Compilar el código.",
      "Borrar los objetos no referenciados.",
      "Compactar el espacio usado.",
      "Marcar los objetos de eliminación."
    ],
    correct: 2,
    explanation: "La respuesta correcta es la C. Compactar el espacio usado.\nSegún el material de estudio, el proceso se ejecuta en tres pasos: marcado, borrado y compactación.\nLa compactación es el último paso.\nAclaraciones:\nLa opción A es falsa.\nLa opción B es paso intermedio.\nLa opción D es el primer paso."
  },
  {
    q: "El lenguaje informático de alto nivel es aquel que:",
    options: [
      "El microprocesador lee.",
      "Es semejante al humano.",
      "Se encuentra compilado.",
      "Ninguna de las anteriores."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. Es semejante al humano.\nSegún el material de estudio, son lenguajes cercanos al lenguaje humano.\nAclaraciones:\nLa opción A es código máquina.\nLa opción C no define el nivel."
  },
  {
    q: "En la configuración de NetBeans Keymap permite:",
    options: [
      "Podremos elegir el tipo de simbología y la tipografía que utiliza el editor.",
      "Permite establecer shortcuts.",
      "Permite configurar como se comportará el depurador.",
      "Todas las anteriores son incorrectas."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B.\nKeymap permite establecer shortcuts.\nAclaraciones:\nA es Fonts & Colors.\nC es configuración Java."
  },
  {
    q: "Es una versión de Java:",
    options: [
      "J2ME.",
      "J2SE.",
      "J2EE.",
      "Todas las anteriores son correctas."
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D.\nJ2ME, J2SE y J2EE son versiones de Java."
  },
  {
    q: "GNU General Public License, version 2 es la licencia de:",
    options: [
      "JDK.",
      "Java.",
      "OpenJDK.",
      "JRE."
    ],
    correct: 2,
    explanation: "La respuesta correcta es la C. OpenJDK.\nSegún el material de estudio, OpenJDK usa GPL v2.\nAclaraciones:\nOracle JDK usa otra licencia."
  },
  {
    q: "Un compilador JIT:",
    options: [
      "Permite compilar directamente lenguaje de alto nivel.",
      "Nos permite ahorrar tiempo al evitar que traduzcamos varias veces el mismo código.",
      "Permite codificar código intermedio.",
      "Ninguna de las anteriores"
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B.\nEl JIT mejora rendimiento evitando traducciones repetidas.\nAclaraciones:\nA es falso.\nC es incorrecto."
  },
  {
    q: "Una desventaja del recolector de basura es:",
    options: [
      "No se puede ejecutar regularmente.",
      "Consume recursos mientras se ejecuta.",
      "Solo se puede ejecutar cuando no queda memoria libre.",
      "Ninguna de las anteriores."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B.\nConsume recursos y afecta rendimiento.\nAclaraciones:\nA y C son falsas."
  }
]
        },

        unidad4: {
          name: "Unidad 4: Elementos",
          questions: [
  {
    q: "Estos ,continue, default, else y try, son:",
    options: [
      "Palabras reservadas.",
      "Notaciones.",
      "Constantes.",
      "Secuencias de escape."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. Palabras reservadas.\nSegún el material de estudio, los términos continue, default, else y try forman parte explícita de la lista de palabras reservadas del lenguaje de programación Java. Estas palabras cuentan con su propio significado reservado por el sistema, por lo que el temario advierte explícitamente que \"no se pueden utilizar como identificadores en los programas\".\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción B es falsa, ya que las notaciones hacen referencia a los sistemas de signos o convenciones de escritura (como lowerCamelCase, UpperCamelCase o SCREAMING_SNAKE_CASE) que se utilizan para nombrar o representar elementos específicos.\nLa opción C es falsa, debido a que las constantes son elementos que mantienen un valor fijo a lo largo de toda la ejecución del programa y, por recomendación, deben escribirse con todas las letras en mayúsculas separadas por guiones bajos.\nLa opción D es falsa, porque las secuencias de escape son combinaciones de caracteres que empiezan por una barra invertida (como \\n, \\t, \\b o \\\") y se utilizan en variables de texto para representar un retorno de carro, tabulaciones o comillas sin que interfieran en el código."
  },
  {
    q: "Estos, <, %, !, y ||, son:",
    options: [
      "Constantes.",
      "Tipos de datos primitivos.",
      "Operadores.",
      "Variables."
    ],
    correct: 2,
    explanation: "La respuesta correcta es la C. Operadores.\nSegún el material de estudio, concretamente en el apartado dedicado a los operadores y expresiones, los símbolos <, %, ! y || se encuentran clasificados explícitamente dentro de la tabla de operadores. El temario especifica que los operadores sirven para realizar operaciones con las variables y clasifica a estos símbolos de la siguiente manera:\n< es un operador de relaciones (menor).\n% es un operador aritmético (resto o módulo).\n! es un operador unario (negación lógica).\n|| es un operador lógico (o lógico o disyunción).\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que las constantes son elementos que mantienen un mismo valor fijo a lo largo de toda la vida del programa.\nLa opción B es falsa, debido a que los tipos de datos primitivos (como byte, int, float, boolean, char, etc.) son los formatos predefinidos en el lenguaje para indicar qué tipo de valores podrá contener una variable.\nLa opción D es falsa, porque las variables son elementos que permiten almacenar valores en la memoria principal mientras el programa se está ejecutando, mientras que los símbolos por los que se pregunta sirven precisamente para operar o realizar cálculos lógicos y aritméticos con estas variables."
  },
  {
    q: "Estos, char, int, boolean y double, son:",
    options: [
      "Constantes.",
      "Tipos de datos primitivos.",
      "Operadores.",
      "Ninguna de las anteriores."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. Tipos de datos primitivos.\nSegún el material de estudio, concretamente en el apartado dedicado a los tipos de datos, char, int, boolean y double se encuentran clasificados explícitamente dentro de la tabla de tipos de datos primitivos. El temario detalla que los datos primitivos \"son aquellos que ya están definidos en el lenguaje por defecto, por lo que, para referenciarlos, hay que utilizar una palabra reservada\".\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que las constantes se definen como elementos que mantienen un mismo valor fijo a lo largo de toda la vida de ejecución del programa y, por convención y recomendación, se nombran con todas las letras en mayúsculas separadas por guiones bajos.\nLa opción C es falsa, debido a que los operadores son los símbolos (como +, -, <, %, ||, etc.) que sirven para realizar operaciones lógicas, relacionales y aritméticas con las variables o valores, no los tipos de formato que definen a dichas variables.\nAl ser correcta la opción B, la opción D queda lógicamente descartada."
  },
  {
    q: "Las palabras reservadas son:",
    options: [
      "Palabras que cuentan con su propio significado, por lo que no se pueden utilizar como identificadores en los programas.",
      "Palabras que permiten realizar operaciones con las variables explicadas anteriormente.",
      "Palabras que, a lo largo de la vida del programa, mantienen un mismo valor.",
      "Ninguna de las anteriores."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. Palabras que cuentan con su propio significado, por lo que no se pueden utilizar como identificadores en los programas.\nSegún el material de estudio, concretamente en el resumen de los elementos de un programa informático, las palabras reservadas se definen textualmente como aquellas \"palabras que cuentan con su propio significado, por lo que no se pueden utilizar como identificadores en los programas\".\nA modo de aclaración sobre a qué conceptos corresponden las demás opciones:\nLa opción B es falsa, ya que los elementos \"que permiten realizar operaciones con las variables\" son los operadores.\nLa opción C es falsa, debido a que los elementos \"que, a lo largo de la vida del programa, mantienen un mismo valor\" se denominan constantes.\nAl ser correcta la opción A, la opción D queda lógicamente descartada."
  },
  {
    q: "Los comentarios pueden iniciarse con la marca:",
    options: [
      "//.",
      "/*.",
      "/**.",
      "Todas las anteriores son correctas."
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D. Todas las anteriores son correctas.\nSegún el material de estudio, concretamente en el apartado que explica los tipos de comentarios en Java, se establece que los comentarios pueden iniciarse de las tres formas mencionadas dependiendo de su propósito:\nOpción A (//): Se utiliza para dar inicio a los comentarios de una línea, los cuales sirven para añadir una explicación breve al código.\nOpción B (/*): Se utiliza para iniciar los comentarios de varias líneas (que terminan con */), los cuales también sirven para añadir explicaciones más extensas al código.\nOpción C (/**): Es la marca que inicia los comentarios de documentación (y terminan con */), que son aquellos de varias líneas utilizados por el programa javadoc para generar de forma automática la documentación del código.\nAl ser válidas las tres marcas para iniciar diferentes tipos de comentarios dentro del lenguaje, la opción correcta es la D que engloba a todas las anteriores."
  },
  {
    q: "Los datos primitivos al realizar casting pueden ser:",
    options: [
      "Declarados y no declarados.",
      "Implícitos y explícitos.",
      "Autoboxing y unboxing.",
      "Compilatorio y compilado."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. Implícitos y explícitos.\nSegún el material de estudio, concretamente en el apartado dedicado a las conversiones de tipo (casting), se especifica explícitamente que estas pueden ser de dos tipos: implícitas (suceden cuando se lleva a cabo una operación de asignación sin declarar el tipo de conversión a realizar) y explícitas (se llevan a cabo colocando primero el tipo de variable destino y después el dato origen de la conversión).\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que los términos \"declarados y no declarados\" no corresponden a ninguna clasificación válida para el casting dentro del temario.\nLa opción C es falsa, debido a que el autoboxing y unboxing no definen el casting entre tipos de datos primitivos, sino que son los conceptos utilizados para referirse a la conversión automática que ocurre entre un dato de tipo primitivo y su correspondiente clase envoltorio (Wrapper Class).\nLa opción D es falsa, porque los términos relacionados con la compilación se refieren al proceso de traducción del código fuente o al tipo de lenguaje de programación (interpretado o compilado), no a la conversión de valores entre tipos de datos."
  },
  {
    q: "Palabras que cuentan con su propio significado, por lo que no se pueden utilizar como identificadores en los programas:",
    options: [
      "Constantes.",
      "Identificadores.",
      "String.",
      "Ninguna de las anteriores."
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D. Ninguna de las anteriores.\nSegún el material de estudio, concretamente en la definición de los elementos de un programa informático, la frase \"Palabras que cuentan con su propio significado, por lo que no se pueden utilizar como identificadores en los programas\" es la definición exacta de las palabras reservadas. Como este concepto no aparece entre las opciones A, B y C, la opción correcta es la D.\nA modo de aclaración sobre a qué conceptos corresponden las demás opciones:\nLa opción A es falsa, ya que las constantes son elementos que, a lo largo de la vida del programa, mantienen un mismo valor fijo.\nLa opción B es falsa, debido a que los identificadores son precisamente las secuencias de caracteres (nombres o etiquetas) que el programador inventa y utiliza para denominar a los distintos elementos del programa (como variables, clases, métodos, etc.). Las palabras reservadas no pueden usarse como identificadores.\nLa opción C es falsa, porque un String es un tipo de objeto o clase que se utiliza en Java para almacenar y manejar de forma cómoda cadenas de caracteres (textos)."
  },
  {
    q: "Sistemas de signos destinado a representar símbolos o conceptos especiales por pertenecer a campos específicos y por lo tanto no encontrarse en el lenguaje general:",
    options: [
      "lowercase.",
      "UpperCamelCase.",
      "Datos primitivos.",
      "Notación."
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D. Notación.\nEl material de estudio define explícitamente la notación como los \"sistemas de signos destinado a representar símbolos o conceptos especiales por pertenecer a campos específicos y por lo tanto no encontrarse en el lenguaje general\".\nA modo de aclaración sobre a qué conceptos corresponden las demás opciones:\nLa opción A es falsa, ya que lowercase hace referencia a una convención de escritura donde \"las palabras se juntan para evitar espacios y todo en minúsculas\".\nLa opción B es falsa, debido a que UpperCamelCase es otra convención de escritura en la que \"las palabras se juntan para evitar espacios y se distinguen entre ellas con mayúsculas en la primera letra de cada palabra\".\nLa opción C es falsa, porque los datos primitivos se refieren a los tipos de datos que \"ya están definidos en el lenguaje por defecto, por lo que, para referenciarlos, hay que utilizar las palabras reservadas\"."
  },
  {
    q: "Un identificador puede emplear el símbolo:",
    options: [
      "&.",
      "%.",
      "$.",
      "#."
    ],
    correct: 2,
    explanation: "La respuesta correcta es la C. $.\nSegún el material de estudio, concretamente en el apartado de las reglas para formar identificadores (los nombres que se dan a variables, clases, métodos, etc.), se establece explícitamente que \"solo pueden usarse letras (a-Z), dígitos (0-9), el símbolo dólar ($) o el guion bajo (_)\".\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLas opciones A (&), B (%) y D (#) son falsas, ya que ninguno de estos caracteres especiales está permitido por las reglas de sintaxis de Java para nombrar un identificador. Únicamente el símbolo del dólar ($) y el guion bajo (_) son los símbolos especiales válidos para este propósito."
  },
  {
    q: "Un paquete paquetes:",
    options: [
      "Identifica las clases cuyas características sean comunes y las agrupa.",
      "Mantiene independientes las declaraciones que son realizadas en un paquete de las que existen en otros paquetes.",
      "Puede controlar la visibilidad de los elementos contenidos en él.",
      "Todas las anteriores son correctas."
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D. Todas las anteriores son correctas.\nSegún el material de estudio, concretamente en el apartado dedicado a los paquetes como elementos de un programa informático en Java, se enumeran explícitamente estas tres características como las ventajas principales de este mecanismo para conseguir la encapsulación y la modularidad.\nA modo de aclaración sobre por qué las opciones A, B y C son afirmaciones verdaderas:\nLa opción A es correcta, ya que el uso de paquetes \"identifica las clases cuyas características sean comunes y las agrupa\".\nLa opción B es correcta, debido a que \"mantiene independientes las declaraciones que son realizadas en un paquete de las que existen en otros paquetes\", lo cual permite al programador utilizar los mismos identificadores en distintos paquetes si fuera necesario.\nLa opción C es correcta, porque mediante los paquetes se puede \"controlar la visibilidad de los paquetes, y esto afecta a aquello elementos contenidos en él\", facilitando de este modo un mecanismo de control de acceso."
  }
]
        },

        unidad5: {
          name: "Unidad 5: Depuración",
          questions:  [
  {
    q: "La depuración:",
    options: [
      "Es el proceso encargado de hacer pruebas unitarias.",
      "Permite inspeccionar el código para eliminar posibles errores.",
      "Determinar el resultado de la aplicación según la entrada de datos.",
      "Todas las anteriores son correctas."
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D."
      },
  {
    q: "La entrada de datos puede ser:",
    options: [
      "Mediante argumentos.",
      "Por consola.",
      "Otros.",
      "Todas las opciones son correctas."
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D. Todas las opciones son correctas.\nSegún el material de estudio, la entrada de información a un programa puede provenir de diversas fuentes y realizarse mediante distintas alternativas.\nA modo de aclaración sobre por qué las opciones A, B y C son afirmaciones verdaderas:\nLa opción A es correcta, ya que los datos pueden ser cargados y transferidos al programa en el momento de ejecutarse por primera vez la aplicación mediante el parámetro args del método main.\nLa opción B es correcta, debido a que se puede interactuar con el usuario para obtener datos a partir del teclado usando el flujo estándar de entrada System.in o clases facilitadoras como Scanner en tiempo de ejecución.\nLa opción C es correcta, porque el temario especifica en las unidades más avanzadas que cualquier entrada de información también puede realizarse mediante otros elementos externos, como por ejemplo a través de un fichero, una red, etc.\nPor lo tanto, al ser válidas y posibles todas las alternativas mencionadas, la opción D que las engloba a todas es la respuesta acertada."
  },
  {
    q: "La estructura for:",
    options: [
      "Es una estructura de repetición o iterativa.",
      "Es una estructura condicional.",
      "Es una estructura de salto incondicional.",
      "Es una estructura de flujo."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. Es una estructura de repetición o iterativa.\nSegún el material de estudio, concretamente en el apartado dedicado a las estructuras de control, la sentencia for se clasifica de forma explícita como una estructura de repetición (iterativa) o bucle. El temario detalla que esta estructura se utiliza \"si queremos iterar sobre un rango de valores\" para ejecutar repetidamente un bloque de instrucciones.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción B es falsa, ya que las estructuras condicionales o de selección son aquellas que evalúan una condición para decidir qué camino tomar, como es el caso de if, else, else if y switch.\nLa opción C es falsa, debido a que las estructuras de salto incondicional corresponden a las sentencias break y continue, las cuales permiten interrumpir o saltar partes del código.\nLa opción D es falsa, porque aunque todas estas sentencias sirven para alterar el orden del flujo de ejecución del programa, la clasificación específica, exacta y formal para el for en el temario es la de estructura de repetición o iterativa."
  },
  {
    q: "La estructura if:",
    options: [
      "Permite hacer saltos incondicionales",
      "Permite ejecutar una parte de código según una condición.",
      "Permite ejecutar varias veces una parte de código.",
      "Solo se ejecuta una vez."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. Permite ejecutar una parte de código según una condición.\nSegún el material de estudio, concretamente en el apartado dedicado a las estructuras de selección o condicionales, la sentencia if se define literalmente como aquella que \"sirve para evaluar una condición, y dependiendo del resultado, actuar de una cierta manera\". El resumen del temario corrobora esto indicando que el if \"aplica el código a ejecutar si se cumple una condición\".\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que las estructuras que permiten hacer saltos incondicionales para interrumpir el flujo natural de ejecución son las sentencias break y continue.\nLa opción C es falsa, debido a que ejecutar repetidamente un bloque de instrucciones es el propósito exclusivo de las estructuras de repetición o iterativas, como son el for, el while y el do while.\nLa opción D es inexacta y falsa, porque aunque un bloque if se evalúa al pasar por él secuencialmente, su función no es limitar la ejecución a solo una vez. De hecho, si un if está dentro de un bucle iterativo, se ejecutará múltiples veces. Su característica definitoria es condicionar si el código se ejecuta o no en base a un resultado booleano."
  },
  {
    q: "La salida de datos por consola en Java se emplea:",
    options: [
      "System.out por defecto.",
      "System.in por defecto.",
      "System.out por defecto y System.err para salidas de error.",
      "Todas las opciones son correctas."
    ],
    correct: 2,
    explanation: "La respuesta correcta es la C. System.out por defecto y System.err para salidas de error.\nSegún el material de estudio, concretamente en el resumen sobre el manejo de información, se establece explícitamente que \"Para la salida de datos usaremos el flujo estándar de la consola con System.out por defecto o System.err para salidas de error\". El temario detalla que System.out es la pantalla por defecto para imprimir datos, mientras que System.err funciona de la misma manera pero está destinado a mostrar los mensajes de error.\nA modo de aclaración sobre por qué las demás opciones son incorrectas o inexactas:\nLa opción A es incompleta, ya que, aunque System.out es efectivamente la salida por defecto, la opción C refleja de forma mucho más precisa y completa la teoría al incluir la salida de errores.\nLa opción B es falsa, debido a que System.in es el flujo estándar de entrada de datos, no de salida.\nAl ser falsa la opción B, la opción D queda lógicamente descartada."
  },
  {
    q: "La sentencia break permite:",
    options: [
      "Parar la ejecución de un bucle para ejecutar la próxima instrucción fuera del bucle.",
      "Salta una interacción",
      "Rompe la ejecución y detiene la aplicación.",
      "Ninguna de las anteriores es correcta."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. Parar la ejecución de un bucle para ejecutar la próxima instrucción fuera del bucle.\nSegún el material de estudio, concretamente en el apartado dedicado a las estructuras de salto incondicional, se establece literalmente que utilizando la sentencia break \"podemos parar la ejecución de un bucle para avanzar a la próxima instrucción que haya después del bucle\". Es decir, interrumpe la ejecución del bloque de código iterativo actual y hace un salto a la siguiente instrucción fuera de ese contexto.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción B es falsa, ya que la estructura que detiene solamente la iteración actual para saltar a la próxima iteración de un bucle es la sentencia continue.\nLa opción C es falsa, debido a que el break rompe únicamente la ejecución del bucle o del bloque switch en el que se encuentre anidado, pero no detiene la ejecución completa de la aplicación.\nAl ser afirmativa y exacta la opción A, la opción D queda lógicamente descartada."
  },
  {
    q: "Qué hace el siguiente código:",
    image: '/img/pregunta7.png',
    options: [
      "Según el valor de la variable opciones ejecutara solo el código de uno de los valores ‘a’, ‘b’, ‘c’ o ‘d’.",
      "Según el valor de la variable opciones ejecutará solo el código de uno de los valores que no sean ni ‘a’, ‘b’, ‘c’ y ‘d’.",
      "Ejecutará el código de la opciones ‘a’, ‘b’, ‘c’ y ‘d’",
      "Si la variable opciones es verdadera, ejecutará cada parte de las opciones."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. Según el valor de la variable opciones ejecutará solo el código de uno de los valores ‘a’, ‘b’, ‘c’ o ‘d’.\nComo no se ha incluido el fragmento de código en el enunciado, no es posible confirmarlo con certeza absoluta. Sin embargo, basándonos en el planteamiento de las opciones y en el contenido habitual del temario, lo más probable es que la pregunta haga referencia a una estructura de selección múltiple, concretamente a una sentencia switch o a un bloque if-else if que evalúa la variable opciones.\nSegún el material de estudio, si el código es un bloque switch bien formado que contiene la sentencia break al final de cada caso, o si se trata de una estructura if-else if, el programa evaluará la variable y ejecutará solo el bloque de instrucciones correspondiente al valor coincidente. El uso de break sirve precisamente para interrumpir la ejecución de ese bloque y evitar que se ejecuten los demás.\nA modo de aclaración sobre por qué las demás opciones serían incorrectas en ese escenario:\nLa opción B es falsa, ya que describe el comportamiento de un caso por defecto o default, no el funcionamiento general del bloque para los valores ‘a’, ‘b’, ‘c’ o ‘d’.\nLa opción C solo sería correcta si se tratara de una sentencia switch en la que se hubieran omitido los break, ya que en ese caso se produciría una ejecución en cascada de los casos siguientes.\nLa opción D es falsa, debido a que no depende de que la variable opciones sea verdadera o falsa, sino del valor concreto que contenga y de la estructura condicional utilizada.\nPor ello, y tomando como referencia la forma correcta y estándar de este tipo de estructuras en Java, la opción más probable es la A."
  },
  {
    q: "Qué hace el siguiente código.",
    image: '/img/pregunta8.png',
    options: [
      "Solo se ejecutará la instrucción i++.",
      "Se imprimirá por pantalla 10 veces.",
      "Se ejecutará 10 veces la instrucción de imprimir y 10 veces la instrucción i++",
      "No hará nada."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la A. Se ejecutará i++."
  },
  {
    q: "Qué método permite obtener una línea completa por teclado.",
    options: [
      "Next().",
      "nextLine().",
      "hasNext().",
      "hasNextInt()."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. nextLine().\nSegún el material de estudio, concretamente en el apartado dedicado a la clase Scanner para la lectura de datos, el método nextLine() se define explícitamente como aquel que devuelve como un String la línea completa.\nA modo de aclaración sobre por qué las demás opciones son incorrectas, el temario detalla el funcionamiento exacto de cada uno de estos métodos:\nLa opción A es falsa, ya que next() no obtiene la línea completa, sino que únicamente devuelve como un String el siguiente token, es decir, normalmente una sola palabra hasta encontrar un espacio en blanco.\nLa opción C es falsa, debido a que hasNext() no sirve para extraer o leer un texto introducido por teclado, sino que es un método de comprobación que retorna true en caso de que el escáner pueda devolver otro token.\nLa opción D es falsa, porque hasNextInt() es también un método lógico de validación que devuelve true solo si se puede interpretar el siguiente token como un valor entero. No sirve para capturar líneas de texto."
  },
  {
    q: "Una aplicación…",
    options: [
      "No necesita manejar información.",
      "Necesita el manejo de información dependiendo de la funcionalidad.",
      "Necesita el manejo de información existiendo solo una entrada de datos.",
      "Necesita el manejo de información existiendo una entrada y salida de datos."
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D. Necesita el manejo de información existiendo una entrada y salida de datos.\nSegún el material de estudio, concretamente en el resumen de la unidad sobre estructuras de control y el manejo de información, se establece de forma explícita que \"Cualquier programa necesita del manejo de información siendo necesario una entrada por donde recibe los datos y una salida para mostrar los datos hacia el usuario\".\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que el temario indica textualmente que cualquier programa necesita de este manejo de información.\nLa opción B es incompleta, debido a que aunque el manejo de información dependa de la funcionalidad, todas las aplicaciones sin excepción requieren una entrada y una salida de datos como mínimo.\nLa opción C es parcial e incorrecta, porque no solo necesita una entrada, sino que también requiere obligatoriamente una salida para que el usuario reciba los resultados del procesamiento."
  }
]
        },

        unidad6: {
          name: "Unidad 6: Campos",
          questions: [
  {
    q: "¿Cuál es la palabra reservada que convierte a un campo en común entre todos los objetos de una clase?",
    options: [
      "Static.",
      "getter.",
      "setter.",
      "Todas las anteriores son incorrectas."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. Static.\nSegún el material de estudio, concretamente en el apartado dedicado a los campos o atributos de una clase, se especifica que \"se puede incluir la palabra reservada static para hacer ese campo común entre todos los objetos de esa clase\". El glosario del temario también lo define textualmente como la palabra reservada que convierte la visibilidad en un campo común entre todos los objetos de esa clase. A estos elementos se les denomina campos estáticos, campos de clase o variables de clase.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción B es falsa, ya que un getter u observador no es una palabra reservada para declarar campos comunes, sino el tipo de método que permite consultar o leer el valor de un campo.\nLa opción C es falsa, debido a que un setter o modificador hace referencia al método utilizado para modificar o establecer el valor de un campo.\nAl ser correcta la opción A, la opción D queda lógicamente descartada."
  },
  {
    q: "Garbage collector es un mecanismo de:",
    options: [
      "C++.",
      "Delphi.",
      "Java.",
      "Ninguna de las anteriores."
    ],
    correct: 2,
    explanation: "La respuesta correcta es la C. Java.\nSegún el material de estudio, concretamente en los apartados donde se explican las características de Java y el uso de destructores, se establece que el recolector de basura o garbage collector es un mecanismo fundamental y propio de Java. Este elemento se encarga de gestionar automáticamente la memoria, buscando y liberando el espacio de aquellos objetos que ya no están siendo utilizados o se han quedado sin referencias en la memoria.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLas opciones A y B son falsas, ya que el temario contrasta explícitamente a Java con estos dos lenguajes. Se menciona que, a diferencia de Java, en lenguajes como C++ o Delphi es necesario que el programador gestione la memoria de forma manual definiendo métodos destructores para liberar los recursos asignados.\nAl ser correcta la opción C, la opción D queda lógicamente descartada."
  },
  {
    q: "Jfreechar es:",
    options: [
      "Un tipo de libreria.",
      "Un tipo de dato.",
      "Un tipo de llamada para métodos.",
      "Un tipo de mecanismo de Java."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. Un tipo de libreria.\nSegún el material de estudio, concretamente en el apartado donde se enumeran las librerías más usadas al programar en Java, Jfreechar se define explícitamente como una librería para graficar datos, permite hacer diferentes tipos de gráficos y pasarlos a imagen.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción B es falsa, ya que los tipos de datos en Java se clasifican en primitivos o estructurados, pero Jfreechar no es un formato de dato.\nLa opción C es falsa, debido a que las llamadas a métodos son las invocaciones a funciones o acciones concretas que puede realizar una clase, no el nombre de un conjunto de paquetes completo como lo es una librería.\nLa opción D es falsa, porque al hablar de un mecanismo de Java, el temario suele referirse a elementos estructurales o internos de gestión del propio lenguaje, como por ejemplo el recolector de basura, mientras que Jfreechar es un recurso externo que se integra para aportar una funcionalidad gráfica concreta."
  },
  {
    q: "Los campos también pueden ser llamados:",
    options: [
      "Atributos.",
      "Variables.",
      "Fields.",
      "Todas las anteriores son correctas."
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D. Todas las anteriores son correctas.\nSegún el material de estudio, concretamente en el apartado que explica la estructura y los miembros de una clase, se establece de forma explícita que a los campos se les denomina también atributos, variables o fields.\nEstos elementos son los encargados de guardar la información o las propiedades que debe contener la clase y, por tanto, el objeto instanciado.\nAl ser válidas las opciones A, B y C como sinónimos reconocidos por el temario, la opción D es la respuesta acertada que las engloba a todas."
  },
  {
    q: "Los métodos pueden operar devolviendo algún resultado o sin tener que devolver ningún valor, indicando ___ en la declaración del método.:",
    options: [
      "Null.",
      "Void.",
      "0.",
      "000."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. Void.\nSegún el material de estudio, concretamente en el apartado sobre la declaración de métodos y valores de retorno, se establece explícitamente que los métodos pueden operar sin tener que devolver ningún valor o devolviendo algún resultado. Para ello se indicará void en la declaración del método para que no devuelva nada.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que null es una palabra reservada en Java que se utiliza para indicar que una variable de tipo referencia está vacía o no apunta a ninguna dirección de memoria, pero no se usa en la cabecera de un método para definir su tipo de retorno.\nLas opciones C y D son falsas, porque son valores numéricos enteros y no palabras reservadas de la sintaxis de Java utilizadas para declarar la cabecera o el valor de retorno de un método. Si un método devolviera un 0, su tipo de retorno declarado debería ser int u otro tipo numérico, no el propio número cero."
  },
  {
    q: "Para instanciar un objeto solo será necesario indicar este operador junto al nombre de clase:",
    options: [
      "&.",
      "%.",
      "$.",
      "Ninguno de los anteriores."
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D. Ninguno de los anteriores.\nSegún el material de estudio, concretamente en el apartado dedicado a los constructores y la instanciación de objetos, se establece de forma literal que para instanciar un objeto solo será necesario indicar el operador new junto al nombre de clase. Puesto que la palabra reservada new no se encuentra entre las alternativas dadas, la opción acertada es la D.\nA modo de aclaración sobre la función real en Java de los símbolos presentados en las demás opciones:\nLa opción A es falsa, ya que este símbolo actúa como operador lógico o como operador a nivel de bits.\nLa opción B es falsa, debido a que representa al operador aritmético destinado a obtener el resto o módulo de una división.\nLa opción C es falsa, porque el símbolo del dólar no es un operador. Aunque las reglas de Java permiten emplearlo válidamente como parte del nombre inventado para un identificador, no sirve en absoluto para instanciar objetos."
  },
  {
    q: "Sobrecarga de métodos:",
    options: [
      "Declaración de métodos diferentes en una misma clase con diferentes parámetros.",
      "Declaración de un mismo parámetro en una misma clase, en diferentes métodos.",
      "Declaración de un mismo método en una misma clase, pero con diferentes parámetros.",
      "Declaración de diferentes parámetros en una misma clase, en un mismo método."
    ],
    correct: 2,
    explanation: "La respuesta correcta es la C. Declaración de un mismo método en una misma clase, pero con diferentes parámetros.\nSegún el material de estudio, concretamente en el apartado dedicado a la sintaxis y características de los métodos, la sobrecarga de métodos o overloading se define exactamente de esa forma: es la declaración de un mismo método en una misma clase, pero con diferentes parámetros. Esto significa que los métodos comparten el mismo nombre o identificador, pero se diferencian por tener un tipo de datos distinto o un número de parámetros diferente.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que menciona la declaración de métodos diferentes. La esencia de la sobrecarga es precisamente utilizar el mismo nombre para realizar acciones similares pero con distintos datos de entrada.\nLa opción B es falsa, debido a que usar un mismo nombre de parámetro en métodos completamente diferentes no tiene relación con la sobrecarga.\nLa opción D es falsa, porque la sobrecarga implica la existencia de múltiples declaraciones del método. Un único método solo puede tener una firma y un conjunto de parámetros definidos."
  },
  {
    q: "También mencionado como getter. Permiten consultar un campo:",
    options: [
      "Constructores.",
      "Observadores.",
      "Modificadores.",
      "Ninguna de las anteriores es correcta"
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. Observadores.\nEl material de estudio clasifica los diferentes tipos de métodos en Java y define explícitamente a los observadores como aquellos métodos, también mencionados como getter, que permiten consultar un campo.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que los constructores son los métodos encargados de inicializar los objetos, pudiendo ser por defecto o con parámetros.\nLa opción C es falsa, debido a que los modificadores son aquellos métodos, también conocidos como setter, cuya finalidad exclusiva es modificar un campo.\nAl ser correcta y exacta la opción B, la opción D queda lógicamente descartada."
  },
  {
    q: "Tipo de visibilidad, tendrá acceso a la clase desde el mismo paquete o subclases que estén en diferente paquete. Una clase externa en otro paquete no tendrá acceso:",
    options: [
      "Public.",
      "Protected.",
      "Package o estándar.",
      "Private."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. Protected.\nSegún el material de estudio, concretamente en el apartado dedicado a la encapsulación y visibilidad de las clases, el modificador Protected se define de forma literal como aquel en el que se tendrá acceso a la clase desde el mismo paquete o subclases que estén en diferente paquete. Una clase externa en otro paquete no tendrá acceso.\nA modo de aclaración sobre por qué las demás opciones son incorrectas según el temario:\nLa opción A es falsa, ya que es la visibilidad menos restrictiva y permite acceder a los elementos desde el exterior y cualquier parte del programa.\nLa opción C es falsa, debido a que, aunque permite el acceso desde el mismo paquete, no permite el acceso a subclases que se encuentren en otros paquetes distintos.\nLa opción D es falsa, porque es la visibilidad más restrictiva de todas y solo se puede acceder desde la misma clase, no desde el exterior."
  },
  {
    q: "Tipos de paso al enviar un método: Envía una copia del valor original y por lo tanto no se puede modificar el valor original:",
    options: [
      "Por referencia.",
      "Por frecuencia.",
      "Por constantes.",
      "Por valor."
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D. Por valor.\nSegún el material de estudio, concretamente en el apartado donde se explica el comportamiento de los argumentos y parámetros al invocar un método, se establece literalmente que el paso por valor envía una copia del valor original y por lo tanto no se puede modificar el valor original. En Java, este tipo de paso se aplica siempre a todos los tipos de datos primitivos.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que el paso por referencia solo envía una copia de su dirección de memoria, pero no de su estructura, con lo cual puede ser modificado. En Java, esto ocurre cuando se envían objetos como argumentos.\nLas opciones B y C son incorrectas, debido a que no son mecanismos o tipos de paso reconocidos en la teoría de programación para el envío de argumentos a un método."
  }
]

        },

        unidad7: {
          name: "Unidad 7: Herencia",
          questions: [
  {
    q: "Al sobrescribir el método este se modificará para la clase concreta, el método original:",
    options: [
      "Se eliminará de la clase padre.",
      "Seguirá estando disponible para la clase padre u otras clases que hereden.",
      "También se sobrescribirá.",
      "Cambiará su visibilidad a público."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. Seguirá estando disponible para la clase padre u otras clases que hereden.\nSegún el material de estudio, concretamente en el apartado dedicado a la sobreescritura de métodos (Override), se establece de forma literal que al sobrescribir el método este se modificará para la clase concreta, pero el método original seguirá estando disponible para la clase padre u otras clases que hereden.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que la sobreescritura no elimina ni altera el código de la clase padre. La clase padre mantiene toda su funcionalidad original intacta.\nLa opción C es falsa, debido a que la modificación o sobreescritura se aplica de forma local y exclusiva a la clase hija concreta donde se está utilizando la anotación `@Override`, sin que esto cambie el comportamiento del método original en la clase padre.\nLa opción D es falsa, porque la sobreescritura no cambia automáticamente la visibilidad del método original a público. Lo que se exige es que la clase hija vuelva a crear el método con el mismo nombre, parámetros y retorno que la clase padre."
  },
  {
    q: "El operador instaceof:",
    options: [
      "Permite crear una instancia de una clase.",
      "Permite crear una instancia de una clase evitando que herede los métodos de esta.",
      "Permite comprobar si un objeto es instancia de un tipo concreto.",
      "Todas las anteriores son incorrectas."
    ],
    correct: 2,
    explanation: "La respuesta correcta es la C. Permite comprobar si un objeto es instancia de un tipo concreto.\nSegún el material de estudio, concretamente en el apartado donde se explica la ejecución polimorfa, el operador instanceof se utiliza para solucionar el problema de no conocer la clase real que contiene una instancia, permitiendo comprobar si un objeto es instancia de un tipo concreto. Además, en la tabla de operadores del lenguaje, se clasifica como un operador especial cuya función es validar si un objeto es de un tipo determinado.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLas opciones A y B son falsas, ya que la herramienta utilizada para instanciar o crear un objeto de una clase es el operador `new`, el cual se indica junto al nombre de la clase e invoca a su constructor.\nLa afirmación de la opción B también es conceptualmente errónea, ya que al crear una instancia no se puede evitar que herede los métodos de la clase padre, puesto que la herencia forma parte del diseño de la clase.\nAl ser literal y exacta la opción C, la opción D queda lógicamente descartada."
  },
  {
    q: "La interfaz permite:",
    options: [
      "La organización y estructuración del código.",
      "La separación de la parte visual a su implementación.",
      "Las dos anteriores son correctas.",
      "Ninguna de las anteriores es correcta."
    ],
    correct: 2,
    explanation: "La respuesta correcta es la C. Las dos anteriores son correctas.\nSegún el material de estudio, concretamente en el apartado dedicado a las interfaces dentro de la unidad de clases avanzadas, se definen literalmente como características principales de las interfaces la organización y estructuración del código y la separación de la parte visual respecto a su implementación.\nA modo de aclaración:\nLas opciones A y B son afirmaciones verdaderas, ya que el temario confirma que una interfaz, que actúa como un prototipo o plantilla de métodos sin implementar, cumple exactamente con esas dos funciones.\nSin embargo, al ser ambas ciertas, la opción C es la única respuesta válida que engloba toda la verdad.\nAl ser correctas la A y la B, la opción D queda lógicamente descartada."
  },
  {
    q: "Las clases abstractas:",
    options: [
      "Pueden ser instanciadas normalmente.",
      "Pueden ser instanciadas per requieren de la palabra reservada abstract.",
      "No puede ser instanciada ni empleada de otro modo.",
      "No puede ser instanciada, pero sí empleada para la herencia."
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D. No puede ser instanciada, pero sí empleada para la herencia.\nSegún el material de estudio, concretamente en el apartado dedicado a las clases y métodos abstractos, se establece de forma literal que una clase abstracta no se puede instanciar. Su propósito dentro de la programación se define indicando que sirve exclusivamente para la herencia, actuando como una plantilla o modelo superclase para indicar cómo pueden definirse sus métodos en las clases hijas.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLas opciones A y B son falsas, ya que el temario es tajante al afirmar que de las clases abstractas nunca se generan instancias. La palabra reservada `abstract` se utiliza en la definición de la clase, no como una herramienta para instanciar.\nLa opción C es falsa, debido a que, aunque es cierto que no puede ser instanciada, afirma erróneamente que no puede ser empleada de otro modo. Su uso fundamental es servir como base para la herencia."
  },
  {
    q: "¿Qué afirmación es verdadera con respecto a los constructores en la herencia y clases abstractas?",
    options: [
      "Existen en las clases abstractas para facilitar la construcción de objetos.",
      "Los constructores no pueden ser heredados directamente.",
      "Se pueden sobreescribir con Override",
      "Todas las anteriores son correctas."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. Los constructores no pueden ser heredados directamente.\nSegún el material de estudio, concretamente en el apartado dedicado a constructores y herencia, se establece de forma explícita que en herencia los constructores no se pueden heredar directamente, sino de forma indirecta. Por este motivo, cada clase hija tiene la obligación de definir sus propios constructores e invocar al de la clase padre mediante la palabra reservada `super`.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que el temario señala expresamente que de una clase abstracta no se puede instanciar objetos. En todo caso, si una clase abstracta dispone de constructor, este se usa para inicializar la parte heredada cuando una subclase concreta se instancia, no para crear objetos directos de la clase abstracta.\nLa opción C es falsa, debido a que los constructores no se pueden sobrescribir. El texto detalla que se pueden sobrescribir métodos de la clase padre a excepción de los constructores.\nAl ser falsas las opciones A y C, la opción D queda lógicamente descartada."
  },
  {
    q: "Los métodos sobrescritos tendrán que añadir encima de la cabecera del método la palabra reservada:",
    options: [
      "@override.",
      "@overwrite.",
      "$override.",
      "$overwrite."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. @override.\nSegún el material de estudio, concretamente en el apartado dedicado a la sobreescritura de métodos en la unidad de clases avanzadas, se establece que para sobrescribir un método se tendrá que añadir encima de la cabecera del método la anotación `@override`.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLas opciones B y D son falsas, ya que la anotación correcta definida en Java para este propósito es `override`, no `overwrite`.\nLa opción C es falsa, debido a que las anotaciones o metadatos en Java se declaran utilizando el símbolo de la arroba `@` al principio, y no el símbolo del dólar `$`."
  },
  {
    q: "No pueden pasar por un proceso de override:",
    options: [
      "Métodos.",
      "Métodos abstractos.",
      "Constructores.",
      "Todas las anteriores son incorrectas."
    ],
    correct: 2,
    explanation: "La respuesta correcta es la C. Constructores.\nSegún el material de estudio, concretamente en el apartado dedicado a la sobreescritura de métodos, se establece de forma explícita que se pueden sobrescribir cualquier método de la clase padre a excepción de los constructores. Esto se debe a que los constructores no se heredan de una clase a otra, por lo que se tienen que invocar de forma indirecta utilizando la palabra reservada `super`.\nEl resumen conceptual del temario también reitera textualmente que los constructores no pueden ser sobrescritos.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que el propósito esencial de la sobreescritura es precisamente permitir que una clase hija modifique o aplique una funcionalidad diferente a un método heredado.\nLa opción B es falsa, porque los métodos abstractos se utilizan para obligar a que las clases hijas los implementen o sobrescriban con su propia funcionalidad.\nAl ser correcta la opción C, la opción D queda lógicamente descartada."
  },
  {
    q: "Palabra reservada que permite llamar y hacer uso de la interfaz:",
    options: [
      "null.",
      "void.",
      "status.",
      "Ninguna de las anteriores es correcta."
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D. Ninguna de las anteriores es correcta.\nSegún el material de estudio, concretamente en el glosario de conceptos fundamentales y en el apartado dedicado a las interfaces, se establece de forma literal que la palabra reservada que permite llamar y hacer uso de la interfaz es `implements`. Al no encontrarse esta palabra entre las opciones A, B y C, la opción D es la acertada.\nA modo de aclaración sobre por qué las demás alternativas son incorrectas:\nLa opción A es falsa, ya que `null` hace referencia a un valor nulo o vacío.\nLa opción B es falsa, debido a que `void` es la palabra reservada que se utiliza en la declaración de un método para indicar que no devuelve ningún valor.\nLa opción C es falsa, porque `status` ni siquiera forma parte de la lista oficial de palabras reservadas de Java."
  },
  {
    q: "Relación donde una clase no tiene sentido sin otra, ambas son dependientes:",
    options: [
      "Asociación.",
      "Composición de clases.",
      "Agregación.",
      "Entrelazado."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. Composición de clases.\nEl material de estudio define explícitamente la composición como una asociación que ocurre cuando una clase no tiene sentido sin otra, ambas son dependientes. Se trata de una asociación obligatoria donde, si el objeto principal es destruido, también deben desaparecer sus componentes, ya que sin él no tiene sentido que existan.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que en una relación de asociación las clases pueden existir sin depender necesariamente una de la otra.\nLa opción C es falsa, debido a que la agregación, aunque es un tipo de asociación, mantiene la característica de que las clases pueden existir por sí mismas sin necesidad de la otra. También se le conoce como composición débil.\nLa opción D es falsa, porque no es un tipo de relación entre clases reconocido en el temario de programación orientada a objetos."
  },
  {
    q: "Subrutina que permite instanciar objetos a partir de una clase:",
    options: [
      "Constructores.",
      "Observadores.",
      "Modificadores.",
      "Ninguna de las anteriores es correcta"
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. Constructores.\nSegún el material de estudio, concretamente en el glosario de conceptos fundamentales de la unidad sobre clases avanzadas, se define de forma literal a los constructores como la subrutina que permite instanciar objetos a partir de una clase. Además, el temario reitera en varios apartados que estos métodos son los encargados de inicializar los objetos de las clases.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción B es falsa, ya que los observadores o getter son los métodos que permiten consultar o leer el valor de un campo, no instanciar objetos.\nLa opción C es falsa, debido a que los modificadores o setter son aquellos métodos cuya finalidad exclusiva es modificar o establecer el valor de un campo.\nAl ser correcta la opción A, la opción D queda lógicamente descartada."
  }
]

        },

        unidad8: {
          name: "Unidad 8: Arrays",
          questions: [
  {
    q: "¿Cómo podemos conocer la longitud de un array?",
    options: [
      "Recorriendo todo el array y guardando el total de elementos.",
      "Con la función .length",
      "Las opciones a) y b) son correctas.",
      "Ninguna opción es correcta."
    ],
    correct: 2,
    explanation: "La respuesta correcta es la C. Con la función .length.\n En los test marca esta respuesta aunque sea la B\nLa opción A es falsa, ya que el propio temario indica la lógica inversa: para recorrer un array tenemos que conocer previamente su capacidad total. Por lo tanto, no se recorre el array para descubrir su tamaño, sino que se utiliza .length para conocerlo antes de recorrerlo.\nAl ser incorrecta la opción A, la opción C también es falsa.\nAl ser válida la opción B como la forma estipulada para conocer la longitud, la opción D queda lógicamente descartada."
  },
  {
    q: "¿De qué tipo se puede declarar los valores un array?",
    options: [
      "Tipo primitivo o abstracto.",
      "Tipo primitivo.",
      "Tipo abstracto.",
      "Ninguna de las anteriores."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. Tipo primitivo o abstracto.\nSegún el material de estudio, concretamente en el apartado donde se explica el concepto y la estructura de los arrays, se establece de forma explícita que un array puede almacenar dos tipos de datos: primitivo y abstracto o referencia. Los tipos primitivos abarcan datos como int, long, double o boolean, mientras que los tipos abstractos o de referencia pueden contener cualquier objeto. El resumen de la unidad reitera esta idea señalando que los arrays permiten almacenar elementos del mismo tipo primitivo o abstracto.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLas opciones B y C son falsas por ser incompletas, ya que en Java la declaración de los elementos de un array no está limitada exclusivamente a una sola de estas categorías, sino que el lenguaje soporta ambas.\nAl ser correcta la opción A, que engloba la respuesta completa, la opción D queda lógicamente descartada."
  },
  {
    q: "¿Es posible cambiar el tamaño de un array durante su ejecución?",
    options: [
      "Sí.",
      "Sí, solo cuando tenga un primer valor asignado.",
      "Sí, en cualquier momento.",
      "No, solo se puede indicar su tamaño en la declaración inicial."
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D. No, solo se puede indicar su tamaño en la declaración inicial.\nSegún el material de estudio, concretamente en el resumen de la unidad sobre estructuras de almacenamiento, se establece de forma explícita que los arrays son objetos estáticos y secuenciales, y no es posible cambiar su tipo de datos ni su tamaño para incrementarlo o decrementarlo en ejecución. Tienen un número fijo de valores que queda determinado en el momento exacto de su creación o instanciación.\nSi durante el programa surge la necesidad de insertar o eliminar elementos y cambiar la capacidad, la teoría indica que obligatoriamente hay que declarar un nuevo array con el nuevo tamaño y copiar los datos del original, pero el array inicial no se puede redimensionar.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLas opciones A, B y C son falsas, ya que todas afirman que sí es posible modificar el tamaño del array original de forma directa. Para lograr ese comportamiento dinámico, el temario especifica que se debe utilizar un mecanismo distinto llamado colecciones, como por ejemplo ArrayList."
  },
  {
    q: "¿Qué función permite cortar una cadena de caracteres?",
    options: [
      "replace(String cadenaBuscada, String remplazo)",
      "substring(int posiciónInicial, int posiciónFinal)",
      "trim()",
      "contains (String cadena)"
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. substring(int posiciónInicial, int posiciónFinal).\nSegún el material de estudio, concretamente en el apartado dedicado a las operaciones con cadenas de caracteres de la clase String, el método substring se define como la función que devuelve la cadena comprendida entre las posiciones indicadas por parámetros o que extrae una parte de la cadena según la posición inicial y final. Esto es lo que comúnmente conocemos como cortar o extraer un fragmento de texto.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que replace no corta la cadena, sino que devuelve la cadena sustituyendo las partes que coinciden con la cadena buscada por otra indicada como reemplazo.\nLa opción C es falsa, debido a que trim sirve exclusivamente para eliminar espacios al principio y al final del texto.\nLa opción D es falsa, porque contains no extrae ni corta texto, sino que únicamente devuelve verdadero o falso si el String contiene la cadena pasada por parámetro."
  },
  {
    q: "El tipo String se considera por ser:",
    options: [
      "Tipo primitivo que define una cadena de caracteres.",
      "Tipo primitivo que define una agrupación de datos de tipo carácter.",
      "Tipo primitivo que define un conjunto de cadenas.",
      "Todas las anteriores son falsas."
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D. Todas las anteriores son falsas.\nSegún el material de estudio, concretamente en el resumen dedicado a las cadenas de caracteres, se advierte textualmente que aunque puede causar confusión String no es un tipo primitivo. El temario lo define de forma explícita como un tipo de datos no primitivo para representar una cadena de caracteres, recordando que en Java para esto se utilizan objetos de clase String. Además, una pista visual clave es que se declara con su primera letra en mayúscula, como las clases, a diferencia de los tipos primitivos que van en minúscula.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLas opciones A, B y C son falsas, ya que todas parten de la afirmación errónea de que String es un tipo primitivo. En Java, los tipos primitivos son byte, short, int, long, float, double, char y boolean, mientras que las cadenas de caracteres se manejan a través de la clase String."
  },
  {
    q: "Indica que código es el correcto para cambiar el número 10,5 a cadena.",
    options: [
      "String.valueOf(10,5f);",
      "Float.parseFloat(10,5f);",
      "New String(10,5f);",
      "String.parseString(10,5f);"
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. String.valueOf(10,5f).\nSegún el material de estudio, concretamente en el apartado de conversiones de cadenas de caracteres, se especifica de forma literal que para convertir un valor numérico a cadena se debe utilizar el método String.valueOf(numero).\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción B es falsa, ya que Float.parseFloat realiza la operación contraria: sirve para convertir un texto de tipo String a un valor numérico float.\nLas opciones C y D son incorrectas, debido a que no son los métodos estipulados ni reconocidos en Java para realizar la conversión de un número a texto."
  },
  {
    q: "Indica que código es el correcto para inicializar un array",
    options: [
      "int [][] numeros = new int[2][1]; numeros[0][0] = 1; numeros[1][0] = 2;",
      "int [][] numeros1 = {{1},{2}};",
      "int [][] numeros2 = números.clone();",
      "Todas las opciones son correctas."
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D. Todas las opciones son correctas.\nSegún el material de estudio, concretamente en los apartados dedicados a la declaración, creación e inicialización de arrays, así como en las operaciones de copia, en Java existen múltiples formas válidas de inicializar un array, y las opciones A, B y C representan sintaxis correctas contempladas en el temario.\nLa opción A es correcta, ya que ilustra la inicialización elemento a elemento. El temario especifica que primero se crea el array y posteriormente se accede a cada posición para introducir su valor usando índices.\nLa opción B es correcta, porque representa la inicialización directamente en la declaración mediante llaves.\nLa opción C es correcta, debido a que el temario explica que para hacer una copia de un array, y así inicializar uno nuevo a partir de otro existente, se puede utilizar el método .clone().\nAl ser los tres códigos expuestos formas correctas y contempladas en el lenguaje Java para darle valores iniciales a un array, la opción D es la única respuesta global válida."
  },
  {
    q: "Si queremos hacer una copia exacta y que el objeto sea independiente de un array de tipo clase estamos hablando de:",
    options: [
      "Copia shallow",
      "Copia deep",
      "Copia uno a uno",
      "Copia incremental"
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. Copia deep.\nSegún el material de estudio, concretamente en el apartado dedicado a la copia de arrays y en el glosario de conceptos, se establece de forma literal que una copia deep o profunda es el método utilizado para hacer una copia exacta de los mismos valores de forma que la copia será independiente del original. Al apuntar a una dirección de memoria diferente, si se modifica el array original o la copia, el cambio no tendrá efecto en la otra.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que la copia shallow o poco profunda hace una copia de las direcciones de memoria a las que apuntan los elementos, por lo que no es una copia independiente y cualquier modificación afecta a ambas.\nLas opciones C y D son incorrectas, debido a que el material de estudio divide las operaciones de copia de arrays exclusivamente en dos tipos, deep y shallow, por lo que estas denominaciones no forman parte de los mecanismos estipulados en la teoría."
  },
  {
    q: "Si se quiere acceder al primer y último elemento de un array de tipo int con un total de valores de 10, usaremos el siguiente código:",
    options: [
      "int primerElemento = nombreArray[1]; int ultimoElemento = nombreArray[9];",
      "int primerElemento = nombreArray[1]; int ultimoElemento = nombreArray[10];",
      "int primerElemento = nombreArray[0]; int ultimoElemento = nombreArray[9];",
      "int primerElemento = nombreArray[0]; int ultimoElemento = nombreArray[10];"
    ],
    correct: 2,
    explanation: "La respuesta correcta es la C. int primerElemento = nombreArray[0]; int ultimoElemento = nombreArray[9];\nSegún el material de estudio, concretamente en los apartados dedicados al acceso de los elementos de un array, se establece de forma literal que el índice va desde la primera posición 0 hasta la última que será la cantidad total menos 1. Las diapositivas del temario refuerzan este concepto indicando explícitamente que el primer elemento tiene la posición 0 y el último elemento será el número total de elementos menos 1. Por lo tanto, si el array tiene un total de 10 valores, el primer elemento se encuentra en el índice 0 y el último en el índice 9.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que asume erróneamente que el índice del primer elemento empieza en 1.\nLa opción B es falsa, debido a que asume que los índices van del 1 al 10. En Java, intentar acceder a la posición 10 de un array de 10 elementos provocaría un error ArrayIndexOutOfBoundsException.\nLa opción D es falsa, porque aunque acierta en que la primera posición es la 0, intenta acceder al último elemento utilizando el índice 10, el cual está fuera de los límites del array."
  },
  {
    q: "Un array se puede definir como:",
    options: [
      "Un objeto estático que almacena elementos de forma secuencial un número ilimitado de valores.",
      "Un objeto estático que almacena elementos de forma secuencial un número limitado de valores.",
      "Un objeto dinámico que almacena elementos de forma secuencial un número limitado de valores.",
      "Un objeto dinámico que almacena elementos de forma secuencial un número ilimitado de valores."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. Un objeto estático que almacena elementos de forma secuencial un número limitado de valores.\nSegún el material de estudio, concretamente en el apartado donde se explica el concepto de estas estructuras, se define literalmente que un array es un objeto estático que almacena o contiene elementos de forma secuencial un número fijo de valores del mismo tipo. Además, las diapositivas de la unidad lo resumen indicando que se caracteriza por ser un objeto estático, que contiene elementos de forma secuencial y que posee un número finito de elementos. Al tener un número fijo y finito, su capacidad es limitada.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que afirma que puede almacenar un número ilimitado de valores. El temario especifica claramente que los arrays tienen un límite fijo de valores y no es posible incrementar o decrementar su tamaño en ejecución.\nLas opciones C y D son falsas, debido a que catalogan al array como un objeto dinámico. El material de estudio es explícito al señalar que los arrays son objetos estáticos. Las estructuras dinámicas que pueden variar su tamaño durante la ejecución son las colecciones, como ArrayList."
  }
]
        },

        unidad9: {
          name: "Unidad 9: Colecciones",
          questions:  [
  {
    q: "¿Qué es una colección?",
    options: [
      "Una estructura estática que almacena elementos de forma secuencial con un tamaño ilimitado de valores.",
      "Una estructura estática que almacena elementos con un tamaño limitado de valores.",
      "Una estructura dinámica que almacena un grupo de elementos limitado.",
      "Una estructura dinámica que almacena un grupo de elementos ilimitado."
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D. Una estructura dinámica que almacena un grupo de elementos ilimitado.\nSegún el material de estudio, concretamente en el resumen de la unidad dedicada a las colecciones y tipos abstractos de datos, se define de forma explícita que las colecciones son estructuras dinámicas de un tamaño ilimitado que facilitan el tratamiento de un conjunto de valores, como añadir, eliminar, buscar, ordenar, etc. El temario añade que esto permite variar su tamaño según las necesidades requeridas, resolviendo así las limitaciones que presentan los arrays tradicionales.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLas opciones A y B son falsas, ya que catalogan a las colecciones como una estructura estática. El temario hace mucho hincapié en que las colecciones son estructuras dinámicas, y que la estructura que se define por ser un objeto estático es el array.\nLa opción C es falsa, debido a que indica que el grupo de elementos es limitado. Una de las principales ventajas de las colecciones frente a los arrays es precisamente que permiten tener un conjunto dinámico de tamaño ilimitado."
  },
  {
    q: "Collection es la interfaz de:",
    options: [
      "Set, List y Queue",
      "Map",
      "TreeMap",
      "Ninguna de las anteriores"
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. Set, List y Queue.\nEl material de estudio establece explícitamente, en la unidad dedicada a las colecciones, que la interfaz Collection es la raíz para las colecciones Set, List y Queue. El resumen de la unidad reitera esta estructura jerárquica indicando que, de las dos interfaces principales para definir colecciones, Collection y Map, es concretamente de Collection de donde descienden las interfaces Set, List y Queue.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción B es falsa, ya que el temario especifica que Map es una interfaz completamente distinta a Collection. Map difiere en que requiere el uso de una estructura de clave-valor para cada elemento, manteniéndose como una jerarquía principal separada.\nLa opción C es falsa, debido a que TreeMap no es una interfaz base de Collection, sino una clase concreta que implementa o hace uso de la interfaz Map.\nAl ser cierta y exacta la opción A, la opción D queda lógicamente descartada."
  },
  {
    q: "Con ArrayDeque se puede implementar:",
    options: [
      "Una cola.",
      "Una pila.",
      "Una cola y pila simultáneamente.",
      "Todas las opciones son correctas."
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D. Todas las opciones son correctas.\nSegún el material de estudio, concretamente en el apartado dedicado a la interfaz Queue de las colecciones, se define de forma literal a la clase ArrayDeque como una estructura que puede implementar una cola, una pila o ambos a la vez, ya que permite añadir por delante y por detrás. Las diapositivas de la unidad reafirman este concepto indicando que es una estructura que aplica tanto la metodología FIFO para la cola como LIFO para la pila.\nA modo de aclaración sobre por qué la opción D es la única que engloba toda la verdad:\nLas opciones A y B son ciertas individualmente, ya que la estructura está diseñada para funcionar perfectamente como una cola clásica o como una pila.\nLa opción C es cierta, debido a que el temario especifica textualmente que puede operar de ambas formas a la vez gracias a su capacidad de interactuar libremente por ambos extremos.\nAl ser correctos los tres escenarios anteriores, la opción D es la respuesta global válida."
  },
  {
    q: "Indica la principal característica de una colección Set",
    options: [
      "Puede tener elementos repetidos.",
      "Ordena sus elementos.",
      "Permite tener valores null.",
      "No puede tener elemento repetidos."
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D. No puede tener elementos repetidos.\nSegún el material de estudio, concretamente en el apartado dedicado a las colecciones de tipo Set y en el resumen de la unidad, se establece de forma literal y explícita que la interfaz Set hace uso de conjuntos de datos y su principal característica es no tener elementos duplicados.\nA modo de aclaración sobre por qué las demás opciones no son la respuesta correcta:\nLa opción A es totalmente falsa, ya que afirma exactamente lo contrario a la definición principal de esta interfaz.\nLa opción B es incorrecta como característica principal, debido a que la ordenación no es un rasgo general de la interfaz Set. Aunque implementaciones específicas como TreeSet sí ordenan sus elementos, HashSet no lo hace.\nLa opción C es incorrecta como característica definitoria, porque la posibilidad de permitir valores null depende de la clase concreta que implemente la interfaz, no de la interfaz Set en general."
  },
  {
    q: "La interfaz Map almacena siempre sus elementos haciendo uso de:",
    options: [
      "Una clave como identificador y el valor del elemento.",
      "Una tabla hash.",
      "Índices.",
      "No usa nada para almacenar sus elementos."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. Una clave como identificador y el valor del elemento.\nSegún el material de estudio, concretamente en la unidad dedicada a las colecciones, se establece de forma literal que la interfaz Map permite agrupar datos teniendo que hacer uso de una clave para cada elemento, es decir, una estructura clave-valor. El temario especifica que siempre requiere de un tipo para representar la clave y otro para el elemento, donde la clave actúa como un identificador único.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción B es falsa como afirmación general para la interfaz Map, ya que no todas sus implementaciones utilizan una tabla hash. Por ejemplo, TreeMap hace uso de una estructura en árbol.\nLa opción C es falsa, debido a que el uso de índices es característico de arrays y listas, no de los mapas.\nLa opción D es falsa, porque el material de estudio detalla precisamente el mecanismo que utiliza, basado siempre en pares clave-valor."
  },
  {
    q: "PriorityQueue se puede definir por:",
    options: [
      "Es una cola que hace uso de la interfaz Collection, almacenando elementos duplicados y ordenándolos por su orden natural o definido por el usuario.",
      "Es una cola que hace uso de la interfaz Collection, almacenando elementos únicos, sin duplicados y ordenándolos según una prioridad.",
      "Es una cola que hace uso de la interfaz Collection, almacenando elementos duplicados, y ordenándolos según una prioridad.",
      "Es una cola que hace uso de la interfaz Map, almacenando elementos únicos, sin duplicados y ordenándolos según una prioridad."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. Es una cola que hace uso de la interfaz Collection, almacenando elementos duplicados y ordenándolos por su orden natural o definido por el usuario.\nSegún el material de estudio, concretamente en los apartados dedicados a la interfaz Queue y a la clase PriorityQueue, se establece que Queue es una interfaz de tipo colección, ya que la interfaz Collection es la raíz para las colecciones Set, List y Queue. Además, se indica explícitamente que estas colas permiten tener elementos duplicados.\nRespecto a su ordenación particular, el temario define a PriorityQueue señalando que la prioridad es marcada por el orden natural del tipo y que es posible definir una prioridad propia usando Comparable. Esta explicación coincide exactamente con la afirmación de la opción A.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción B es falsa, ya que afirma que almacena elementos únicos, sin duplicados. El temario especifica claramente que PriorityQueue sí permite valores duplicados.\nLa opción C es incompleta frente a la A, porque aunque acierta en los duplicados y en que usa una prioridad, no recoge con la misma precisión que esa prioridad puede venir dada por el orden natural o por una definida por el usuario.\nLa opción D es falsa, debido a que indica erróneamente que hace uso de la interfaz Map."
  },
  {
    q: "Que estructura permite almacenar los elementos ordenados en una colección Set",
    options: [
      "HashSet.",
      "LinkedHashSet.",
      "TreeSet.",
      "Ninguna de las anteriores."
    ],
    correct: 2,
    explanation: "La respuesta correcta es la C. TreeSet.\nSegún el material de estudio, concretamente en el apartado dedicado a las colecciones de la interfaz Set, la clase TreeSet se define como una estructura en árbol binario cuyas principales características incluyen explícitamente que los elementos están ordenados ascendentemente según sus valores. El temario detalla además que este criterio de ordenación viene establecido por el orden natural del tipo de dato o puede definirse de forma personalizada mediante Comparator.\nA modo de aclaración sobre por qué las demás opciones no encajan con la definición solicitada:\nLa opción A es falsa, ya que HashSet se caracteriza porque sus elementos no están ordenados.\nLa opción B no es la respuesta esperada en este contexto, debido a que LinkedHashSet mantiene el orden de inserción, pero no ordena los elementos por su valor.\nAl ser cierta y exacta la opción C, la opción D queda lógicamente descartada."
  },
  {
    q: "Que hace el método int lastIndex0f(E Elemento) de la clase ArrayList",
    options: [
      "Devuelve la posición de la primera ocurrencia del elemento.",
      "Devuelve la posición de la última ocurrencia del elemento.",
      "Devuelve un valor mayor de 0 si encuentra el elemento.",
      "Devuelve en valor menor de 0 si encuentra el elemento."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. Devuelve la posición de la última ocurrencia del elemento.\nSegún el material de estudio, concretamente en el apartado donde se explican los principales métodos de la clase ArrayList dentro de la unidad de colecciones, se define de forma explícita que el método int lastIndexOf(E Elemento) sirve para devolver la posición de la última ocurrencia del elemento.\nA modo de aclaración sobre por qué las demás alternativas son incorrectas:\nLa opción A es falsa, ya que devolver la posición de la primera ocurrencia del elemento corresponde al método indexOf(E Elemento).\nLas opciones C y D son falsas, debido a que no reflejan el comportamiento real ni la definición estipulada en la teoría para este método. Su finalidad es localizar el índice de la última vez que aparece un elemento."
  },
  {
    q: "Que tipo de interfaces raíces existen para implementar colecciones",
    options: [
      "ArrayList y LinkedList",
      "Collection y Map",
      "Collection y ArrayDeque",
      "Ninguna de las anteriores"
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. Collection y Map.\nSegún el material de estudio, concretamente en el resumen de la unidad dedicada a las colecciones y tipos abstractos de datos, se establece de forma explícita que existen dos interfaces principales para definir colecciones: Collection y Map. El temario detalla que Collection es la raíz para Set, List y Queue, mientras que Map se mantiene como una jerarquía principal separada por su estructura de clave-valor.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que ArrayList y LinkedList son clases concretas, no interfaces raíces.\nLa opción C es falsa, debido a que aunque Collection sí es una interfaz raíz, ArrayDeque es una clase que hace uso de Queue, no una interfaz principal.\nAl ser cierta y exacta la opción B, la opción D queda lógicamente descartada."
  },
  {
    q: "Se puede definir un ArrayList como:",
    options: [
      "Un array estático que no se puede modificar su tamaño en ejecución.",
      "Un array dinámico que se puede modificar su tamaño en ejecución.",
      "Un array estático ordenado que se puede modificar su tamaño en ejecución.",
      "Un array dinámico ordenado que se puede modificar su tamaño en ejecución."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. Un array dinámico que se puede modificar su tamaño en ejecución.\nSegún el material de estudio, concretamente en el apartado dedicado a la colección ArrayList, esta estructura se define de forma literal como la implementación de un array dinámico haciendo uso de índices y añadiendo la mejora de que puede variar su tamaño en ejecución.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLas opciones A y C son falsas, ya que afirman que es un array estático. El temario hace especial hincapié en que la estructura estática tradicional es el array básico, mientras que ArrayList surge precisamente como una estructura dinámica para superar esa limitación.\nLa opción D es incorrecta como definición principal porque la idea de ordenado suele referirse a colecciones que ordenan automáticamente sus valores, como TreeSet. Aunque ArrayList mantiene el orden de inserción, su definición fundamental se centra en ser un array dinámico que puede redimensionarse."
  }
]


        },

        unidad10: {
          name: "Unidad 10: Excepciones",
          questions:  [
  {
    q: "¿Qué es una excepción?",
    options: [
      "Un error producido en tiempo de ejecución y que altera el flujo normal del programa.",
      "Un evento producido en tiempo de compilación y que altera el flujo normal del programa.",
      "Un código excepcional que se usa cuando se produce un evento.",
      "Un código excepcional que se usa en casos especiales."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. Un error producido en tiempo de ejecución y que altera el flujo normal del programa.\nSegún el material de estudio, concretamente en el resumen dedicado al control y manejo de excepciones, se define de forma explícita que las excepciones son eventos producidos por un error que alteran el flujo normal de ejecución. Además, en la teoría de la unidad se añade que una excepción es un evento ante una situación no prevista, como parámetros no definidos, flujo incorrecto o errores de conectividad, y que siempre se produce en tiempo de ejecución.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción B es falsa, ya que afirma que el evento se produce en tiempo de compilación, cuando el texto indica explícitamente que sucede durante el tiempo de ejecución del programa.\nLas opciones C y D son incorrectas, debido a que definen la excepción como un código excepcional. Según la teoría, las excepciones no son código, sino eventos o errores resultantes de fallos funcionales o lógicos. El código que se usa cuando sucede una excepción se denomina tratamiento de excepciones, no la excepción en sí."
  },
  {
    q: "Como podemos capturar una excepción",
    options: [
      "Incluir el código que puede provocar una excepción dentro del bloque try.",
      "Incluir el código que puede provocar una excepción dentro del bloque catch.",
      "Incluir el código que puede provocar una excepción dentro del bloque finally.",
      "Incluir el código que puede provocar una excepción dentro de un método exclusivo."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. Incluir el código que puede provocar una excepción dentro del bloque try.\nSegún el material de estudio, concretamente en el resumen de la unidad sobre el control y manejo de excepciones, para capturar y dar tratamiento a una excepción se debe hacer uso de la estructura try/catch/finally. El temario especifica de forma textual que dentro de try se pondrá todo el código que puede producir el error.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción B es falsa, ya que el bloque catch no aloja el código que origina el fallo, sino el código para dar tratamiento a la excepción una vez que esta ya se ha producido.\nLa opción C es falsa, debido a que el bloque finally está destinado a alojar el código que se realizará tanto si se produce la excepción como si no.\nLa opción D es incorrecta, porque el temario no estipula que el código problemático deba aislarse obligatoriamente dentro de un método exclusivo. El procedimiento estándar es envolver esas líneas con la estructura try."
  },
  {
    q: "Como podemos tratar una excepción",
    options: [
      "Incluir el código correctivo dentro del bloque try.",
      "Incluir el código correctivo dentro del bloque catch.",
      "Incluir el código correctivo dentro del constructor.",
      "Incluir el código correctivo dentro de un método exclusivo."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. Incluir el código correctivo dentro del bloque catch.\nSegún el material de estudio, concretamente en el apartado dedicado a la sintaxis para el manejo y captura de excepciones, se establece de forma explícita que dentro del bloque catch se debe colocar el código para dar tratamiento a la excepción. Es decir, es el lugar designado para alojar el código correctivo o las instrucciones a seguir una vez que el error ha sido interceptado.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que el bloque try está destinado exclusivamente a englobar todo el código que puede producir el error, no su posterior corrección.\nLas opciones C y D son incorrectas, debido a que la teoría no estipula que el tratamiento del error deba realizarse obligatoriamente creando constructores o métodos exclusivos. El mecanismo estándar es el bloque catch."
  },
  {
    q: "Haciendo uso de throw podemos:",
    options: [
      "Invocar nuevas excepciones.",
      "Capturar una excepción.",
      "Propagar excepciones en un método.",
      "Ninguna de las anteriores."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. Invocar nuevas excepciones.\nSegún el material de estudio, concretamente en el apartado de manejo de excepciones, se indica que nosotros mismos podemos provocar o invocar una excepción por iniciativa propia ante un error contemplado. Para realizar este lanzamiento, la teoría especifica que tenemos que usar la palabra reservada throw junto con una instanciación de una excepción.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción B es falsa, ya que capturar una excepción no se realiza con throw, sino haciendo uso de la estructura try/catch.\nLa opción C es falsa, debido a que para propagar una excepción en un método se utiliza la palabra reservada throws, con s al final. El temario hace especial hincapié en no confundir throw con throws."
  },
  {
    q: "Indica que recomendación no es correcta.",
    options: [
      "No abusar de excepciones.",
      "Hacer uso de excepciones genéricas.",
      "No crear nuevas excepciones y reutilizar las existentes.",
      "No hacer tratamiento de excepciones graves."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. Hacer uso de excepciones genéricas.\nSegún el material de estudio, concretamente en el apartado de recomendaciones de uso de excepciones, la directriz real es exactamente la contraria: se debe evitar tratar excepciones genéricas. El temario especifica que no se debe hacer uso de clases padre generales como Throwable, Exception o Error, sino que es recomendable captar la excepción más detallada posible.\nA modo de aclaración sobre por qué las demás opciones son recomendaciones correctas:\nLa opción A es válida, ya que el temario aconseja establecer validaciones previas y un diseño de código sencillo para evitar la mayor cantidad de excepciones posibles.\nLa opción C es válida, debido a que Java ya aporta la mayoría de las excepciones necesarias, y solo se recomienda crear nuevas si la funcionalidad del programa lo requiere específicamente.\nLa opción D es válida, porque si se produce una excepción grave, hacer un tratamiento no ofrece garantías de que el programa pueda recuperar su estabilidad."
  },
  {
    q: "La pila de llamadas se puede definir como:",
    options: [
      "Una lista de métodos que podemos usar.",
      "Un contenedor de métodos que ya no se están usando.",
      "Una estructura que guarda el flujo de llamadas que se está ejecutando.",
      "Ninguna de las anteriores."
    ],
    correct: 2,
    explanation: "La respuesta correcta es la C. Una estructura que guarda el flujo de llamadas que se está ejecutando.\nSegún el material de estudio, concretamente en el glosario de conceptos de la unidad dedicada al control y manejo de excepciones, se define de forma explícita a la pila de llamadas como una estructura LIFO que guarda todo el flujo de llamadas a métodos del código en el programa. El temario detalla además que, cuando se ejecuta un programa, se empieza desde la clase que contiene el método main y las posteriores llamadas a otras clases y métodos se van acumulando, estableciendo así el flujo activo que da forma a esta pila de llamadas.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que la pila no representa un listado estático de métodos disponibles, sino un registro dinámico de la secuencia de ejecuciones en curso.\nLa opción B es falsa, debido a que indica exactamente lo contrario a su verdadero propósito. La pila alberga los métodos que sí están actualmente en ejecución o pendientes de finalizar, no los que ya no se están usando."
  },
  {
    q: "Que hace finally en un bloque try/catch",
    options: [
      "Ejecuta el código de su interior cuando se produce una excepción.",
      "Ejecuta el código de su interior siempre.",
      "Ejecuta el código de su interior cuando no se produce una excepción.",
      "Finaliza el programa."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. Ejecuta el código de su interior siempre.\nSegún el material de estudio, concretamente en el resumen de la unidad de control y manejo de excepciones, se establece de forma explícita que dentro del bloque finally se añadirá código que se ejecutará siempre independientemente de si se produce una excepción o no. Las diapositivas del temario reafirman este concepto definiendo a finally exactamente como el lugar para el código que siempre se ejecuta.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que el código que se ejecuta específicamente cuando se produce una excepción debe alojarse dentro del bloque catch, no en finally.\nLa opción C es falsa, debido a que finally no está condicionado a que no haya errores, sino que se ejecuta tanto si el bloque try tuvo éxito como si derivó en un error capturado.\nLa opción D es falsa, porque el objetivo de finally no es finalizar el programa, sino garantizar la ejecución de ciertas acciones críticas como cerrar conexiones o liberar recursos."
  },
  {
    q: "Que permite hacer con la palabra reservada throws",
    options: [
      "Invocar nuevas excepciones.",
      "Propagar excepciones en un método.",
      "Capturar una excepción.",
      "Ninguna de las anteriores."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. Propagar excepciones en un método.\nSegún el material de estudio, concretamente en el apartado de propagación de excepciones y en el glosario de la unidad, se establece de forma literal que throws es la palabra reservada para propagar en un método una excepción.\nEl temario especifica que si hay partes del código que pueden producir una excepción, pero no queremos capturarla o tratarla en ese momento, podemos propagar la excepción para que sea el método principal que hizo la llamada quien la trate. Para ello, se debe indicar en la cabecera del método la palabra reservada throws.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que para invocar o lanzar nuevas excepciones se utiliza throw, sin s final.\nLa opción C es falsa, debido a que para capturar una excepción no se usan estas palabras reservadas, sino la estructura try/catch."
  },
  {
    q: "Todas las excepciones deben de heredar de:",
    options: [
      "La clase que contiene el método main o cualquier subclase.",
      "La clase Throwable o cualquier subclase.",
      "La clase System o cualquier subclase.",
      "Ninguna de las anteriores."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. La clase Throwable o cualquier subclase.\nSegún el material de estudio, concretamente en el apartado dedicado a la jerarquía de excepciones, se establece de forma explícita que todas las excepciones tienen una jerarquía usando como raíz java.lang.Throwable. Por lo tanto, la teoría especifica literalmente que si se necesita definir una nueva excepción personalizada, esta ha de heredar obligatoriamente de Throwable o cualquiera de sus hijos, como Exception o Error.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que la clase que contiene el método main es simplemente el punto de entrada de la aplicación y no tiene relación con la jerarquía base de las excepciones.\nLa opción C es falsa, debido a que la raíz principal de toda la jerarquía para el control y manejo de errores en Java es Throwable, no System.\nAl ser cierta y exacta la opción B, la opción D queda lógicamente descartada."
  },
  {
    q: "Un tipo de excepción Checked",
    options: [
      "Es una excepción de carácter grave que no es recomendable tratar.",
      "Es una excepción de carácter grave que hay que tratar.",
      "Es una excepción de carácter leve que es obligatorio tratar.",
      "Es una excepción de carácter leve que no es recomendable tratar."
    ],
    correct: 2,
    explanation: "La respuesta correcta es la C. Es una excepción de carácter leve que es obligatorio tratar.\nSegún el material de estudio, concretamente en la clasificación de las excepciones por su grado de error, se define a las excepciones Checked de forma explícita como excepciones de consideración leve y controladas. Además, el temario especifica literalmente que es obligatorio hacer tratamiento de este tipo de excepción para permitir continuar con el programa.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLas opciones A y B son falsas, ya que catalogan a este tipo de excepción como de carácter grave. El temario establece claramente que las excepciones Checked son errores leves. Las excepciones que se consideran fallos graves son las Unchecked.\nLa opción D es falsa, debido a que aunque acierta en que es una excepción de carácter leve, indica erróneamente que no es recomendable tratarla. El material subraya expresamente lo contrario: hacer el tratamiento de una excepción Checked es obligatorio."
  }
]

        },

        unidad11: {
          name: "Unidad 11: Recursividad",
          questions: [
  {
    q: "En la recursividad cruzada o indirecta",
    options: [
      "Existe una sola llamada a si mismo.",
      "Existe dos metodos distintos que se llaman entre si.",
      "Existe mas de una llamada a si misma.",
      "En la llamada a si misma, uno de los parametros es la propia llamada."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. Existe dos métodos distintos que se llaman entre sí.\nSegún el material de estudio, concretamente en los apartados dedicados a los tipos de recursividad y en el resumen de la unidad 11, se define de forma explícita a la recursividad cruzada o indirecta como aquella donde hay dos métodos con una llamada al otro y viceversa. El temario detalla que en este tipo de recursividad el método A en su cuerpo llama al método B y el método B en su cuerpo llama al método A.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que afirmar que existe una sola llamada a sí mismo corresponde exactamente a la definición de la recursividad simple.\nLa opción C es falsa, debido a que el escenario en el que existe más de una llamada a sí mismo dentro del mismo método es la definición literal de la recursividad múltiple.\nLa opción D es falsa, porque la situación en la que aparece como parámetro de la llamada otra llamada define estrictamente a la recursividad anidada."
  },
  {
    q: "En la recursividad nos vamos a encontrar siempre:",
    options: [
      "Una condicion de terminación o caso base.",
      "Un método que se llama a si mismo una o mas veces. O indirectamente entre metodos.",
      "La opcion a) y b) es correcta.",
      "Ninguna de las opciones es correcta."
    ],
    correct: 2,
    explanation: "La respuesta correcta es la C. La opción A y B es correcta.\nSegún el material de estudio, concretamente en el resumen y los apartados teóricos de la unidad dedicada a la recursividad, se establecen de forma explícita ambas afirmaciones como elementos definitorios e indispensables de esta técnica de programación.\nEn relación con la opción B, el texto indica textualmente que la principal característica de la recursividad es que en el mismo cuerpo del método existe una o más llamada al propio método. Además, al explicar los tipos de recursividad, el temario confirma que estas llamadas pueden ser simples, múltiples o cruzadas o indirectas.\nEn relación con la opción A, el temario especifica que al plantear un problema con recursividad es necesario definir una condición de terminación o caso base. Las diapositivas recalcan como regla de diseño que debe haber siempre un caso base para terminar, ya que de lo contrario el comportamiento derivaría en un bucle infinito.\nAl ser los dos apartados condiciones teóricas estrictamente necesarias y presentes siempre en la recursividad, la opción conjunta C es la respuesta definitiva."
  },
  {
    q: "La complejidad algoritmica se puede medir:",
    options: [
      "Con la anotación Big-0 (Notación Asintótica o Notación Landau).",
      "Con la anotación cromática.",
      "En unidades de tiempo.",
      "En unidades metricas."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. Con la anotación Big-0 (Notación Asintótica o Notación Landau).\nSegún el material de estudio, concretamente en el apartado y el resumen dedicados a la complejidad algorítmica de la unidad 11, se establece de forma literal que la forma de medir la complejidad algorítmica es mediante la notación Big-O, también llamada Notación Asintótica o Notación Landau. Esta notación sirve para medir cómo se va a comportar el algoritmo en función del tamaño de los datos de entrada.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción C es falsa como unidad de medida. El temario especifica que la complejidad algorítmica sí estudia la cantidad de recursos que puede consumir una solución en base al tiempo que tarda y la memoria que necesita, pero la medición estandarizada no se hace en unidades de tiempo literales, sino precisamente mediante la notación asintótica o Big-O.\nLas opciones B y D son completamente falsas, ya que anotación cromática o unidades métricas son términos que no guardan ninguna relación con la teoría de análisis de algoritmos estipulada en el material."
  },
  {
    q: "La diferencia entre la recursividad simple y multiple depende de:",
    options: [
      "El número de llamadas.",
      "Si en los parametros de una de las llamadas se incluye almenos una propia llamada.",
      "La cantidad de métodos que hacen las llamadas.",
      "Ninguna de las anteriores."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. El número de llamadas.\nSegún el material de estudio, concretamente en el apartado y resumen dedicados a los tipos de recursividad, la diferencia entre estas dos categorías radica exclusivamente en cuántas veces el método se invoca a sí mismo. El temario lo define literalmente de la siguiente manera: la recursividad simple solo existe una sola llamada a sí mismo en el cuerpo del método, mientras que la recursividad múltiple existe más de una llamada a sí mismo en el cuerpo del método.\nA modo de aclaración sobre por qué las demás opciones definen conceptos diferentes y, por tanto, son incorrectas:\nLa opción B es falsa, ya que la característica de que aparezca como parámetro de la llamada otra propia llamada define estrictamente a la recursividad anidada.\nLa opción C es falsa, debido a que la existencia de dos o más métodos distintos que se hacen llamadas entre sí es la definición de la recursividad cruzada o indirecta.\nAl ser la opción A cierta y estar estipulada en la teoría, la opción D queda lógicamente descartada."
  },
  {
    q: "Que orden de complejidad es la peor:",
    options: [
      "O(1)",
      "O(n log n)",
      "O(n2)",
      "O(log n)"
    ],
    correct: 2,
    explanation: "La respuesta correcta es la C. O(n2).\nSegún el material de estudio, concretamente en el apartado dedicado a la complejidad algorítmica de la unidad 11, los distintos tipos de orden están clasificados explícitamente según el coste que consumen de recursos. El temario detalla que el orden de menor a mayor consumo es el siguiente: O(1) < O(log n) < O(n) < O(n log n) < O(n2) < O(n3) < O(na) < O(an) < O(n!).\nSiguiendo esta jerarquía oficial estipulada en la teoría, de las opciones proporcionadas en la pregunta, la complejidad cuadrática O(n2) es la que conlleva un mayor coste de recursos y, por tanto, representa el peor orden de complejidad.\nA modo de aclaración sobre las demás opciones:\nLa opción A es falsa, ya que O(1) es la más rápida porque el tiempo es constante y no varía según el tamaño de los datos.\nLa opción D es falsa, ya que O(log n) es muy eficiente y se aplica típicamente al dividir el problema en partes más pequeñas.\nLa opción B es falsa, porque aunque O(n log n) es menos eficiente que las anteriores, sigue siendo mejor que la cuadrática O(n2)."
  },
  {
    q: "Que reglas básicas nos ayuda a calcular la orden de complejidad de un algoritmo:",
    options: [
      "En la recursividad la orden de complejidad depende del caso base y de los recurrentes.",
      "Las sentencias if/else su orden se cogera de la mayor de cualquiera de sus partes condicionales.",
      "En los bucles anidados se partira de O(n2) a O(na) según el nivel de anidamiento.",
      "Todas las anteriores son correctas."
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D. Todas las anteriores son correctas.\nSegún el material de estudio, concretamente en el apartado de la unidad 11 dedicado a las reglas básicas para el cálculo de órdenes de complejidad, todas las afirmaciones expuestas en las opciones A, B y C son pautas literales estipuladas en la teoría para determinar qué orden corresponde al desarrollo de un algoritmo.\nEn relación con la opción A, el temario especifica textualmente que en recursividad la complejidad del algoritmo viene dada por el caso base y de los recurrentes.\nEn relación con la opción B, el texto establece como regla básica que en estructuras condicionales, como if o if/else, la complejidad siempre será la mayor de cualquiera de sus partes condicionales.\nEn relación con la opción C, la teoría indica de forma explícita que si tenemos más de un bucle dentro de otro ya partiremos de una orden de O(n2) a O(na).\nAl ser ciertas, literales y complementarias todas estas directrices, la opción D es la respuesta definitiva que engloba correctamente a las demás."
  },
  {
    q: "Que tipos de recursividad existen:",
    options: [
      "Simple, multiple, cruzada o anidada.",
      "Simple, multiple, cruzada o anillada.",
      "Doble, unificada, indirecta o anillada.",
      "Doble, anillada, simple o cruzada."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. Simple, multiple, cruzada o anidada.\nSegún el material de estudio, concretamente en los apartados y el resumen de la unidad 11 dedicados a los tipos de recursividad, se establece de forma explícita que existen cuatro tipos o clasificaciones: recursividad simple, recursividad múltiple, recursividad cruzada o indirecta, y recursividad anidada.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLas opciones B, C y D son falsas, ya que introducen términos que no forman parte de la clasificación algorítmica expuesta en el temario, como anillada, doble o unificada.\nAl ser la opción A la única que recoge exactamente la clasificación oficial, es la respuesta correcta."
  },
  {
    q: "Que ventaja no aporta la recursividad.",
    options: [
      "Se emplea en patrones muy concretos.",
      "Apenas consume memoria.",
      "Hace mas sencillo el algoritmo.",
      "Evita el abuso de sentencias de control y bucles."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. Apenas consume memoria.\nSegún el material de estudio, concretamente en el apartado dedicado a las ventajas e inconvenientes de la unidad sobre recursividad, se establece de forma explícita exactamente lo contrario: uno de los principales inconvenientes de esta técnica es que necesita hacer uso de más memoria, aumenta la pila de llamadas considerablemente y, por consecuencia, el programa se vuelve más lento. Por lo tanto, afirmar que apenas consume memoria es falso y constituye una desventaja, no una ventaja.\nA modo de aclaración sobre por qué las demás opciones sí son ventajas genuinas:\nLas opciones A, C y D son las ventajas textuales del temario. El texto indica literalmente que la recursividad se emplea para patrones concretos que de forma iterativa no se pueden llegar a plantear, hace más sencillo el algoritmo y evita el abuso de sentencias de control y bucles."
  },
  {
    q: "Se puede definir la recursividad como:",
    options: [
      "Una técnica de resolver determinados problemas siguiendo un flujo lineal. Con diferentes llamadas a distintos métodos.",
      "Una técnica de resolver cualquier problema siguiendo un flujo lineal. Con diferentes llamadas a distintos métodos.",
      "Una técnica de resolver determinados problemas siguiendo un flujo cíclico. Extrayendo partes mas pequeñas y unirlas en una sola.",
      "Una técnica de resolver determinados problemas siguiendo un flujo cíclico, dividiendo el problema en partes más pequeñas hasta una condición de finalización."
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D. Una técnica de resolver determinados problemas siguiendo un flujo cíclico, dividiendo el problema en partes más pequeñas hasta una condición de finalización.\nSegún el material de estudio, concretamente en el apartado de la unidad 11 dedicado al concepto de recursividad, la teoría establece literalmente esta definición. El texto indica que la recursividad es una técnica que permite resolver determinados problemas de forma cíclica o circular y detalla de forma explícita que para aplicarla hay que dividir el problema en subproblemas más pequeños tantas veces como sea necesario hasta una condición de finalización.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLas opciones A y B son falsas, ya que afirman que la recursividad sigue un flujo lineal. El material subraya expresamente lo contrario al advertir que esta técnica es difícil de entender ya que no sigue un flujo lineal iterativo, sino cíclico o circular.\nLa opción C es incorrecta, debido a que, aunque acierta al identificar el flujo como cíclico, define erróneamente su mecanismo. La teoría es clara al estipular que el proceso fundamental consiste en dividir el problema de manera sucesiva hasta topar obligatoriamente con una condición de terminación o caso base."
  },
  {
    q: "Según el código \"for(int i = 100; i>0; i/=2) { }\" que orden complejidad le corresponde:",
    options: [
      "O(1)",
      "O(log n)",
      "O(n3)",
      "O(n log n)"
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. O(log n).\nSegún el material de estudio, concretamente en el apartado de cálculo de complejidad algorítmica, se presenta un caso exactamente igual donde un bucle reduce su índice dividiéndolo entre 2 en cada iteración. La teoría especifica que en estos casos el bucle nunca va a recorrer el array completo, ya que el índice por cada iteración se divide entre 2, con lo cual podemos determinar que le corresponde O(log n). Este comportamiento define a la complejidad logarítmica, ya que divide el problema en partes más pequeñas, simplificando su resolución.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que O(1) corresponde a instrucciones simples que se ejecutan una sola vez, sin bucles dependientes del tamaño de los datos.\nLa opción C es falsa, debido a que para alcanzar O(n3) se requiere normalmente la ejecución de bucles anidados de tres niveles.\nLa opción D es falsa, porque O(n log n) requiere además una parte lineal combinada con una división del problema, como ocurre en ciertos algoritmos de ordenación, y no es el caso de este bucle."
  }
]
        },

        unidad12: {
          name: "Unidad 12: Ficheros",
          questions: [
  {
    q: "¿Como podemos comprobar si un fichero o directorio existe?",
    options: [
      "Usando isFile()",
      "Usando isDirectory()",
      "Usando exists()",
      "Usando getPath()"
    ],
    correct: 2,
    explanation: "La respuesta correcta es la C. Usando exists().\nSegún el material de estudio, concretamente en la tabla de métodos para operar con sistemas de ficheros de la clase File, se establece explícitamente que el método exists() es el que comprueba si la ruta existe. Dado que una ruta puede apuntar tanto a un fichero como a un directorio, este es el método adecuado para verificar su existencia general.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa en este contexto, ya que isFile() no comprueba la existencia general de la ruta, sino que determina de forma específica si el elemento al que apunta la ruta es un fichero.\nLa opción B es falsa, debido a que isDirectory() se utiliza específicamente para comprobar si la ruta corresponde a un directorio.\nLa opción D es falsa, porque el método getPath() únicamente sirve para obtener la ruta en formato de texto y no realiza ninguna comprobación sobre si dicho archivo o directorio existe realmente en el sistema."
  },
  {
    q: "Con FileWriter podemos:",
    options: [
      "Escribir para un flujo de caracteres.",
      "Escribir para un flujo de bytes.",
      "Escribir para un flujo predeterminado.",
      "Escribir o leer un flujo de bytes."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. Escribir para un flujo de caracteres.\nSegún el material de estudio, concretamente en los apartados dedicados al manejo de flujos, la clase FileWriter se encuentra clasificada explícitamente dentro de las clases para el manejo de flujos de caracteres. El temario detalla que esta clase permite trabajar con ficheros de texto manejando la información como caracteres.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLas opciones B y D son falsas, ya que el manejo de un flujo de bytes no se realiza con FileWriter. Para escribir o leer secuencias de bytes se deben utilizar clases como FileOutputStream o FileInputStream.\nLa opción C es falsa, debido a que los flujos estándar o predeterminados no requieren el uso de FileWriter, sino de herramientas como System.out, System.err y System.in."
  },
  {
    q: "En Java un flujo se denomina:",
    options: [
      "Flush",
      "Stream",
      "Eoa",
      "Ninguna de las anteriores."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. Stream.\nSegún el material de estudio, concretamente en el apartado de introducción a los flujos de comunicación y en el resumen de la unidad dedicada a este tema, se define a los flujos de datos como una secuencia ordenada de datos que se transmiten desde una fuente hacia un destino, y la teoría especifica de forma literal que en Java se denomina Stream.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que flush no es el término para denominar a un flujo general, sino el nombre de un método específico utilizado en ciertas clases de escritura para consolidar los datos escritos.\nLa opción C es falsa, debido a que Eoa no es un término que forme parte de la arquitectura de flujos expuesta en la teoría.\nAl ser cierta y textual la opción B, la opción D queda lógicamente descartada."
  },
  {
    q: "Es habitual trabajar directamente con ficheros de tipo de datos",
    options: [
      "De bytes o caracteres.",
      "De enteros.",
      "De cadena de caracteres.",
      "De hexadecimal."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. De bytes o caracteres.\nSegún el material de estudio, concretamente en la unidad dedicada a la lectura y escritura de información, el manejo de flujos de datos y tipos de ficheros se divide en dos grandes categorías fundamentales con las que es habitual trabajar directamente: los ficheros o flujos de bytes y los ficheros o flujos de caracteres.\nLos flujos de bytes transmiten y almacenan la información en formato binario, mientras que los flujos de caracteres transmiten y almacenan datos de tipo texto.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción C es incompleta, ya que solo abarca los ficheros de texto y deja fuera toda la rama de ficheros binarios.\nLas opciones B y D son falsas, debido a que Java no categoriza los ficheros o sus flujos base como de enteros o hexadecimales. La tipología base sobre la que se asientan las lecturas y escrituras siempre es de bytes o de caracteres."
  },
  {
    q: "La serialización consiste en:",
    options: [
      "Guardar y leer datos de tipo primitivo en un fichero.",
      "Guardar y leer objetos de un fichero.",
      "Guardar y leer serie de datos en un fichero.",
      "Guardar y leer cadena de caracteres."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. Guardar y leer objetos de un fichero.\nSegún el material de estudio, concretamente en el apartado dedicado al almacenamiento de información, se define explícitamente a la serialización como el proceso de almacenar objetos en ficheros. La teoría especifica que, mediante esta técnica, es posible guardar objetos de una clase transformándolos en un conjunto de bytes para conservarlos y darles persistencia. Además, el temario detalla que el proceso inverso para recuperarlos se denomina deserialización.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que el almacenamiento de datos primitivos en ficheros binarios se realiza con clases como DataOutputStream y DataInputStream, pero eso no define técnicamente la serialización.\nLa opción C es falsa, debido a que es una descripción demasiado genérica que realmente encaja mejor con el funcionamiento de un flujo de datos estándar.\nLa opción D es falsa, porque la gestión estricta de cadenas de caracteres corresponde al trabajo con ficheros de texto, no al mecanismo de serializar objetos."
  },
  {
    q: "Las etapas de la utilización de flujos son:",
    options: [
      "Transmisión y cierre.",
      "Apertura, transmisión y cierre.",
      "Apertura y transmisión.",
      "Ninguna de las anteriores."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. Apertura, transmisión y cierre.\nSegún el material de estudio, concretamente en el apartado dedicado a la utilización de flujos y en su resumen, se establece de forma explícita que el funcionamiento para utilizar los flujos se basa en tres etapas: apertura inicial, transmisión y cierre.\nLa apertura consiste en conectar con la fuente del flujo, la transmisión corresponde al uso del flujo para leer o escribir información, y el cierre sirve para finalizar la conexión y liberar memoria y recursos.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLas opciones A y C son falsas por estar incompletas. La opción A omite la apertura, mientras que la opción C omite el cierre.\nAl ser cierta y exacta la opción B, la opción D queda lógicamente descartada."
  },
  {
    q: "Los flujos predeterminados",
    options: [
      "Son flujos que ya estan creados y no es necesario definirlos.",
      "Son flujos no habituales.",
      "Son flujos que hay que crearlos y definirlos.",
      "Ninguna de las anteriores."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. Son flujos que ya están creados y no es necesario definirlos.\nSegún el material de estudio, concretamente en el apartado de flujos predeterminados, se establece de forma literal que ya existen algunos flujos estándar de datos definidos sin necesidad de crearlos. El temario especifica explícitamente que para los flujos predeterminados o estándar no es necesario crear o cerrar el stream debido a que estas herramientas ya están desarrolladas en el sistema, refiriéndose a System.in, System.out y System.err.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción C es directamente falsa, ya que afirma justamente lo contrario de lo estipulado en el temario.\nLa opción B es falsa, debido a que referirse a ellos como no habituales carece de sentido, pues son precisamente los flujos estándar y por defecto para la comunicación más común de cualquier programa.\nAl ser la opción A literal y exacta, la opción D queda lógicamente descartada."
  },
  {
    q: "Para crear un directorio usaremos:",
    options: [
      "createNewFile()",
      "createDirectory()",
      "File(String ruta)",
      "mkdir()"
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D. mkdir().\nSegún el material de estudio, concretamente en el apartado y las tablas dedicadas a la creación y eliminación de ficheros y directorios, se establece de forma explícita que para la clase File, el método mkdir() es el que crea un directorio en la ruta que contiene File.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLa opción A es falsa, ya que el método createNewFile() no sirve para crear directorios, sino para crear un fichero vacío.\nLa opción B es falsa, debido a que createDirectory() no es el método expuesto en la teoría para este fin.\nLa opción C es falsa, porque la sintaxis File(String ruta) corresponde al constructor de la clase. Su función es únicamente inicializar el objeto en memoria apuntando a dicha ruta, pero no crea físicamente el directorio en el sistema."
  },
  {
    q: "Que clase se utilizará para acceder directamente a una parte de un fichero",
    options: [
      "FileReader",
      "RandomAccessFile",
      "BufferedReader",
      "File"
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. RandomAccessFile.\nSegún el material de estudio, concretamente en los apartados dedicados al modo de acceso directo y al uso de los flujos, se establece de forma explícita que para el acceso directo se usará la clase RandomAccessFile. El temario detalla que esta clase se utiliza específicamente cuando se requiere leer o escribir en ficheros binarios accediendo a cualquier posición del archivo de forma directa, mediante métodos como seek(), en lugar de recorrerlo desde el principio.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLas opciones A y C son falsas, ya que FileReader y BufferedReader están destinadas al manejo de flujos de caracteres y su funcionamiento se basa en un acceso secuencial.\nLa opción D es falsa, debido a que la clase File no se emplea para acceder ni modificar los datos internos de un fichero, sino para operaciones sobre el sistema de archivos, como creación, eliminación o consulta de rutas y permisos."
  },
  {
    q: "Que clasificaciones se puede encontrar en los flujos:",
    options: [
      "Según el tipo de datos, dirección del flujo y la forma de acceso.",
      "Según el canal del medio y la codificación.",
      "Según el uso al que esta destinado.",
      "Según su acceso."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. Según el tipo de datos, dirección del flujo y la forma de acceso.\nSegún el material de estudio, concretamente en el apartado de tipos de flujo y en el resumen de la unidad, se establece de forma explícita que se pueden clasificar los flujos según el tipo de datos, la dirección del flujo o la forma en que se accede.\nEl temario detalla estas tres categorías de la siguiente manera: según el tipo de datos pueden ser flujos de bytes, de caracteres o estándar; según la dirección del flujo pueden ser de entrada, salida o entrada y salida; y según la forma de acceso pueden ser secuenciales o de acceso directo.\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLas opciones B y C son falsas, ya que esos criterios no forman parte de la clasificación técnica de los flujos expuesta en el temario.\nLa opción D es incorrecta por estar incompleta, puesto que, aunque menciona correctamente el acceso, omite los otros dos pilares fundamentales de la clasificación general."
  }
]
        },

        unidad13: {
          name: "Unidad 13: JPA",
          questions: [
  {
    q: "¿Qué es JPA?",
    options: [
      "Un lenguaje de programación.",
      "Un conjunto de herramientas para trabajar la persistencia en base de datos en Java.",
      "Un conjunto de herramientas para trabajar la persistencia en base de datos en cualquier plataforma.",
      "Ninguna de las anteriores."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. Un conjunto de herramientas para trabajar la persistencia en base de datos en Java.\nSegún el material de estudio, JPA (Java Persistence API) se define como un API o un conjunto de herramientas utilizado para trabajar con la persistencia en bases de datos específicamente para Java.\nEs el estándar establecido para manejar y persistir datos relacionales a objetos directamente desde este lenguaje de programación.\n\nA modo de aclaración sobre las demás opciones:\nLa opción A es incorrecta porque JPA no es un lenguaje de programación por sí mismo, sino una Interfaz de Programación de Aplicaciones (API) orientada al lenguaje Java.\n(Para las consultas dentro de JPA se suele utilizar el lenguaje JPQL).\nLa opción C es incorrecta porque JPA está diseñado y estandarizado específicamente para el ecosistema de Java, no para trabajar la persistencia de forma nativa en \"cualquier plataforma\" o lenguaje."
  },
  {
    q: "¿Qué gestor de base de datos aplica orientado a objetos?",
    options: [
      "Microsoft SQL Server",
      "MySQL",
      "ObjectDB",
      "MongoDB"
    ],
    correct: 2,
    explanation: "La respuesta correcta es la C. ObjectDB.\nSegún el material de estudio, ObjectDB es uno de los gestores que aplica el modelo de base de datos orientada a objetos (BDOO), y es la herramienta específica que se utiliza en el temario para aprender a trabajar la persistencia de objetos en Java.\nOtros ejemplos de este tipo de bases de datos mencionados en el texto son Db4o, Objectivity/DB, ObjectStore, GemStone/S y Wakanda.\n\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\nLas opciones A (Microsoft SQL Server) y B (MySQL) son incorrectas porque se definen en el temario explícitamente como gestores de bases de datos relacionales.\nLa opción D (MongoDB) es incorrecta, ya que no forma parte de los ejemplos de bases de datos orientadas a objetos citados en el material."
  },
  {
    q: "Con el método .createQuery(String) podemos:",
    options: [
      "Crear una query de consulta, actualización o borrado pasada como String por parametro.",
      "Crear una query de solo consulta pasada como String por parametro.",
      "Crear una query de inserción pasada como String por parametro.",
      "Crear una query de actualización o borrado pasada como String por parametro."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. Crear una query de consulta, actualización o borrado pasada como String por parametro.\nSegún el material de estudio, el método .createQuery(String) se utiliza para construir una query dinámica en tiempo de ejecución, pasando como parámetro una cadena de texto (String) con la sentencia escrita en lenguaje JPQL.\nEste lenguaje soporta SELECT, UPDATE y DELETE.\n\nA modo de aclaración:\nLa opción B es falsa porque no se limita solo a consultas.\nLa opción C es falsa porque la inserción se realiza con .persist().\nLa opción D es falsa porque es incompleta."
  },
  {
    q: "¿Qué campos de una clase no se guardarán en una base de datos orientada a objetos?",
    options: [
      "Todos los campos se guardan siempre.",
      "Los campos que se declaren como final, static, transient o lleve la etiqueta @Transient",
      "Los que tengan visibilidad privada.",
      "Los que lleven la etiqueta @FieldNotIncluded."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B. Los campos que se declaren como final, static, transient o lleve la etiqueta @Transient.\nSegún el material de estudio, estos campos no son persistentes.\n\nAclaraciones:\nLa opción A es falsa.\nLa opción C es falsa (deben ser privados).\nLa opción D es falsa porque no existe esa anotación."
  },
  {
    q: "¿Qué característica es correcta en una base de datos orientada a objetos?",
    options: [
      "Su acceso es lento.",
      "Usan los mismos tipos de datos que el lenguaje de programación.",
      "Se basan en relaciones.",
      "Trabaja con tablas."
    ],
    correct: 1,
    explanation: "La respuesta correcta es la B.\nSegún el material, usan los mismos tipos de datos del lenguaje.\n\nAclaraciones:\nLa opción A es falsa (son más rápidas).\nC y D pertenecen a bases relacionales."
  },
  {
    q: "¿Qué condición debe cumplir una clase para persistirse?",
    options: [
      "Tiene que tener un constructor sin argumentos.",
      "Los campos deben ser públicos.",
      "No necesita getters/setters.",
      "No debe ser serializable."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A.\nDebe tener constructor sin argumentos, campos privados, getters/setters y ser serializable.\n\nLas demás opciones son falsas."
  },
  {
    q: "¿Qué hace el método .persist(Object)?",
    options: [
      "Mantiene el objeto en memoria.",
      "Aplica serialización.",
      "Inicia una transacción.",
      "Guardar el objeto en la base de datos."
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D.\nEl método .persist() guarda el objeto en la base de datos.\n\nLas demás opciones son incorrectas."
  },
  {
    q: "¿Qué hace entityManager.find(Persona.class, 1)?",
    options: [
      "Busca una Persona con clave primaria 1.",
      "Busca una persona.",
      "Sustituye una persona.",
      "Ninguna."
    ],
    correct: 0,
    explanation: "La respuesta correcta es la A. Busca en la base de datos un elemento Persona que tiene como clave primaria el valor 1.\nSegún el material de estudio, se utiliza el método .find(clase, identificador).\n\nLas demás opciones son incorrectas."
  },
  {
    q: "JPQL se puede usar para",
    options: [
      "Definir objetos.",
      "Inserción de datos.",
      "Consultas, actualización y borrado de datos.",
      "Ninguna."
    ],
    correct: 2,
    explanation: "La respuesta correcta es la C.\nJPQL permite SELECT, UPDATE y DELETE.\n\nLas demás opciones son incorrectas."
  },
  {
    q: "Una base de datos orientada a objetos...",
    options: [
      "La información la representa en forma de objetos.",
      "Aplica el paradigma orientado a objetos.",
      "Se caracteriza por ser NoSQL.",
      "Todas las opciones son correctas."
    ],
    correct: 3,
    explanation: "La respuesta correcta es la D.\nCumple todas esas características."
  }
]
        },

        unidad14: {
          name: "Unidad 14: SQL",
          questions: [
            {"q": "DELETE SQL:", "options": ["Borrar filas", "Borrar registros", "Borrar columnas", "Las dos primeras son correctas"], "correct": 3, "explanation": "La respuesta correcta es D: Las dos primeras son correctas. La opción C es incorrecta, ya que la sentencia DELETE de SQL interviene sobre los registros/filas y no se utiliza para borrar las columnas que representan la estructura o los campos de la tabla."},
            {"q": "Existen claves primarias o PK dentro de una tabla que identifican inequívocamente:", "options": ["Campo", "Columna", "Registro", "Ninguna de las anteriores es correcta."], "correct": 2, "explanation": "La respuesta correcta es C: Un registro. Dentro de esta tabla, existen claves primarias o PK que sirven exactamente para identificar inequívocamente un registro.\n\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\n\nLas opciones A y B son falsas, debido a que un campo y una columna son el mismo concepto (representan la estructura o los atributos de la tabla), mientras que la clave primaria (PK) se utiliza para distinguir y localizar individualmente cada registro o fila completa de datos almacenada en esa tabla."},
            {"q": "Lenguaje de programación para la definición de estructuras de datos, empleado en los sistemas gestores de bases de datos:", "options": ["DDL", "DML", "DCL", "Todas las anteriores son incorrectas"], "correct": 0, "explanation": "La respuesta correcta es A: DDL. Según el material de estudio, DDL (Data Definition Language o Lenguaje de Definición de Datos) se describe textualmente como el \"lenguaje de programación para la definición de estructuras de datos, empleado en los sistemas gestores de bases de datos\".\n\nMediante el uso de sentencias DDL es posible realizar la definición inicial de los datos, como crear las bases de datos, las tablas y las vistas.\n\nA modo de aclaración sobre por qué la alternativa más cercana es incorrecta:\n\nLa opción B (DML) es falsa en este contexto, ya que DML (Data Manipulation Language o Lenguaje de Modificación de Datos) no crea la estructura, sino que se emplea para manipular o modificar los datos dentro de una estructura ya creada (es decir, para añadir, cambiar o eliminar la información contenida en las tablas)."},
            {"q": "Los drivers son librerías en ficheros .jar:", "options": [".jar", ".xml", ".iso", "Ninguna de las anteriores es correcta"], "correct": 0, "explanation": "La respuesta correcta es A: .jar. Según el material de estudio, para establecer cualquier conexión a una base de datos desde Java, es necesario usar un driver específico que dependerá del tipo de base de datos y del proveedor.\n\nEl temario especifica textualmente que \"los drivers son librerías en ficheros .jar\" que se descargan desde las páginas web oficiales de cada proveedor y se añaden al proyecto (por ejemplo, en el Java Build Path) para dotarlo de la funcionalidad necesaria.\n\nA modo de aclaración sobre las demás opciones:\n\nLas extensiones .xml (archivos de marcas/configuración) e .iso (imágenes de discos) son incorrectas, ya que en el ecosistema Java las librerías empaquetadas (como es el caso de los drivers de conexión JDBC) utilizan siempre la extensión de archivo comprimido Java Archive (.jar)."},
            {"q": "MariaDB es:", "options": ["Librería", "Un gestor de base de datos relacionales.", "Objeto SQL", "Un tipo de base de datos orientada a objetos."], "correct": 1, "explanation": "La respuesta correcta es B: Un gestor de base de datos relacionales. A modo de aclaración sobre las demás opciones:\n\nLa opción A es incorrecta, porque en este contexto una \"librería\" hace referencia al archivo empaquetado (el driver .jar, como mariadb-java-client-3.0.5.jar) que se añade al proyecto Java para establecer la conexión, pero MariaDB en sí mismo es el servidor/gestor completo.\n\nLa opción C es falsa, ya que SQL (Structured Query Language) es el lenguaje estandarizado que se emplea para interactuar con la base de datos (mediante sentencias como SELECT, INSERT o UPDATE), no un objeto.\n\nLa opción D es falsa, debido a que el material hace una distinción muy clara entre las bases de datos orientadas a objetos (como ObjectDB, abordada en un tema anterior) y las bases de datos relacionales (como MariaDB), las cuales estructuran su información mediante tablas, columnas y filas."},
            {"q": "MariaDB permite introducir comandos SQL mediante:", "options": ["Client Command", "Command MySQL", "MySQL Client", "Ninguna de las anteriores es correcta"], "correct": 2, "explanation": "La respuesta correcta es C: MySQL Client. Según el material de estudio, una vez instalado el servidor de MariaDB, esta plataforma contiene y permite hacer uso de la herramienta MySQL Client.\n\nEste programa se define explícitamente como \"un cliente de tipo consola para introducir comandos SQL para operar con las bases de datos\", permitiendo trabajar directamente con el servidor para crear bases de datos, tablas, etc.\n\nA modo de aclaración sobre las demás opciones:\n\nLas opciones A y B son incorrectas porque \"Client Command\" y \"Command MySQL\" no son los nombres reales de la herramienta de consola incluida con MariaDB para este fin."},
            {"q": "Para establecer cualquier conexión a una base de datos desde Java, es necesario:", "options": ["Emplear un driver específico", "Emplear el objeto statement.", "Emplear una librería con ficheros .iso.", "Todas incorrectas"], "correct": 0, "explanation": "La respuesta correcta es A: Emplear un driver específico. A modo de aclaración sobre las demás opciones:\n\nLa opción B es incorrecta, ya que el objeto Statement (declaración de trabajo) se crea a partir de la conexión una vez que esta ya ha sido exitosamente establecida; su función es permitir la ejecución de operaciones y sentencias SQL sobre la base de datos, no iniciar la conexión.\n\nLa opción C es incorrecta, debido a que el temario especifica textualmente que \"los drivers son librerías en ficheros .jar\", por lo que utilizan la extensión nativa de Java y no el formato .iso."},
            {"q": "Podemos ejecutar sentencias SQL en las bases de datos mediante el empleo de:", "options": ["El Objeto statement", "ElObjeto abstract", "El Objeto execute", "Todas incorrectas"], "correct": 0, "explanation": "La respuesta correcta es A: El objeto statement. A modo de aclaración sobre por qué las demás opciones son incorrectas:\n\nLas opciones B y C son falsas porque en la API de conexión a bases de datos de Java (JDBC) no se utilizan objetos llamados \"abstract\" ni \"execute\" para este propósito. Cabe destacar que execute, executeQuery o executeUpdate son los métodos (las acciones) que se invocan a través del objeto Statement para lanzar la sentencia, pero no son el objeto en sí."},
            {"q": "Tras emplear setAutoCommit(false) deberemos emplear:", "options": ["commit()", "rollback()", "Las dos anteriores son correctas", "Todas incorrectas"], "correct": 2, "explanation": "La respuesta correcta es C: Las dos anteriores son correctas. Se empleará commit() si todas las operaciones del bloque se han ejecutado correctamente para guardar los cambios de forma definitiva.\n\nSe empleará rollback() en caso de que ocurra algún fallo (capturado generalmente en un bloque catch), para cancelar la transacción y revertir los cambios realizados hasta ese momento.\n\nAl ser necesarios y correctos ambos métodos para la gestión manual de la transacción, la opción C es la adecuada."},
            {"q": "UPDATE SQL permite:", "options": ["Introducir nuevas filas", "Actualizar filas", "Introducir columnas", "Actualizar columnas"], "correct": 1, "explanation": "La respuesta correcta es B: Actualizar filas. A modo de aclaración sobre por qué las demás opciones son incorrectas:\n\nLa opción A es falsa, ya que para introducir nuevas filas en las tablas de la base de datos se emplea la sentencia de inserción INSERT INTO, no UPDATE.\n\nLas opciones C y D son falsas, porque UPDATE forma parte del Lenguaje de Modificación de Datos (DML) y sirve para manipular la información contenida en las filas/registros existentes. No se utiliza para modificar la estructura de la tabla (como introducir o actualizar la estructura de las columnas), lo cual correspondería a sentencias del Lenguaje de Definición de Datos (DDL). Aunque con UPDATE se modifiquen los valores que toman ciertas columnas en un registro, la acción en sí se define como actualizar la fila."}
          ]
        },

        unidad15: {
          name: "Unidad 15: Interfaz gráfica",
           questions: [
            {"q": "AWT:", "options": ["A. Es una librería anterior que ha permitido la creación de otras como Swing.", "B. AWT y Swing se encuentran al mismo nivel, sin influenciarse la una a la otra.", "C. AWT es una evolución de Swing.", "D. Ninguna de las anteriores es correcta."], "correct": 0, "explanation": "Según el material de estudio, AWT (Abstract Window Toolkit) es la librería más nativa de Java para la creación de interfaces gráficas. Posteriormente, se desarrolló la librería Swing, la cual se define explícitamente en el temario como \"una evolución de AWT que incorpora nuevas herramientas al tiempo que elimina algunas limitaciones\". Por lo tanto, AWT es la tecnología predecesora sobre la que se construyó Swing.\n\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\n\nLa opción B es falsa, ya que no se encuentran al mismo nivel ni son independientes; Swing es una evolución directa que parte de la base de AWT.\n\nLa opción C es falsa, porque afirma exactamente lo contrario a la realidad: es Swing la que es una evolución de AWT, y no al revés."},
            {"q": "Coloca cada componente horizontalmente de izquierda a derecha. Si sobrepasa la fila comienza en la siguiente:", "options": ["A. BorderLayout.", "B. CardLayout.", "C. FlowLayout.", "D. GridLayout."], "correct": 2, "explanation": "Según el material de estudio, el administrador de componentes FlowLayout se define textualmente como aquel que \"coloca cada componente horizontalmente de izquierda a derecha. Si sobrepasa la fila comienza en la siguiente\".\n\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\n\nLa opción A es falsa, ya que BorderLayout no organiza los elementos en filas, sino que los distribuye en el centro de la ventana y en sus cuatro bordes (identificados como NORTH, SOUTH, EAST y WEST).\n\nLa opción B es falsa, debido a que CardLayout gestiona los componentes superponiéndolos en el mismo espacio, permitiendo mostrarlos uno tras otro como si fuera una baraja de cartas haciendo uso del método .next().\n\nLa opción D es falsa, porque aunque GridLayout también distribuye los componentes de izquierda a derecha, obliga a que estos sigan estrictamente \"el patrón de una tabla\", encajándolos en una cuadrícula de filas y columnas predefinidas."},
            {"q": "Deberemos instalar WindowBuilder si:", "options": ["A. NetBeans no cuenta con un módulo para la herramienta gráfica.", "B. Eclipse no cuenta con un módulo para la herramienta gráfica.", "C. MySQL no cuenta con un módulo para la herramienta gráfica.", "D. Ninguna de las anteriores."], "correct": 1, "explanation": "Según el material de estudio, el entorno de desarrollo NetBeans ya trae incorporado por defecto un módulo que ofrece la herramienta gráfica para el desarrollo de interfaces. Sin embargo, en el caso de Eclipse, si no lleva el módulo instalado, será necesario instalar la herramienta WindowBuilder desde el Marketplace ubicado en el menú de ayuda.\n\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\n\nLa opción A es falsa porque NetBeans no necesita instalación adicional para esto, ya que la herramienta gráfica viene incorporada por defecto en el propio IDE.\n\nLa opción C es falsa ya que MySQL es un gestor de bases de datos relacionales y no un entorno de desarrollo integrado (IDE) de Java orientado a la creación de interfaces gráficas mediante herramientas como WindowBuilder."},
            {"q": "Elemento que capta un evento producido, por ejemplo, pulsando un botón, e inicia la acción consecuente:", "options": ["A. Driver.", "B. Listener.", "C. Writer.", "D. Todas las anteriores son incorrectas."], "correct": 1, "explanation": "Según el material de estudio, concretamente en los conceptos fundamentales del tema de creación de interfaces gráficas, un Listener (o escuchador) se define textualmente como el \"elemento que capta un evento producido, por ejemplo, pulsando un botón, e inicia la acción consecuente\". Para que un evento se lleve a cabo, se necesita que un listener capture la interacción del usuario y ejecute la funcionalidad asociada.\n\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\n\nLa opción A es falsa, ya que un Driver, como vimos en temas anteriores, es una librería (fichero .jar) necesaria para establecer una conexión a una base de datos desde Java, no para interactuar con botones de una interfaz.\n\nLa opción C es falsa, debido a que Writer (y sus clases derivadas como FileWriter o PrintWriter) se refiere a las herramientas empleadas para manejar los flujos de salida o escritura de información (por ejemplo, guardar datos en un archivo de texto), y no a la gestión de eventos visuales."},
            {"q": "GridBagLayout:", "options": ["A. No existe.", "B. Es de AWT.", "C. Es de Swing.", "D. Aparece en ambos."], "correct": 2, "explanation": "Según el material de estudio, en el apartado dedicado a la librería Swing, se explica que aunque esta librería hereda y utiliza los mismos manejadores (layouts) que AWT, también incorpora nuevos layouts más avanzados. El resumen de la unidad especifica textualmente que con Swing \"Se añaden layout como GridBagLayout, permitiendo colocar cada componente en la celda deseada de una cuadricula ya hecha\". Por lo tanto, el temario lo clasifica y presenta como una herramienta propia añadida en la evolución hacia Swing, destacando que es mucho más flexible que el GridLayout tradicional de AWT."},
            {"q": "Los componentes con una letra J delante del nombre:", "options": ["A. Necesitan la instalación de ambas librerías AWT y Swing.", "B. Requieren ser incorporados mediante código.", "C. Son componentes de prueba, se verán en la IDE, pero no en la interfaz real.", "D. Ninguna de las anteriores es correcta."], "correct": 3, "explanation": "Según el material de estudio, los componentes que llevan una letra \"J\" delante de su nombre (como JButton, JFrame o JPanel) indican simplemente que pertenecen a la librería gráfica Swing, diferenciándose así de sus homólogos en la librería más antigua AWT (como Button o Frame).\n\nA modo de aclaración sobre por qué las demás opciones son falsas:\n\nLa opción A es falsa, ya que tanto AWT como Swing forman parte de los paquetes estándar de Java (java.awt y javax.swing) y no requieren una \"instalación\" externa conjunta. Simplemente se importan en el código según se necesiten.\n\nLa opción B es falsa, debido a que los componentes con la letra J (de Swing) no requieren obligatoriamente ser incorporados escribiendo código. Entornos de desarrollo como NetBeans o Eclipse (con WindowBuilder) disponen de herramientas gráficas con una paleta que permite añadirlos mediante \"arrastrar y soltar\" (drag and drop) en una pestaña de diseño visual.\n\nLa opción C es falsa, porque los componentes de Swing son los elementos definitivos que estructuran y dotan de funcionalidad a la interfaz gráfica real de la aplicación, no son meros componentes de prueba."},
            {"q": "Los eventos de Swing se diferencian en los de AWT en que:", "options": ["A. Deben incluir una J inicial.", "B. No requieren listener.", "C. Requieren que se diseñen en la pestaña Design.", "D. Ninguna de las anteriores es correcta."], "correct": 3, "explanation": "Según el material de estudio, concretamente en el apartado dedicado a los eventos en la librería Swing, se especifica textualmente que \"El procedimiento de eventos es idéntico a AWT\". Por lo tanto, el manejo de eventos no presenta las diferencias descritas en ninguna de las otras alternativas.\n\nA modo de aclaración sobre por qué las demás opciones son falsas:\n\nLa opción A es falsa, ya que la letra \"J\" inicial se utiliza exclusivamente para nombrar y diferenciar los componentes o contenedores visuales de Swing (como JButton o JFrame) con respecto a los de AWT, pero esta regla no se aplica a las clases de los eventos (que siguen siendo los estándares de Java como ActionEvent, WindowEvent, etc.).\n\nLa opción B es falsa, debido a que el temario detalla que, para que un evento inicie una acción tras la interacción del usuario, siempre se requiere añadir un capturador o listener (como ActionListener), y esto es exactamente igual tanto en AWT como en Swing.\n\nLa opción C es falsa, porque aunque el uso de herramientas gráficas como WindowBuilder facilita el diseño visual arrastrando elementos en la pestaña Design, todo se puede programar e incorporar también de forma manual directamente escribiendo código en la pestaña Source."},
            {"q": "MotifLookAndFeel es un:", "options": ["A. Layout.", "B. Componente.", "C. Estilo para controles.", "D. Ninguna de las anteriores es correcta."], "correct": 2, "explanation": "Según el material de estudio, dentro del apartado dedicado a la modificación de la apariencia en la librería Swing, se explica que esta librería permite cambiar el aspecto con el que se muestran los controles mediante una característica denominada Look & Feel. El temario lista explícitamente a MotifLookAndFeel como uno de los 5 estilos predefinidos a los que es posible cambiar la apariencia de la interfaz.\n\nA modo de aclaración sobre por qué las demás opciones son incorrectas:\n\nLa opción A es falsa, ya que un Layout (como BorderLayout o FlowLayout) es un manejador utilizado para organizar y posicionar los elementos dentro de la ventana, no para darles estilo o color.\n\nLa opción B es falsa, debido a que los componentes son los propios elementos interactivos o visuales (como JButton, JLabel o JTextField) sobre los cuales se aplican estos estilos."},
            {"q": "No es un tipo de control de menús:", "options": ["A. MenuBar.", "B. ShortMenuCut.", "C. MenuItem.", "D. PopupMenu."], "correct": 1, "explanation": "Según el material de estudio, concretamente en el apartado dedicado a la creación de menús dentro de la librería gráfica, se detalla que la clase principal para desarrollarlos es MenuComponent y que sus posibles controles son: MenuBar, Menu, MenuItem, MenuShortcut, PopupMenu y CheckboxMenuItem.\n\nA modo de aclaración:\n\nEl nombre correcto del control para gestionar atajos de teclado en los menús es MenuShortcut y no ShortMenuCut (que es un término inventado o mal escrito). Por lo tanto, al no existir, es la opción correcta para esta pregunta.\n\nLas demás alternativas (MenuBar, MenuItem y PopupMenu) sí son controles reales y válidos para la gestión de menús."},
            {"q": "Una interfaz gráfica permite emplear:", "options": ["A. Listener.", "B. Drag and drop.", "C. JTree.", "D. Ninguna de las anteriores."], "correct": 1, "explanation": "Según el material de estudio, concretamente en el apartado dedicado a las Herramientas gráficas, se explica que desarrollar interfaces gráficas programando manualmente todo el código es una tarea costosa. Para evitar esto, los entornos de desarrollo (como Eclipse o NetBeans) disponen de un módulo de diseño visual (una interfaz gráfica de desarrollo en la pestaña Design) que nos facilita esta tarea \"permitiendo hacer drag a drop (arrastrar y soltar) de los controles\" desde una paleta directamente sobre la ventana, generando el código de forma automática. En las diapositivas de la unidad se destaca textualmente como una de sus características principales: \"Permiten el drag and drop\".\n\nA modo de aclaración sobre las demás opciones:\n\nLa opción A (Listener) es incorrecta como característica definitoria de la creación mediante interfaz gráfica, ya que un Listener (escuchador) es un elemento interno del código lógico que se emplea para captar un evento (como pulsar un botón) e iniciar una acción consecuente, independientemente de si la interfaz se hizo de manera visual o manual.\n\nLa opción C (JTree) es incorrecta, porque JTree no es una funcionalidad, técnica o herramienta en sí, sino un control o componente específico de la librería Swing que sirve para representar una estructura de datos en forma de jerarquía o árbol."}
          ]
        }
      }
    },

    // Nuevas asignaturas (añade tests en "exams" con el mismo formato que las anteriores)
    // Ejemplo: unidad1: { name: "Unidad 1: ...", questions: [{ q: "...", options: ["A. ..", "B. .."], correct: 0, explanation: "..." }] }
    asignatura4: {
      name: "Desarrollo web en entorno servidor",
      description: "Tests de PHP, AJAX, ORM y Symfony",
      exams: entornoServidorExams
    },
    asignatura5: {
      name: "Diseño de interfaces web",
      description: "Tests de HTML, CSS, accesibilidad y usabilidad",
      exams: {
        semestral: { name: "Prueba Semestral", questions: [{"q":"\"padding\" te permite:","options":["A. Especificar la distancia entre los límites de las cajas.","B. Especificar el formato de los encabezados.","C. Especificar el tamaño de las sombras.","D. Especificar los bordes de las sombras."],"correct":0,"explanation":"La respuesta correcta es la A. Especificar la distancia entre los límites de las cajas."},{"q":"A qué denominamos wireframe:","options":["A. Un tipo de elemento de unión entre índices.","B. Un tipo de boceto.","C. Un tipo de aplicación de corrección para páginas web.","D. Todas son incorrectas."],"correct":1,"explanation":"La respuesta correcta es la B. Un tipo de boceto."},{"q":"A qué dos fases puede pasar un proyecto tras la etapa de planificación:","options":["A. Diseño y puesta en producción.","B. Puesta en producción y mantenimiento.","C. Diseño e implementación.","D. Planificación y diseño."],"correct":2,"explanation":"La respuesta correcta es la C. Diseño e implementación."},{"q":"Algoritmo que permite reducir el tamaño de un audio:","options":["A. Dalek.","B. HZF.","C. VBR.","D. Códec."],"correct":3,"explanation":"La respuesta correcta es la D. Códec."},{"q":"Cómo se denomina el selector que utiliza este símbolo *:","options":["A. Selector descendente","B. Selector universal","C. Selector de clase","D. Ninguna de las anteriores es correcta."],"correct":1,"explanation":"La respuesta correcta es la B. Selector universal"},{"q":"Cómo se denomina la fase donde se lleva a la práctica los elementos planeados con anterioridad en el proceso de desarrollo de interfaces.","options":["A. Fase de desarrollo.","B. Fase de diseño","C. Fase de implementación.","D. Fase de puesta en producción"],"correct":2,"explanation":"La respuesta correcta es la C. Fase de implementación."},{"q":"Con qué propiedad cambiamos el estilo de nuestra fuente","options":["A. Font-weight.","B. Font-family","C. Font-style","D. Font-align."],"correct":2,"explanation":"La respuesta correcta es la C. Font-style"},{"q":"Cuál de estas no es un valor de transition-timing-function:","options":["A. Ease-in.","B. Ease-out-in.","C. Ease-out.","D. Ease-in-out."],"correct":1,"explanation":"La respuesta correcta es la B. Ease-out-in."},{"q":"Cuál de estas no es una de las nuevas etiquetas de HTML5:","options":["A. article","B. section","C. mark","D. div"],"correct":3,"explanation":"La respuesta correcta es la D. div"},{"q":"El atributo = [atributos*=\"valor\"] designa:","options":["A. Seleccionar aquellos elementos cuyo atributo empiece por el valor indicado.","B. Seleccionar aquellos elementos cuyo atributo termine por el valor indicado.","C. Seleccionar aquellos elementos cuyo atributo contenga el valor indicado.","D. Ninguna de las anteriores es correcta."],"correct":2,"explanation":"La respuesta correcta es la C. Seleccionar aquellos elementos cuyo atributo contenga el valor indicado."},{"q":"El atributo HREF se emplea para:","options":["A. Cambiar el formato de un texto.","B. Seleccionar la orientación de un texto.","C. Crear enlaces.","D. Todas las anteriores son incorrectas."],"correct":2,"explanation":"La respuesta correcta es la C. Crear enlaces."},{"q":"El background-color se puede definir con qué sistema de color:","options":["A. Código hexadecimal.","B. Código RGB.","C. Nombre del color","D. Todas las anteriores son correctas."],"correct":3,"explanation":"La respuesta correcta es la D. Todas las anteriores son correctas."},{"q":"El diseño gráfico:","options":["A. Cumple una función puramente estética.","B. Puede poseer funcionalidad dentro de la interfaz si se usa bien.","C. Es innecesario y debe evitarse.","D. Todas son incorrectas."],"correct":1,"explanation":"La respuesta correcta es la B. Puede poseer funcionalidad dentro de la interfaz si se usa bien."},{"q":"El sketching:","options":["A. Es un diseño completo que se realiza tras el prototipo a ordenador.","B. Es un diseño, en papel u ordenador, que ya incluye los elementos que el prototipo contendrá.","C. Es un diseño inicial a ordenador que incluye los elementos y se realiza tras el wireframing.","D. Ninguna de las anteriores es correcta."],"correct":3,"explanation":"La respuesta correcta es la D. Ninguna de las anteriores es correcta."},{"q":"En el sistema RGB:","options":["A. Los tonos de los colores aditivos se numeran de 0 a 255.","B. Los tonos de los colores no aditivos se numeran de 0 a 255","C. Los tonos de los colores aditivos se numeran de 1 a 256.","D. Los tonos de los colores no aditivos se numeran de 1 a 256"],"correct":0,"explanation":"La respuesta correcta es la A. Los tonos de los colores aditivos se numeran de 0 a 255."},{"q":"Gif:","options":["A. Es un formato de imagen que admite 24 bits de color.","B. Es un formato de imagen de gran tamaño.","C. Es un formato de imagen que admite animación.","D. Gif no es formato de imagen."],"correct":2,"explanation":"La respuesta correcta es la C. Es un formato de imagen que admite animación."},{"q":"La compresión de la imagen:","options":["A. Produce siempre una pérdida de calidad.","B. Puede producir pérdida de calidad o no según el medio empleado y el formato.","C. No produce pérdida de calidad.","D. Produce pérdida de calidad, pero se puede recuperar si se descomprime."],"correct":1,"explanation":"La respuesta correcta es la B. Puede producir pérdida de calidad o no según el medio empleado y el formato."},{"q":"La etiqueta CheckBox permite:","options":["A. Crear una lista desplegable.","B. Crear hipervínculos.","C. Crear opciones para marcar","D. Ninguna es correcta."],"correct":2,"explanation":"La respuesta correcta es la C. Crear opciones para marcar"},{"q":"La evaluación heurística:","options":["A. Es llevado a cabo por los propios usuarios.","B. Es llevado a cabo por profesionales.","C. Es llevado a cabo por usuarios beta tester.","D. No es un tipo de evaluación."],"correct":1,"explanation":"La respuesta correcta es la B. Es llevado a cabo por profesionales."},{"q":"La propiedad de video que permite reproducir un video automáticamente:","options":["A. Autoplay.","B. Bucl.","C. Loop","D. Wmv."],"correct":0,"explanation":"La respuesta correcta es la A. Autoplay."},{"q":"La propiedad transition nos permite:","options":["A. Introducir instrucciones @keyframes.","B. Modificar la velocidad entre los estados de animación.","C. Controlar las transiciones de los diferentes segmentos de una animación.","D. Ninguna de las anteriores."],"correct":1,"explanation":"La respuesta correcta es la B. Modificar la velocidad entre los estados de animación."},{"q":"La resolución se determina por:","options":["A. Las ppp.","B. Las ppc.","C. Las pcr.","D. Las ppp divididas por el tamaño de la imagen."],"correct":0,"explanation":"La respuesta correcta es la A. Las ppp."},{"q":"Las clases de prototipo son:","options":["A. Ascendente, descendente y estacionario.","B. Evolutivo, elemental y hemisférico.","C. Lineal, oblicuo y circular.","D. Horizontal, vertical y diagonal."],"correct":3,"explanation":"La respuesta correcta es la D. Horizontal, vertical y diagonal."},{"q":"Las etiquetas <tr> determinan:","options":["A. Filas de tablas.","B. Columnas de tablas.","C. Encabezados.","D. Celdas individuales de tablas."],"correct":0,"explanation":"La respuesta correcta es la A. Filas de tablas."},{"q":"Las zonas de una página web son:","options":["A. De navegación y de footer.","B. De índices y de menús.","C. De navegación y de cuerpo.","D. De navegación y de índices."],"correct":2,"explanation":"La respuesta correcta es la C. De navegación y de cuerpo."},{"q":"Los colores complementarios son los opuestos en un círculo cromático por su:","options":["A. Saturación.","B. Matiz.","C. Brillo.","D. Saturación, pero no son opuestos en el círculo sino contiguos."],"correct":1,"explanation":"La respuesta correcta es la B. Matiz."},{"q":"Los colores seguros:","options":["A. Representación de los colores totales que el ojo humano es capaz de percibir.","B. Colores que no cambian su representación sin importar el navegador, sistema operativo o navegador.","C. No existen los colores seguros.","D. Ninguna de las anteriores es correcta."],"correct":1,"explanation":"La respuesta correcta es la B. Colores que no cambian su representación sin importar el navegador, sistema operativo o navegador."},{"q":"Los dos elementos que conforman una regla son:","options":["A. Bloques de declaración y bloques de estilo.","B. Selectores e identificadores.","C. Declaraciones y selectores.","D. Ninguna de las anteriores es correcta."],"correct":2,"explanation":"La respuesta correcta es la C. Declaraciones y selectores."},{"q":"Los selectores descendentes suelen emplearse:","options":["A. Por sí mismos.","B. En combinación con otros tipos de selectores.","C. No existen los selectores descendentes, se denominan ascendentes.","D. En combinación exclusivamente con los selectores universales."],"correct":1,"explanation":"La respuesta correcta es la B. En combinación con otros tipos de selectores."},{"q":"Los valores de la opacidad de color varían entre:","options":["A. 0 y 1.","B. 0 y 10.","C. 1 y 10.","D. 1 y 100"],"correct":0,"explanation":"La respuesta correcta es la A. 0 y 1."},{"q":"Para agregar el estilo definido de la siguiente manera \".ColorAzul\" cómo lo asignaremos a una etiqueta.","options":["A. class=\"ColorAzul\"","B. class=\"#ColorAzul\"","C. id=\"ColorAzul\"","D. id=\".ColorAzul\""],"correct":0,"explanation":"La respuesta correcta es la A. class=\"ColorAzul\""},{"q":"Para añadir una hoja de estilo externa a un documento HTML introduciremos:","options":["A. link rel=\"stylesheet\" media=\"archivo.css\"","B. link rel=\"css\" href=\"archivo.css\"","C. link rel=\"import\" media=\"archivo.css\"","D. link rel=\"stylesheet\" href=\"archivo.css\""],"correct":3,"explanation":"La respuesta correcta es la D. link rel=\"stylesheet\" href=\"archivo.css\""},{"q":"Para asociar un tamaño a alguna propiedad de CSS qué formato podemos utilizar","options":["A. Píxeles (px)","B. Medida de pantalla (cm, mm...)","C. Porcentaje de visualizador (%)","D. Todas las anteriores son correctas"],"correct":3,"explanation":"La respuesta correcta es la D. Todas las anteriores son correctas"},{"q":"Para cambiar el grosor de una línea con Text-decoration debe ir acompañado de:","options":["A. color.","B. style.","C. thickness.","D. Todas las anteriores son correctas."],"correct":2,"explanation":"La respuesta correcta es la C. thickness."},{"q":"Photoshop es una aplicación especializada en:","options":["A. La visualización de imágenes.","B. La edición de imágenes.","C. La creación de imágenes.","D. Ninguna de las anteriores."],"correct":1,"explanation":"La respuesta correcta es la B. La edición de imágenes."},{"q":"Qué propiedad nos permite controlar los diferentes segmentos de una animación.","options":["A. animation","B. transition","C. steps","D. Ninguna"],"correct":2,"explanation":"La respuesta correcta es la C. steps"},{"q":"Qué son los layouts:","options":["A. Son aplicaciones para la creación de páginas web.","B. Son diseños básicos, en papel, con los que establecer objetivos y jerarquías.","C. Bloques o partes comunes en el diseño de páginas web.","D. Ninguna de las anteriores es correcta."],"correct":2,"explanation":"La respuesta correcta es la C. Bloques o partes comunes en el diseño de páginas web."},{"q":"Según el estándar W3C el código de una aplicación debe ser robusto:","options":["A. Mentira, debe ser ligero para que el tamaño del archivo sea menor.","B. Verdad, con el fin de que no se produzcan fallos de compatibilidad.","C. Verdad, para que sea fácilmente compatible.","D. Ninguna de las anteriores es correcta."],"correct":1,"explanation":"La respuesta correcta es la B. Verdad, con el fin de que no se produzcan fallos de compatibilidad."},{"q":"Señala la opción incorrecta sobre una imagen vectorizada:","options":["A. Está formada mediante un conjunto de puntos de color llamados píxeles.","B. Se recomienda para iconos","C. No perderá calidad cuando su tamaño se agrande o se acerque la imagen.","D. Ninguna de las anteriores."],"correct":0,"explanation":"La respuesta correcta es la A. Está formada mediante un conjunto de puntos de color llamados píxeles."},{"q":"Si indicamos como Text-align:right el texto estará alineado a la:","options":["A. Izquierda.","B. Derecha.","C. Centrado.","D. Justificado."],"correct":1,"explanation":"La respuesta correcta es la B. Derecha."}] },
        unidad1: { name: "Unidad 1: Introducción al diseño de interfaces web", questions: [{"q":"Cuál de estas herramientas no trabaja con wireframe:","options":["A. ProtoShare.","B. Pencil.","C. Flow.","D. Todas las anteriores son correctas."],"correct":3,"explanation":"ProtoShare, Pencil y Flow son herramientas que permiten trabajar con wireframes, por lo que todas las anteriores son correctas."},{"q":"El diseño gráfico:","options":["A. Cumple una función puramente estética.","B. Puede poseer funcionalidad dentro de la interfaz si se usa bien.","C. Es innecesario y debe evitarse.","D. Todas son incorrectas."],"correct":1,"explanation":"El diseño gráfico no es solo estético: bien utilizado aporta funcionalidad a la interfaz (jerarquía, guía visual, comprensión)."},{"q":"El etiquetado debe ser:","options":["A. Sencillo.","B. Estandarizado.","C. Fácil de recordar.","D. Todas las anteriores son correctas."],"correct":3,"explanation":"Las etiquetas deben ser sencillas, estandarizadas y fáciles de recordar."},{"q":"El sketching:","options":["A. Es un diseño completo que se realiza tras el prototipo a ordenador.","B. Es un diseño, en papel u ordenador, que ya incluye los elementos que el prototipo contendrá.","C. Es un diseño inicial a ordenador que incluye los elementos y se realiza tras el wireframing.","D. Ninguna de las anteriores es correcta."],"correct":3,"explanation":"Según la prueba semestral, la respuesta correcta es D: Ninguna de las anteriores es correcta."},{"q":"El tiempo de respuesta:","options":["A. Debe ser breve para no ralentizar la página.","B. Debe ser medio, ni corto ni largo, para que los usuarios se puedan adaptar a él y sin provocar esperas pesadas.","C. Debe ser largo pensando en los usuarios que requieren más tiempo, aunque ello produzca esperas.","D. No debe haber tiempos de espera en una interfaz."],"correct":1,"explanation":"El tiempo de respuesta debe ser medio: ni tan corto que el usuario no pueda adaptarse, ni tan largo que provoque esperas pesadas."},{"q":"La interacción persona-ordenador también puede ser nombrada como:","options":["A. Interacción cibernética.","B. IPO o IPC.","C. IPO o HCI.","D. Todas son correctas."],"correct":2,"explanation":"La interacción persona-ordenador se abrevia IPO, o HCI en inglés (Human-Computer Interaction)."},{"q":"Las clases de prototipo son:","options":["A. Ascendente, descendente y estacionario.","B. Evolutivo, elemental y hemisférico.","C. Lineal, oblicuo y circular.","D. Horizontal, vertical y diagonal."],"correct":3,"explanation":"Las clases de prototipo son horizontal, vertical y diagonal."},{"q":"Los agentes que participan en la producción de una interfaz son:","options":["A. Cliente.","B. Usuario.","C. Presupuesto.","D. Todas son correctas."],"correct":3,"explanation":"En la producción de una interfaz participan el cliente, el usuario y el presupuesto."},{"q":"Los layouts:","options":["A. Son aplicaciones para la creación de páginas web.","B. Son diseños básicos, en papel, con los que establecer objetivos y jerarquías.","C. Bloques o partes comunes en el diseño de páginas web.","D. Ninguna de las anteriores es correcta."],"correct":2,"explanation":"Los layouts son los bloques o partes comunes en el diseño de páginas web (cabecera, menú, contenido, pie)."},{"q":"Una de las herramientas más empleadas para la creación de interfaces es:","options":["A. El prototipo.","B. El diseño gráfico.","C. El empleo de computadoras de alta gama.","D. Todas las anteriores son incorrectas."],"correct":0,"explanation":"El prototipo es una de las herramientas más empleadas para crear y validar interfaces."}] },
        unidad2: { name: "Unidad 2: Elementos para el diseño web", questions: [{"q":"El hexadecimal es:","options":["A. Un sistema lingüístico que tan solo emplea como cifras “0” y “1”.","B. Sistema de numeración con base en el número 6.","C. Sistema de numeración con base en el número 16.","D. Sistema de numeración con base en el número 60."],"correct":2,"explanation":"El sistema hexadecimal tiene base 16 y usa los dígitos 0-9 y las letras A-F. Se emplea, por ejemplo, para los colores en la web (#FF0000)."},{"q":"El plano:","options":["A. Posee largo, ancho y grosor, se forma con diferentes planos y forma una imagen aparentemente tridimensional, aunque, realmente, sigue siendo bidimensional.","B. Posee largo y ancho, delimita un volumen con líneas y posee dirección.","C. Designa una ubicación y no posee ancho ni largo, no ocupa espacio y une diferentes líneas.","D. Posee largo, pero no ancho y sus dos extremos se designan con puntos."],"correct":1,"explanation":"El plano posee largo y ancho, delimita un volumen con líneas y tiene dirección. A describe el volumen, C el punto y D la línea."},{"q":"El volumen:","options":["A. Posee largo, ancho y grosor, se forma con diferentes planos y forma una imagen aparentemente tridimensional, aunque, realmente, sigue siendo bidimensional.","B. Posee largo y ancho, delimita un volumen con líneas y posee dirección.","C. Designa una ubicación y no posee ancho ni largo, no ocupa espacio y une diferentes líneas.","D. Posee largo, pero no ancho y sus dos extremos se designan con puntos."],"correct":0,"explanation":"El volumen posee largo, ancho y grosor y se forma con diferentes planos, dando una imagen aparentemente tridimensional aunque en pantalla siga siendo bidimensional."},{"q":"En el sistema RGB:","options":["A. Los tonos de los colores aditivos se numeran de 0 a 255.","B. Los tonos de los colores no aditivos se numeran de 0 a 255","C. Los tonos de los colores aditivos se numeran de 1 a 256.","D. Los tonos de los colores no aditivos se numeran de 1 a 256"],"correct":0,"explanation":"RGB (rojo, verde, azul) usa colores aditivos y cada canal toma valores de 0 a 255 (256 tonos, 8 bits)."},{"q":"Las principales partes de maquetación de una página web son:","options":["A. Cabecera, pie de página, footer y cuerpo.","B. Cabecera , pie de página, sistema de navegación y header.","C. Cabecera , pie de página, sistema de navegación, header y footer.","D. Ninguna de las anteriores es correcta."],"correct":3,"explanation":"Las partes son cabecera (header), cuerpo, pie de página (footer) y sistema de navegación. Las opciones A, B y C repiten términos equivalentes (cabecera/header, pie/footer), y ninguna recoge el conjunto correcto."},{"q":"Las zonas de una página web son:","options":["A. De navegación y de footer.","B. De índices y de menús.","C. De navegación y de cuerpo.","D. De navegación y de índices."],"correct":2,"explanation":"Una página web se divide en zona de navegación y zona de cuerpo (contenido)."},{"q":"Los colores complementarios son los opuestos en un círculo cromático por su:","options":["A. Saturación.","B. Matiz.","C. Brillo.","D. Saturación, pero no son opuestos en el círculo sino contiguos."],"correct":1,"explanation":"Los colores complementarios se sitúan en posiciones opuestas del círculo cromático según su matiz."},{"q":"Los colores seguros:","options":["A. Representación de los colores totales que el ojo humano es capaz de percibir.","B. Colores que no cambian su representación sin importar el navegador, sistema operativo o navegador.","C. No existen los colores seguros.","D. Ninguna de las anteriores es correcta."],"correct":1,"explanation":"Los colores seguros (web-safe) se ven igual en cualquier navegador y sistema operativo."},{"q":"Los true-color:","options":["A. Representación de los colores totales que el ojo humano es capaz de percibir.","B. Colores que no cambian su representación sin importar el navegador, sistema operativo o navegador.","C. No existen los colores seguros.","D. Ninguna de las anteriores es correcta."],"correct":0,"explanation":"True-color es la representación de la totalidad de colores que el ojo humano puede percibir (en torno a 16,7 millones)."},{"q":"Un wireframe es:","options":["A. Un tipo de elemento de unión entre índices.","B. Un tipo de boceto.","C. Un tipo de aplicación de corrección para páginas web.","D. Todas son incorrectas."],"correct":1,"explanation":"Un wireframe es un tipo de boceto (esquema) de la estructura de una página, sin diseño gráfico detallado."}] },
        unidad3: { name: "Unidad 3: Guías de estilo y lenguaje de marcas", questions: [{"q":"Cuál de estas no es una de las nuevas etiquetas de HTML5:","options":["A. article","B. section","C. mark","D. div"],"correct":3,"explanation":"<div> ya existía antes de HTML5. Son nuevas <article>, <section> y <mark>."},{"q":"El atributo HREF se emplea para:","options":["A. Cambiar el formato de un texto.","B. Seleccionar la orientación de un texto.","C. Crear enlaces.","D. Todas las anteriores son incorrectas."],"correct":2,"explanation":"El atributo href indica el destino de un enlace (<a href=\"...\">)."},{"q":"Fuentes seguras:","options":["A. En informática páginas seguras desde donde extraer plantillas.","B. En informática fuentes tipográficas instaladas por defecto en los dispositivos.","C. En informática etiquetas de un lenguaje de marcas que funcionan en todos los navegadores.","D. Ninguna de las anteriores es correcta."],"correct":1,"explanation":"Las fuentes seguras son fuentes tipográficas instaladas por defecto en los dispositivos, por lo que se ven igual en todos."},{"q":"Gama de colores:","options":["A. Color predominante en una página web.","B. Conjunto de dos colores opuestos.","C. Conjunto de colores predeterminados empleados para dar homogeneidad a las diferentes páginas de un sitio WEB.","D. Ninguna de las anteriores es correcta."],"correct":2,"explanation":"La gama de colores es el conjunto de colores predeterminados que da homogeneidad a las páginas de un sitio web."},{"q":"La etiqueta <input> permite introducir elementos como:","options":["A. Tablas.","B. Enlaces.","C. Videos.","D. Ninguna de las anteriores es correcta."],"correct":3,"explanation":"<input> crea campos de formulario (texto, radio, checkbox, submit...), no tablas, enlaces ni vídeos."},{"q":"La etiqueta Radio permite:","options":["A. Crear una lista desplegable.","B. Crear hipervínculos.","C. Crear opciones de las cuales debemos elegir una.","D. Ninguna es correcta."],"correct":2,"explanation":"Los botones de radio (<input type=\"radio\">) ofrecen varias opciones de las que solo se puede elegir una."},{"q":"La etiqueta SELECT permite:","options":["A. Seleccionar y cambiar el formato de un texto específico.","B. Seleccionar una celda de una tabla..","C. Seleccionar el valor de un atributo.","D. Ninguna es correcta."],"correct":3,"explanation":"<select> crea una lista desplegable de opciones, y ninguna de las otras descripciones coincide."},{"q":"Las etiquetas H como <H1> o <H2> son:","options":["A. Filas de tablas.","B. Columnas de tablas.","C. Encabezados.","D. Celdas individuales de tablas."],"correct":2,"explanation":"Las etiquetas <h1> a <h6> definen encabezados."},{"q":"Submit se emplea junto al atributo:","options":["A. Type.","B. Value.","C. Check.","D. Ninguna de las anteriores."],"correct":0,"explanation":"Se usa como valor del atributo type: <input type=\"submit\">."},{"q":"Tipografía:","options":["A. En informática tipo de estilo de letra caracterizado por un diseño específico.","B. En informática conjunto de formatos de una plantilla.","C. En informática estilo empleado en el texto plano monoespacio.","D. Ninguna de las anteriores es correcta."],"correct":0,"explanation":"La tipografía es un tipo de estilo de letra caracterizado por un diseño específico."}] },
        unidad4: { name: "Unidad 4: Lenguaje de hojas de estilo CSS", questions: [{"q":"\"padding\" te permite:","options":["A. Especificar la distancia entre los límites de las cajas.","B. Especificar el formato de los encabezados.","C. Especificar el tamaño de las sombras.","D. Especificar los bordes de las sombras."],"correct":0,"explanation":"padding define el espacio entre el contenido de una caja y su borde."},{"q":"Background-origin es:","options":["A. Un tipo de formato de letra.","B. Una nueva propiedad de CSS3.","C. Una propiedad que introduce una animación.","D. B y C son correctas."],"correct":1,"explanation":"background-origin es una propiedad nueva de CSS3 que define el área de origen del fondo. No es un formato de letra ni introduce animaciones."},{"q":"Cuál de estos atributos de la etiqueta no es obligatorio:","options":["A. \"type\"","B. \"href\"","C. \"rel\"","D. \"media\""],"correct":3,"explanation":"El atributo media es opcional: sirve para indicar el tipo de dispositivo al que se aplica la hoja de estilo."},{"q":"El atributo = [atributos*=\"valor\"] designa:","options":["A. Seleccionar aquellos elementos cuyo atributo empiece por el valor indicado.","B. Seleccionar aquellos elementos cuyo atributo termine por el valor indicado.","C. Seleccionar aquellos elementos cuyo atributo contenga el valor indicado.","D. Ninguna de las anteriores es correcta."],"correct":2,"explanation":"[atributo*=\"valor\"] selecciona elementos cuyo atributo contiene el valor indicado. ^= es \"empieza por\" y $= es \"termina en\"."},{"q":"Esta no es una de las nuevas propiedades de CSS3:","options":["A. Animaciones.","B. Bordes de las cajas.","C. Sombras.","D. Esquinas redondeadas."],"correct":1,"explanation":"Los bordes de las cajas ya existían en CSS anteriores. Son novedades de CSS3 las animaciones, las sombras y las esquinas redondeadas."},{"q":"Herencia:","options":["A. Mecanismo que permite a un elemento hijo heredar las propiedades del padre.","B. Mecanismo que permite a un elemento hijo heredar los valores del padre.","C. Mecanismo que permite a un elemento hijo heredar las etiquetas del padre.","D. Ninguna de las anteriores es correcta."],"correct":0,"explanation":"La herencia permite que un elemento hijo herede las propiedades de su elemento padre."},{"q":"Los valores de la transparencia de color varían entre:","options":["A. 0 y 1.","B. 0 y 10.","C. 1 y 10.","D. 1 y 100"],"correct":0,"explanation":"La transparencia (alpha) va de 0 (transparente) a 1 (opaco)."},{"q":"Modelo de cajas:","options":["A. Etiqueta de CSS.","B. Etiqueta de HTML.","C. Etiqueta de HTML5.","D. Ninguna de las anteriores es correcta."],"correct":3,"explanation":"El modelo de cajas no es una etiqueta, sino el concepto que describe cada elemento como una caja (contenido, padding, borde y margen)."},{"q":"Para la creación de esquinas redondeadas podemos crearlos introduciendo:","options":["A. Un valor.","B. Dos valores.","C. Tres valores.","D. Cuatro valores."],"correct":3,"explanation":"border-radius admite hasta cuatro valores, uno por cada esquina."},{"q":"v-offset define:","options":["A. El tamaño de una imagen.","B. El desplazamiento de una sombra verticalmente.","C. El tamaño de una imagen, pero solo en el eje vertical.","D. Ninguna es correcta."],"correct":1,"explanation":"v-offset es el desplazamiento vertical de una sombra."}] },
        unidad5: { name: "Unidad 5: Selectores, clases e identificadores", questions: [{"q":":first-letter es un:","options":["A. Selector etiqueta.","B. Pseudoelemento.","C. Pseudoclase.","D. Pseudodeclaración."],"correct":1,"explanation":":first-letter es un pseudoelemento: selecciona una parte del elemento (su primera letra)."},{"q":"Declaración:","options":["A. En informática parte de la regla que designa un elemento o elementos específicos.","B. En informática selector que permite seleccionar todos los elementos de una página.","C. En informática etiquetas de un lenguaje de marcas que funcionan en todos los navegadores.","D. Ninguna de las anteriores es correcta."],"correct":3,"explanation":"La declaración es la parte de la regla que indica propiedad y valor. A describe el selector y B el selector universal."},{"q":"El valor de un selector:","options":["A. Debe adecuarse al elemento designado.","B. Debe declararse siempre.","C. No existe, en una regla solo la declaración posee valores.","D. Ninguna es correcta."],"correct":2,"explanation":"Un selector no tiene valor: en una regla, solo la declaración (propiedad: valor) posee valores."},{"q":"Los dos elementos que conforman una regla son:","options":["A. Bloques de declaración y bloques de estilo.","B. Selectores e identificadores.","C. Declaraciones y selectores.","D. Ninguna de las anteriores es correcta."],"correct":2,"explanation":"Una regla CSS se compone de un selector y una declaración (o bloque de declaraciones)."},{"q":"Los elementos que pueden cambiar su estado se designan con:","options":["A. No existen tales elementos.","B. Pseudoelemento.","C. Pseudoclase.","D. Pseudodeclaración."],"correct":2,"explanation":"Las pseudoclases (:hover, :active, :visited...) designan elementos según su estado."},{"q":"Los identificadores emplean el atributo:","options":["A. id.","B. idem.","C. iden.","D. idi."],"correct":0,"explanation":"Los identificadores usan el atributo id y se seleccionan con #."},{"q":"Los selectores de estilo se emplean en elementos:","options":["A. Con una etiqueta específica.","B. Con un estado que puede cambiar, pero solo una vez..","C. Que no son designados por ningún otro selector.","D. Ninguna es correcta."],"correct":3,"explanation":"Ninguna de las descripciones es correcta."},{"q":"Los selectores descendentes suelen emplearse:","options":["A. Por sí mismos.","B. En combinación con otros tipos de selectores.","C. No existen los selectores descendentes, se denominan ascendentes.","D. En combinación exclusivamente con los selectores universales."],"correct":1,"explanation":"Los selectores descendentes suelen usarse combinados con otros tipos de selectores."},{"q":"Los selectores pueden ser:","options":["A. Universales.","B. Etiquetas.","C. Descendentes.","D. Todas las anteriores son correctas."],"correct":3,"explanation":"Existen selectores universales, de etiqueta y descendentes, entre otros."},{"q":"Selector universal:","options":["A. En informática parte de la regla que designa un elemento o elementos específicos.","B. En informática elemento que permite seleccionar todos los elementos de una página.","C. En informática estilo empleado en el texto plano monoespacio.","D. Ninguna de las anteriores es correcta."],"correct":1,"explanation":"El selector universal (*) permite seleccionar todos los elementos de una página."}] },
        unidad6: { name: "Unidad 6: Propiedades CSS: texto, fuente, color, fondo, posicionamiento", questions: [{"q":"font-style:","options":["A. Permite seleccionar el tipo de fuente deseado,","B. Permite seleccionar el tamaño de la letra,","C. Permite seleccionar la inclinación de las letras,","D. Ninguna de las anteriores es correcta."],"correct":2,"explanation":"font-style selecciona la inclinación de las letras (normal, italic, oblique)."},{"q":"Font-weight:","options":["A. Permite seleccionar el tipo de fuente deseado,","B. Permite seleccionar el tamaño de la letra,","C. Permite seleccionar la inclinación de las letras,","D. Ninguna de las anteriores es correcta."],"correct":3,"explanation":"font-weight define el grosor (negrita) de la letra. El tipo de fuente es font-family, el tamaño font-size y la inclinación font-style."},{"q":"La propiedad del fondo opacity posee valores de:","options":["A. 1 a 10.","B. 0 a 10.","C. 0 a 1.","D. 1 a 5."],"correct":2,"explanation":"opacity va de 0 (transparente) a 1 (opaco)."},{"q":"Los colores en CSS pueden expresarse con:","options":["A. Código hexadecimal.","B. Código RGB.","C. Código HSL.","D. Todas las anteriores son correctas."],"correct":3,"explanation":"CSS admite colores en hexadecimal, RGB y HSL."},{"q":"Los valores de font-weight pueden ser:","options":["A. Cursiva.","B. Oblicua","C. Las dos anteriores son correctas.","D. Ninguna de las anteriores es correcta."],"correct":3,"explanation":"Cursiva y oblicua son valores de font-style. font-weight admite normal, bold, bolder, lighter o valores numéricos (100-900)."},{"q":"Tamaño absoluto:","options":["A. En informática dimensiones de una figura que se establecen en función del elemento padre, se basa en una lista de tamaños predefinidos.","B. En informática tamaño máximo posible de una imagen antes de perder calidad.","C. En informática tamaño mínimo de una imagen para que sea comprensible.","D. Ninguna de las anteriores es correcta."],"correct":3,"explanation":"La opción A describe el tamaño relativo. Ninguna describe el tamaño absoluto."},{"q":"Tamaño relativo:","options":["A. En informática tamaño máximo que puede alcanzar una imagen en función de la pantalla donde se muestre.","B. En informática dimensiones de una figura que se establecen en función del elemento padre, se basa en una lista de tamaños predefinidos.","C. En informática tamaño exactamente igual a otro.","D. Ninguna de las anteriores es correcta."],"correct":1,"explanation":"El tamaño relativo se establece en función del elemento padre y se basa en una lista de tamaños predefinidos."},{"q":"Text-align tiene como valor predeterminado:","options":["A. Izquierda.","B. Derecha.","C. Centrado.","D. Justificado."],"correct":0,"explanation":"El valor por defecto de text-align es left (izquierda)."},{"q":"Text-decoration puede ir acompañado de:","options":["A. color.","B. style.","C. thickness.","D. Todas las anteriores son correctas."],"correct":3,"explanation":"text-decoration admite línea, color, estilo y grosor (thickness)."},{"q":"underline, overline y line-through acompañan a:","options":["A. text-decoration-color.","B. Text-decoration-thickness.","C. text-decoration-style.","D. text-decoration-line."],"correct":3,"explanation":"underline, overline y line-through son valores de text-decoration-line."}] },
        unidad7: { name: "Unidad 7: Imágenes y software de gestión de recursos gráficos", questions: [{"q":"Gif:","options":["A. Es un formato de imagen que admite 24 bits de color.","B. Es un formato de imagen de gran tamaño.","C. Es un formato de imagen que admite animación.","D. Gif no es formato de imagen."],"correct":2,"explanation":"GIF es un formato de imagen que admite animación (aunque solo hasta 256 colores)."},{"q":"La compresión de la imagen:","options":["A. Produce siempre una pérdida de calidad.","B. Puede producir pérdida de calidad o no según el medio empleado y el formato.","C. No produce pérdida de calidad.","D. Produce pérdida de calidad, pero se puede recuperar si se descomprime."],"correct":1,"explanation":"Hay compresión con pérdida (JPG) y sin pérdida (PNG, GIF), según el formato y el método empleado."},{"q":"La ecuación empleada para calcular el tamaño de una imagen es:","options":["A. Tamaño = R² · L · A · P","B. Tamaño = R · L · A · P²","C. Tamaño = R² · L + A · P","D. Tamaño = R · L² · A − P"],"correct":0,"explanation":"Tamaño = R² · L · A · P, siendo R la resolución, L el largo, A el ancho y P la profundidad de color."},{"q":"La profundidad de color que posee 65 536 de estos es:","options":["A. 8 bits.","B. 16 bits.","C. 24 bits","D. 32 bits."],"correct":1,"explanation":"2^16 = 65 536 colores, por lo que corresponde a 16 bits."},{"q":"La resolución se determina por:","options":["A. Las ppp.","B. Las ppc.","C. Las pcr.","D. Las ppp divididas por el tamaño de la imagen."],"correct":0,"explanation":"La resolución se mide en ppp (puntos por pulgada)."},{"q":"Las licencias Creative Commons se basan en estos fundamentos:","options":["A. cuatro conceptos: autoría, compartir igual, no comercial y derivados.","B. Tres conceptos: autoría, compartir igual y no comercial.","C. cuatro conceptos: autoría, distribución, no comercial y derivados.","D. Cuatro conceptos: autoría, compartir igual, no comercial y no derivados."],"correct":3,"explanation":"Se basan en cuatro conceptos: autoría, compartir igual, no comercial y no derivados."},{"q":"Los iconos:","options":["A. Son empleados para representar marcar, personas sociedades, etc.","B. Son imagen rasterizadas de gran calidad por su tamaño.","C. Se usan ampliamente en las interfaces gráficas.","D. Ninguna es correcta."],"correct":2,"explanation":"Los iconos se usan ampliamente en las interfaces gráficas."},{"q":"Photoshop es una aplicación especializada en:","options":["A. La visualización de imágenes.","B. La edición de imágenes.","C. La creación de imágenes.","D. Ninguna de las anteriores."],"correct":1,"explanation":"Photoshop es una aplicación especializada en la edición de imágenes."},{"q":"Una imagen rasterizada:","options":["A. Imagen formada mediante figuras geométricas representadas por fórmulas numéricas.","B. Imagen que no perderá calidad al agrandarse o acercarse, manteniéndose siempre perfecta.","C. Recomendada para imágenes de gran complejidad como las fotografías.","D. Ninguna de las anteriores es correcta."],"correct":2,"explanation":"Las imágenes rasterizadas (de píxeles) se recomiendan para imágenes complejas como las fotografías. A y B describen las vectoriales."},{"q":"Una imagen vectorizada:","options":["A. Está formada mediante un conjunto de puntos de color llamados píxeles.","B. Es recomendada para imágenes con muchos matices de color como son las fotografías.","C. Perderá calidad cuando su tamaño se agrande o se acerque la imagen.","D. Ninguna de las anteriores."],"correct":3,"explanation":"Una imagen vectorizada se forma con figuras geométricas y no pierde calidad al agrandarse. Las opciones A, B y C describen una imagen rasterizada."}] },
        unidad8: { name: "Unidad 8: Elementos interactivos: sonido, vídeo y animaciones", questions: [{"q":"Algoritmo que permite reducir el tamaño de un audio:","options":["A. Dalek.","B. HZF.","C. VBR.","D. Códec."],"correct":3,"explanation":"Un códec es el algoritmo que comprime (y descomprime) audio o vídeo para reducir su tamaño."},{"q":"animation-fill-mode permite:","options":["A. Determinar el tiempo que llevará a cabo la acción de la animación.","B. Determinar si tras la animación esta debe volver al fotograma inicial o volver al principio.","C. Especificar el valor de las propiedades de la animación cuando esta finaliza.","D. Ninguna es correcta."],"correct":2,"explanation":"animation-fill-mode especifica los valores de las propiedades de la animación cuando esta finaliza (o antes de empezar)."},{"q":"CBR:","options":["A. Bits empleados por segundo de audio.","B. Algoritmo de compresión de audio.","C. Medida de volumen de audio.","D. Ninguna de las anteriores es correcta."],"correct":3,"explanation":"CBR (Constant Bit Rate) es una modalidad de tasa de bits constante, y ninguna de las opciones la describe correctamente."},{"q":"Cuál de estas no es un valor de transition-timing-function:","options":["A. Ease-in.","B. Ease-out-in.","C. Ease-out.","D. Ease-in-out."],"correct":1,"explanation":"Los valores válidos son ease, ease-in, ease-out, ease-in-out, linear y cubic-bezier. ease-out-in no existe."},{"q":"El formato que es empleado especialmente para descargas por su bajo peso y gran calidad y es posible emplearlo para streaming online:","options":["A. Ogg.","B. MP4.","C. Mov.","D. Wmv."],"correct":1,"explanation":"MP4 se usa especialmente para descargas por su bajo peso y gran calidad, y permite streaming online."},{"q":"La frecuencia se mide en:","options":["A. Hertzios.","B. Vibraciones por hora.","C. Número de instancias.","D. Ninguna de las anteriores es correcta."],"correct":0,"explanation":"La frecuencia se mide en hertzios (Hz)."},{"q":"La propiedad de video que permite la reproducción en bucle es:","options":["A. Autoplay.","B. Bucl.","C. Loop.","D. Wmv."],"correct":2,"explanation":"El atributo loop repite la reproducción en bucle."},{"q":"La propiedad transition nos permite:","options":["A. Introducir instrucciones @keyframes.","B. Modificar la velocidad entre los estados de animación.","C. Controlar las transiciones de los diferentes segmentos de una animación.","D. Ninguna de las anteriores."],"correct":1,"explanation":"transition permite modificar la velocidad entre los estados de una animación."},{"q":"La velocidad de transmisión es:","options":["A. El número de vibraciones por segundo.","B. Los hertzios por segundo.","C. El número de vibraciones por minuto.","D. Ninguna de las anteriores es correcta."],"correct":3,"explanation":"La velocidad de transmisión (bitrate) son los bits transmitidos por segundo. Las opciones describen la frecuencia."},{"q":"Los píxeles por fotograma determinan:","options":["A. El espacio en MB que ocupa el archivo.","B. Número de fotogramas.","C. Tamaño del clip.","D. Tamaño del fotograma."],"correct":3,"explanation":"Los píxeles por fotograma determinan el tamaño del fotograma."}] },
        unidad9: { name: "Unidad 9: Usabilidad, accesibilidad y navegación en la web", questions: [{"q":"A qué dos fases puede pasar un proyecto tras la etapa de diseño:","options":["A. Diseño e implementación.","B. Puesta en producción y mantenimiento.","C. Diseño y puesta en producción.","D. Planificación y diseño."],"correct":2,"explanation":"Tras la etapa de diseño, el proyecto puede pasar a una nueva fase de diseño o a la puesta en producción."},{"q":"La evaluación heurística:","options":["A. Es llevado a cabo por los propios usuarios.","B. Es llevado a cabo por profesionales.","C. Es llevado a cabo por usuarios beta tester.","D. No es un tipo de evaluación."],"correct":1,"explanation":"La evaluación heurística la llevan a cabo profesionales (expertos), no los usuarios."},{"q":"La navegación en la web requiere de:","options":["A. Información accesible.","B. Consistencia.","C. Sencillez de navegación.","D. Todas las anteriores son correctas."],"correct":3,"explanation":"La navegación requiere información accesible, consistencia y sencillez."},{"q":"Los parámetros subjetivos de una interfaz:","options":["A. Elementos no contabilizables que mejoran o empeoran la experiencia del usuario como pueden ser las paletas de colores, la sobrecarga o ausencia de imagen, etc. La elección de estos parámetros dependerá en gran medida de los usuarios esperados y la temática de la interfaz.","B. Elementos contabilizables que mejoran o empeoran la experiencia del usuario como pueden ser las paletas de colores, la sobrecarga o ausencia de imagen, etc. La elección de estos parámetros dependerá en gran medida de los usuarios esperados y la temática de la interfaz.","C. Elementos no contabilizables que mejoran o empeoran la experiencia del usuario exceptuando las paletas de colores y la sobrecarga o ausencia de imagen.","D. Ninguna de las anteriores."],"correct":0,"explanation":"Los parámetros subjetivos son elementos no contabilizables (paletas de colores, sobrecarga o ausencia de imagen...) cuya elección depende de los usuarios esperados y la temática de la interfaz."},{"q":"Los principios de la W3C son:","options":["A. Tres entre ellos está la implementación.","B. Cuatro entre ellos está la evaluación.","C. Tres entre ellos está la perceptibilidad.","D. Cuatro entre ellos está la perceptibilidad."],"correct":3,"explanation":"Los principios de accesibilidad de la W3C son cuatro: perceptible, operable, comprensible y robusto."},{"q":"Qué organización crea estándares internacionales:","options":["A. ISE.","B. ISO.","C. ESO.","D. ISOS."],"correct":1,"explanation":"ISO (Organización Internacional de Normalización) crea estándares internacionales."},{"q":"Según el estándar W3C el código de una aplicación debe ser robusto:","options":["A. Mentira, debe ser ligero para que el tamaño del archivo sea menor.","B. Verdad, con el fin de que no se produzcan fallos de compatibilidad.","C. Verdad, para que sea fácilmente compatible.","D. Ninguna de las anteriores es correcta."],"correct":1,"explanation":"La robustez del código evita fallos de compatibilidad con distintos agentes de usuario y tecnologías de apoyo."},{"q":"Un usuario anónimo:","options":["A. No posee ninguna identificación.","B. Posee una sesión que puede abrir.","C. Posee un acceso básico.","D. Todas las anteriores son correctas."],"correct":3,"explanation":"Un usuario anónimo no posee identificación, puede abrir una sesión y tiene un acceso básico."},{"q":"UNE 139803:2004:","options":["A. Estandarización del uso de actividades iterativas enfocadas en el usuario.","B. Nos otorga directrices para la creación de interfaces centradas en la web.","C. Define las especificaciones que debe poseer una interfaz de contenidos web en términos de accesibilidad para su uso por persona con discapacidad.","D. B y C son correctas."],"correct":2,"explanation":"UNE 139803:2004 define las especificaciones de accesibilidad que debe tener una interfaz de contenidos web para su uso por personas con discapacidad."},{"q":"WCAG 2.0 establece como requisitos:","options":["A. Páginas completas: Los requisitos se deben incluir en la totalidad de la página, la exclusión de una parte anula completamente los requisitos.","B. Culturales: Interpretación de símbolos debido a elementos culturales.","C. Efectividad: Determina el grado de éxito de la aplicación para guiar al usuario, se basa en su facilidad de uso, su intuitividad y su facilidad de aprendizaje para el usuario.","D. Todas son correctas."],"correct":0,"explanation":"Entre los requisitos de WCAG 2.0 está el de páginas completas: los requisitos deben cumplirse en toda la página, y excluir una parte los anula."}] }
      }
    },
    asignatura6: {
      name: "Despliegue de aplicaciones web",
      description: "Tests de servidores web, FTP y control de versiones",
      exams: {
        semestral: { name: "Prueba Semestral", questions: [{"q":"¿Cómo podemos acceder al panel de administración del servidor?","options":["A. Con el comando serverAdmin","B. Accediendo a la URL http://localhost:8080","C. Usando una aplicación cliente especial para el servidor","D. Ninguna de las anteriores."],"correct":1,"explanation":"La respuesta correcta es la B. Accediendo a la URL http://localhost:8080"},{"q":"¿Cómo podemos ver el historial de cambios de un fichero?","options":["A. Opción Show History","B. Opción Show Branch","C. Opción Show File","D. No es posible ver el historial de cambios, solo el último cambio."],"correct":0,"explanation":"La respuesta correcta es la A. Opción Show History"},{"q":"¿Con qué herramienta puedo documentar código en PHP?","options":["A. phpDocumentory.","B. phpDocumentor.","C. phpDocCode.","D. phpDocumentorCode."],"correct":1,"explanation":"La respuesta correcta es la B. phpDocumentor."},{"q":"¿Cuál de los siguientes no es un cliente de FTP?","options":["A. FileZilla","B. Classic FTP","C. WinRAR","D. GFtp"],"correct":2,"explanation":"La respuesta correcta es la C. WinRAR"},{"q":"¿Cuál es el fichero principal de configuración en un servidor Apache?","options":["A. apache2.conf.","B. apache.conf.","C. apache.configuracion.","D. apache.config."],"correct":0,"explanation":"La respuesta correcta es la A. apache2.conf."},{"q":"¿Cuáles son los tipos de hosts virtuales que se pueden utilizar para atender peticiones de diferentes dominios?","options":["A. Nombre, IP y DNS.","B. Nombre, IP y mixto.","C. Nombre, IP, DNS y mixto.","D. IP y puerto."],"correct":1,"explanation":"La respuesta correcta es la B. Nombre, IP y mixto."},{"q":"¿Cuántos niveles de dominio existen en internet?","options":["A. 3 niveles","B. 1 nivel","C. 0 niveles","D. 7 niveles"],"correct":0,"explanation":"La respuesta correcta es la A. 3 niveles"},{"q":"¿En qué fichero de configuración de Apache se localiza la configuración de puertos por los que escucha el servidor?","options":["A. ports.configuracion","B. ports.config","C. ports.conf","D. puertos.conf"],"correct":2,"explanation":"La respuesta correcta es la C. ports.conf"},{"q":"¿En qué fichero podemos resolver un nombre de dominio en Linux?","options":["A. /home/red","B. /etc/hosts","C. /dev/hosts","D. /app/red"],"correct":1,"explanation":"La respuesta correcta es la B. /etc/hosts"},{"q":"¿Existen plataformas que llevan todo lo necesario para el desarrollo de aplicaciones web?","options":["A. Sí, pero solo para Linux y se denominan WISA","B. Sí, pero solo para Windows y se denominan LAMP","C. Sí, para cualquier sistema operativo y se denominan XAMPP","D. No existen estas plataformas"],"correct":2,"explanation":"La respuesta correcta es la C. Sí, para cualquier sistema operativo y se denominan XAMPP"},{"q":"¿Para qué se emplea la herramienta slack?","options":["A. Control de versiones","B. Para colaborar y escribir documentación entre otras cosas.","C. Creación de plantillas.","D. Ninguna de las anteriores."],"correct":1,"explanation":"La respuesta correcta es la B. Para colaborar y escribir documentación entre otras cosas."},{"q":"¿Qué dirección colocarías en un navegador web si quieres comprobar que tu configuración por defecto de Apache funciona de forma correcta?","options":["A. http://127.0.0.1:8080.","B. http://localhost.","C. http://apache.","D. Ninguna opción es correcta."],"correct":1,"explanation":"La respuesta correcta es la B. http://localhost."},{"q":"¿Qué directiva nos indica la ruta del directorio de configuración del servidor?","options":["A. ServerRoot","B. ServerName","C. ServerAlias","D. Server"],"correct":0,"explanation":"La respuesta correcta es la A. ServerRoot"},{"q":"¿Qué dos puertos utiliza el servicio FTP para conexión y datos?","options":["A. El puerto 21 y 20, respectivamente.","B. El puerto 20 y 21, respectivamente.","C. Utiliza el puerto 20 para ambas tareas.","D. Utiliza el puerto 21 para ambas tareas."],"correct":0,"explanation":"La respuesta correcta es la A. El puerto 21 y 20, respectivamente."},{"q":"¿Qué es un Branch en un control de versiones?","options":["A. Una rama de una copia del proyecto","B. Un proyecto especial","C. Un cambio sobre un proyecto","D. Ninguna de las anteriores."],"correct":0,"explanation":"La respuesta correcta es la A. Una rama de una copia del proyecto"},{"q":"¿Qué formato de intercambio de datos usa LDAP?","options":["A. JSON","B. Texto plano","C. LDAP","D. LDIF"],"correct":3,"explanation":"La respuesta correcta es la D. LDIF"},{"q":"¿Qué hace el módulo de PHP en el servidor?","options":["A. Se encarga de almacenar las páginas web","B. Permite la ejecución de código PHP","C. Sirve para implementar el protocolo de seguridad SSL","D. Gestiona la caché interna de los formularios dinámicos"],"correct":1,"explanation":"La respuesta correcta es la B. Permite la ejecución de código PHP"},{"q":"¿Qué modo o modos de conexión tiene un cliente FTP?","options":["A. Activo","B. Pasivo","C. Activo, pasivo y recursivo","D. Activo y pasivo"],"correct":3,"explanation":"La respuesta correcta es la D. Activo y pasivo"},{"q":"¿Qué puerto se utiliza para el protocolo HTTP?","options":["A. 80","B. 8080","C. 443","D. 580"],"correct":0,"explanation":"La respuesta correcta es la A. 80"},{"q":"¿Qué servidor de FTP podemos usar en Linux?","options":["A. Apache","B. proLDAP","C. proFTPd","D. WinSCP"],"correct":2,"explanation":"La respuesta correcta es la C. proFTPd"},{"q":"¿Qué tecnologías o lenguajes se utilizan del lado del servidor?","options":["A. PHP","B. JAVA","C. ASP.NET","D. Todas son correctas"],"correct":3,"explanation":"La respuesta correcta es la D. Todas son correctas"},{"q":"¿Qué tipo de archivo se utiliza en la transferencia de datos en FTP?","options":["A. Archivos binarios.","B. Archivos de texto.","C. A y B son correctas.","D. Ninguna es correcta."],"correct":2,"explanation":"La respuesta correcta es la C. A y B son correctas."},{"q":"¿Qué tipos de usuarios existen en un servicio FTP?","options":["A. Anónimos, conocidos y virtuales","B. Anónimos, identificados y virtuales","C. Anónimos, autenticados y virtuales","D. Conocidos, desconocidos y virtuales"],"correct":2,"explanation":"La respuesta correcta es la C. Anónimos, autenticados y virtuales"},{"q":"Apache es un servidor:","options":["A. De software libre y uso con licencia.","B. Multiplataforma de pago.","C. Apache no es un servidor, es un cliente.","D. Gratuito, multiplataforma y de software libre."],"correct":3,"explanation":"La respuesta correcta es la D. Gratuito, multiplataforma y de software libre."},{"q":"Doxygen es una herramienta que permite documentar","options":["A. Solo el lenguaje de programación de Java","B. Solo el lenguaje de programación de PHP","C. Solo el lenguaje de programación de C++","D. Una gran variedad de lenguajes de programación."],"correct":3,"explanation":"La respuesta correcta es la D. Una gran variedad de lenguajes de programación."},{"q":"El protocolo SSL...","options":["A. Es metódico, de clave pública y cifrado asimétrico.","B. Es metódico, de clave privada y cifrado asimétrico.","C. Es metódico, de clave pública y cifrado simétrico.","D. Es metódico, de clave privado y cifrado simétrico."],"correct":0,"explanation":"La respuesta correcta es la A. Es metódico, de clave pública y cifrado asimétrico."},{"q":"El servicio de directorios LDAP:","options":["A. Usa TCP/IP y consume pocos recursos","B. Usa TCP/IP y la información se presenta de forma compleja","C. Usa protocolos del modelo OSI y consume pocos recursos","D. Usa protocolos del modelo OSI y la información se presenta de forma compleja"],"correct":0,"explanation":"La respuesta correcta es la A. Usa TCP/IP y consume pocos recursos"},{"q":"El servidor Tomcat es un contenedor de:","options":["A. Servlets","B. Aplicaciones en php","C. Ficheros","D. Imágenes"],"correct":0,"explanation":"La respuesta correcta es la A. Servlets"},{"q":"Es un servidor de aplicaciones...","options":["A. LDAP.","B. Apache.","C. Tomcat.","D. HTTP."],"correct":2,"explanation":"La respuesta correcta es la C. Tomcat."},{"q":"Fichero de configuración de SSL para Tomcat:","options":["A. server.xml.","B. web.xml.","C. ssl.xml.","D. ssl.config."],"correct":0,"explanation":"La respuesta correcta es la A. server.xml."},{"q":"Fichero de configuración de usuarios en Apache-Tomcat...","options":["A. userstomcat.xml","B. users.xml.","C. users-tomcat.xml.","D. tomcat-users.xml"],"correct":3,"explanation":"La respuesta correcta es la D. tomcat-users.xml"},{"q":"Javadoc es una herramienta para:","options":["A. Javadoc no es una herramienta.","B. Describir una la instalación del programa.","C. Describir una conexión a BBDD.","D. Describir una clase, método o API."],"correct":3,"explanation":"La respuesta correcta es la D. Describir una clase, método o API."},{"q":"Los usuarios anónimos son aquellos que:","options":["A. Tienen un nivel de seguridad muy alto","B. Sus permisos están limitados por el sistema","C. Son las cuentas que usan los administradores","D. Están ocultos y no se puede saber si están conectados"],"correct":1,"explanation":"La respuesta correcta es la B. Sus permisos están limitados por el sistema"},{"q":"Puerto por defecto del protocolo HTTPS...","options":["A. 80","B. 8080","C. 443","D. 344"],"correct":2,"explanation":"La respuesta correcta es la C. 443"},{"q":"Un host virtual basado en nombre...","options":["A. Posee varios nombres y varias IPs.","B. Se configura solo acceso por nombre.","C. Solo tiene una IP y un nombre asignado.","D. Solo tiene una IP asignada y varios nombres que acceden a esa IP."],"correct":3,"explanation":"La respuesta correcta es la D. Solo tiene una IP asignada y varios nombres que acceden a esa IP."},{"q":"Un sistema de control de versiones puede presentar una arquitectura:","options":["A. Centralizada, online y distribuida.","B. Online y distribuida.","C. Centralizada y online.","D. Centralizada y distribuida."],"correct":3,"explanation":"La respuesta correcta es la D. Centralizada y distribuida."},{"q":"Una de las funciones principales de las válvulas o valve es:","options":["A. Configurar las sesiones","B. Establecer las redirecciones de una aplicación","C. El control de acceso y su registro","D. Ninguna de las anteriores."],"correct":2,"explanation":"La respuesta correcta es la C. El control de acceso y su registro"},{"q":"Una de las opciones es incorrecta, ¿Cuál?","options":["A. Consulta recursiva, servidor DNS responde a la petición de cliente","B. Consulta iterativa, servidor DNS responde parcialmente a la petición de cliente","C. Consulta inversa, se usan muy a menudo","D. Existen 3 tipos de consultas: recursivas, iterativas e inversas"],"correct":2,"explanation":"La respuesta correcta es la C. Consulta inversa, se usan muy a menudo"},{"q":"Uno de los servidores web más utilizados para Windows y Linux es:","options":["A. Internet Information Server","B. Apache HTTP Server","C. LiteSpeed","D. EasyPHP"],"correct":1,"explanation":"La respuesta correcta es la B. Apache HTTP Server"},{"q":"Ventajas de un servidor DNS:","options":["A. Eliminación de carga excesiva en la red","B. SEO","C. Seguridad","D. Enrutamiento dinámico"],"correct":0,"explanation":"La respuesta correcta es la A. Eliminación de carga excesiva en la red"}] },
        unidad1: { name: "Unidad 1: Servicios de red implicados en el despliegue", questions: [{"q":"¿Cuál de las siguientes direcciones IP es correcta?","options":["A. Ninguna es correcta","B. 192 . 250 . 56 . 2","C. 192 . 259 . 56 . 2","D. 192 . 250 . 56 . 2 . 0"],"correct":1,"explanation":"Una dirección IPv4 tiene 4 octetos y cada uno va de 0 a 255.\n\nB es correcta: 192.250.56.2 son 4 octetos válidos.\nC es incorrecta: 259 supera el máximo de 255.\nD es incorrecta: tiene 5 octetos."},{"q":"¿Cuál no es una forma de configurar un sistema de directorio LDAP?","options":["A. Centralizado","B. Distribuido","C. Diversificado","D. A y B son correctas"],"correct":2,"explanation":"Un directorio LDAP puede configurarse de forma centralizada (un único servidor) o distribuida (varios servidores). \"Diversificado\" no existe como configuración."},{"q":"Características principales de Open LDAP:","options":["A. Código abierto","B. Multiplataforma","C. Uso de caracteres UTF-8","D. Todas las opciones anteriores son correctas."],"correct":3,"explanation":"OpenLDAP es de código abierto, multiplataforma y utiliza UTF-8, por lo que todas las opciones son correctas."},{"q":"El servicio de directorios LDAP:","options":["A. Usa TCP/IP y consume pocos recursos","B. Usa TCP/IP y la información se presenta de forma compleja","C. Usa protocolos del modelo OSI y consume pocos recursos","D. Usa protocolos del modelo OSI y la información se presenta de forma compleja"],"correct":0,"explanation":"LDAP es una versión ligera de X.500 (DAP, basado en el modelo OSI): funciona sobre TCP/IP, consume pocos recursos y presenta la información de forma sencilla."},{"q":"Existen 2 tipos de zonas de búsqueda en un servicio DNS y son:","options":["A. Directa e inversa","B. Directa y reversible","C. Indirecta e inversa","D. Todas son incorrectas."],"correct":0,"explanation":"Las zonas de búsqueda DNS son directa (nombre → IP) e inversa (IP → nombre)."},{"q":"LDAP presenta una estructura...","options":["A. Jerárquica y distribuida","B. Jerárquica y centralizada","C. Solo jerárquica","D. Solo distribuida"],"correct":2,"explanation":"La respuesta correcta es la C. LDAP presenta una estructura solo jerárquica (en forma de árbol)."},{"q":"Tipos de servidores DNS:","options":["A. Servidores principales, secundarios y terciarios.","B. Servidores primarios, secundarios y caché.","C. Servidores principales, secundarios y caché.","D. A y C son correctas"],"correct":1,"explanation":"Los tipos de servidores DNS son primarios, secundarios y caché."},{"q":"Una de las opciones es incorrecta, ¿Cuál?","options":["A. Consulta recursiva, servidor DNS responde a la petición de cliente","B. Consulta iterativa, servidor DNS responde parcialmente a la petición de cliente","C. Consulta inversa, se usan muy a menudo","D. Existen 3 tipos de consultas: recursivas, iterativas e inversas"],"correct":2,"explanation":"Las consultas inversas (IP → nombre) se usan con poca frecuencia, por lo que C es la incorrecta. El resto de afirmaciones son correctas."},{"q":"Una de las siguientes opciones no es una función básica de un directorio LDAP:","options":["A. Almacenamiento de datos completos","B. Gestión de información","C. Control de seguridad","D. Búsqueda de información"],"correct":0,"explanation":"Un directorio LDAP está optimizado para consultar y gestionar información con control de seguridad, no para almacenar datos completos como una base de datos."},{"q":"Ventajas de un servidor DNS:","options":["A. Eliminación de carga excesiva en la red.","B. SEO.","C. Seguridad.","D. Enrutamiento dinámico."],"correct":0,"explanation":"Un servidor DNS local evita tráfico innecesario en la red al resolver nombres en caché. SEO, seguridad y enrutamiento dinámico no son ventajas propias de DNS."}] },
        unidad2: { name: "Unidad 2: Servidores de transferencia de archivos (FTP)", questions: [{"q":"¿Cuál de los siguientes no es un cliente de FTP?","options":["A. FileZilla","B. Classic FTP","C. WinRAR","D. GFtp"],"correct":2,"explanation":"WinRAR es un compresor de archivos. FileZilla, Classic FTP y GFtp son clientes FTP."},{"q":"¿Qué dos puertos utiliza el servicio FTP para conexión y datos?","options":["A. El puerto 21 y 20, respectivamente.","B. El puerto 20 y 21, respectivamente.","C. Utiliza el puerto 20 para ambas tareas.","D. Utiliza el puerto 21 para ambas tareas."],"correct":0,"explanation":"FTP usa el puerto 21 para la conexión de control y el 20 para la transferencia de datos."},{"q":"¿Qué modo o modos de conexión tiene un cliente FTP?","options":["A. Activo","B. Pasivo","C. Activo, pasivo y recursivo.","D. Activo y pasivo"],"correct":3,"explanation":"Un cliente FTP puede conectarse en modo activo o pasivo."},{"q":"¿Qué tipo de cifrado de seguridad se puede implementar en el servicio FTP?","options":["A. SLA","B. SSL","C. SAA","D. WAP"],"correct":1,"explanation":"FTP se puede securizar con SSL/TLS (FTPS)."},{"q":"¿Qué tipos de usuarios existen en un servicio FTP?","options":["A. Anónimos, conocidos y virtuales","B. Anónimos, identificados y virtuales","C. Anónimos, autenticados y virtuales","D. Conocidos, desconocidos y virtuales"],"correct":2,"explanation":"Los usuarios de un servicio FTP son anónimos, autenticados y virtuales."},{"q":"Comando que se utiliza para listar información del directorio en el que te encuentras:","options":["A. see","B. list","C. show","D. ls"],"correct":3,"explanation":"El comando ls lista el contenido del directorio actual."},{"q":"Los permisos en Linux pueden ser de:","options":["A. Lectura, escritura e instalación","B. Lectura, escritura y sobreescritura","C. Lectura, sobreescritura y ejecución","D. Lectura, escritura y ejecución."],"correct":3,"explanation":"Los permisos en Linux son lectura (r), escritura (w) y ejecución (x)."},{"q":"Si hablamos del fichero de configuración de servicio proFTPd, buscaremos el archivo:","options":["A. proftpd.configuracion","B. proftpd.config","C. proftpd.conf","D. No se puede configurar un servicio proFTPd."],"correct":2,"explanation":"El fichero de configuración de ProFTPD es proftpd.conf."},{"q":"Tenemos en formato binario 110 como permiso a un fichero en Linux, ¿Cuál sería la correcta?","options":["A. rwx","B. rw-","C. r-x","D. --x"],"correct":1,"explanation":"110 en binario: lectura (1), escritura (1) y sin ejecución (0), es decir, rw-."},{"q":"Tenemos que enviar un archivo .pdf por un servicio FTP, ¿Qué modo de transferencia debemos de usar?","options":["A. Binario","B. ASCII","C. Hexadecimal","D. No se pueden enviar archivos pdf a través de servicios FTP"],"correct":0,"explanation":"Los archivos que no son texto plano, como un PDF, se transfieren en modo binario."}] },
        unidad3: { name: "Unidad 3: Implantación de arquitecturas web", questions: [{"q":"¿Cuál es el fichero principal de configuración en un servidor Apache?","options":["A. apache2.conf.","B. apache.conf.","C. apache.configuracion.","D. apache.config."],"correct":0,"explanation":"El fichero principal de configuración de Apache es apache2.conf."},{"q":"¿En qué fichero de configuración de Apache se localiza la configuración de puertos por los que escucha el servidor?","options":["A. ports.configuracion","B. ports.config","C. ports.conf","D. puertos.conf"],"correct":2,"explanation":"Los puertos de escucha se configuran en ports.conf."},{"q":"¿Qué archivo de configuración de Apache almacena los hosts virtuales?","options":["A. sites-enable.","B. sites-avaliable.","C. sites-enabled.","D. No existe tal archivo para tal fin."],"correct":1,"explanation":"Los hosts virtuales se almacenan en sites-available (en la pregunta original aparece escrito \"sites-avaliable\"). sites-enabled contiene los que están habilitados."},{"q":"¿Qué componentes forman una aplicación web?","options":["A. Cliente y servidor.","B. Cliente, servidor y protocolo.","C. Cliente y comunicaciones.","D. Cliente, servidor y base de datos."],"correct":3,"explanation":"Una aplicación web se compone de cliente, servidor y base de datos."},{"q":"¿Qué dirección colocarías en un navegador web si quieres comprobar que tu configuración por defecto de Apache funciona de forma correcta?","options":["A. http://127.0.0.1:8080.","B. http://localhost.","C. http://apache.","D. Ninguna opción es correcta."],"correct":1,"explanation":"Con la configuración por defecto, Apache escucha en el puerto 80, por lo que se comprueba con http://localhost."},{"q":"Apache es un servidor:","options":["A. De software libre y uso con licencia.","B. Multiplataforma de pago.","C. Apache no es un servidor, es un cliente.","D. Gratuito, multiplataforma y de software libre."],"correct":3,"explanation":"Apache es un servidor web gratuito, multiplataforma y de software libre."},{"q":"De las siguientes tecnologías, en el cliente web se usa...","options":["A. CGI.","B. Javascript.","C. Perl.","D. Ninguna es correcta."],"correct":1,"explanation":"JavaScript se ejecuta en el cliente (navegador). CGI y Perl se ejecutan en el servidor."},{"q":"De las siguientes tecnologías, en el servidor web solo se usa...","options":["A. CSS","B. HTML","C. PHP","D. Ninguna es correcta."],"correct":2,"explanation":"PHP se ejecuta únicamente en el servidor. CSS y HTML los interpreta el cliente."},{"q":"De los siguientes servidores web, cuáles son los más usados en el mundo...","options":["A. Apache y LiteSpeed","B. Apache y GWS","C. Apache y Nginx","D. Apache e IIS"],"correct":3,"explanation":"Según el material de la asignatura, los más usados son Apache e IIS."},{"q":"Qué comando se utiliza para habilitar un site en Apache:","options":["A. a2ensite","B. a2enconf","C. a2endisite","D. a2dissite"],"correct":0,"explanation":"a2ensite habilita un sitio. a2dissite lo deshabilita y a2enconf habilita ficheros de configuración."}] },
        unidad4: { name: "Unidad 4: Administración de servidores web", questions: [{"q":"¿Cómo podríamos definir una directiva en ficheros de Apache?","options":["A. Comando que se ejecuta en el servidor mediante línea de comandos.","B. Puerto de configuración para peticiones web.","C. Palabra reservada que realiza una determinada función en su configuración.","D. Todas son correctas."],"correct":2,"explanation":"Una directiva es una palabra reservada que realiza una determinada función en la configuración de Apache."},{"q":"Comando para deshabilitar un site en Apache...","options":["A. a2dissite","B. a2enconf","C. a2endisite","D. a2ensite"],"correct":0,"explanation":"a2dissite deshabilita un sitio. a2ensite lo habilita."},{"q":"Comando para habilitar un módulo de Apache...","options":["A. A2enmodule.","B. a2enconf.","C. a2enmod.","D. A2enconfig."],"correct":2,"explanation":"a2enmod habilita un módulo de Apache."},{"q":"Comando para visualizar módulos de Apache:","options":["A. apachectl -M.","B. apache -M.","C. apache2 - M.","D. apache -módulos."],"correct":0,"explanation":"apachectl -M muestra los módulos cargados."},{"q":"Directiva para autenticación básica...","options":["A. AuthorizationType","B. AuthName","C. AuthType","D. Auth"],"correct":2,"explanation":"AuthType Basic indica el tipo de autenticación básica."},{"q":"El protocolo SSL...","options":["A. Es metódico, de clave pública y cifrado asimétrico.","B. Es metódico, de clave privada y cifrado asimétrico.","C. Es metódico, de clave pública y cifrado simétrico.","D. Es metódico, de clave privado y cifrado simétrico."],"correct":0,"explanation":"SSL usa clave pública y cifrado asimétrico (según el material de la asignatura)."},{"q":"Métodos de autenticar usuarios de Apache:","options":["A. Basic y digest.","B. Basic y complex.","C. Basic y simplex.","D. Simplex y complex."],"correct":0,"explanation":"Apache autentica usuarios con los métodos Basic y Digest."},{"q":"¿Cuáles son los tipos de hosts virtuales que se pueden utilizar para atender peticiones de diferentes dominios?","options":["A. Nombre, IP y DNS","B. Nombre, IP y mixto","C. Nombre, IP, DNS y mixto","D. IP y puerto"],"correct":1,"explanation":"Los hosts virtuales pueden ser basados en nombre, basados en IP o mixtos."},{"q":"Puerto por defecto del protocolo HTTPS..","options":["A. 80","B. 8080","C. 443","D. 344"],"correct":2,"explanation":"HTTPS usa por defecto el puerto 443 (HTTP usa el 80)."},{"q":"Un host virtual basado en nombre...","options":["A. Posee varios nombres y varias IPs.","B. Se configura solo acceso por nombre.","C. Solo tiene una IP y un nombre asignado.","D. Solo tiene una IP asignada y varios nombres que acceden a esa IP."],"correct":3,"explanation":"Un host virtual basado en nombre tiene una única IP y varios nombres que acceden a ella."}] },
        unidad5: { name: "Unidad 5: Administración de servidores de aplicaciones", questions: [{"q":"¿Qué tipo de arquitectura presenta Tomcat?","options":["A. Modelo-Válvula-Conexión.","B. Modelo-Vista-Conexión.","C. Modelo-Válvula-Controlador.","D. Modelo-Vista-Controlador."],"correct":3,"explanation":"Tomcat presenta una arquitectura Modelo-Vista-Controlador."},{"q":"Comando para crear fichero .war:","options":["A. war -cvf app.war *","B. jav -cvf app.war *","C. jar -cvf app.war *","D. jas -cvf app.war *"],"correct":2,"explanation":"Los ficheros .war se crean con la herramienta jar: jar -cvf app.war *"},{"q":"Conceptos clave que son fundamentales en un sistema de seguridad...","options":["A. Integridad, confidencialidad y autenticación.","B. Integridad, coherencia y autenticación.","C. Integridad, phishing y autenticación.","D. Integridad, modificación y autenticación."],"correct":0,"explanation":"Los conceptos clave son integridad, confidencialidad y autenticación."},{"q":"Es un servidor de aplicaciones...","options":["A. LDAP.","B. Apache.","C. Tomcat.","D. HTTP."],"correct":2,"explanation":"Tomcat es un servidor de aplicaciones. Apache es un servidor web, LDAP un servicio de directorio y HTTP un protocolo."},{"q":"Fichero de configuración de servlets:","options":["A. web.xml.","B. server.xml.","C. tomcat.xml.","D. context.xml."],"correct":0,"explanation":"Los servlets se configuran en web.xml."},{"q":"Fichero de configuración de SSL para Tomcat:","options":["A. server.xml.","B. web.xml.","C. ssl.xml.","D. ssl.config."],"correct":0,"explanation":"La configuración de SSL (conector HTTPS) se hace en server.xml."},{"q":"Fichero de configuración de usuarios en Apache-Tomcat...","options":["A. userstomcat.xml","B. users.xml.","C. users-tomcat.xml.","D. tomcat-users.xml"],"correct":3,"explanation":"Los usuarios de Tomcat se configuran en tomcat-users.xml."},{"q":"Permite generar un almacén de claves para Tomcat:","options":["A. keytool.","B. toolkey.","C. tomcatkey.","D. keytomcat."],"correct":0,"explanation":"keytool es la herramienta de Java para generar almacenes de claves."},{"q":"Puerto por defecto de Tomcat para conexiones SSL...","options":["A. 8334.","B. 8434.","C. 8443.","D. 8343."],"correct":2,"explanation":"El puerto por defecto de Tomcat para SSL es el 8443."},{"q":"Qué clase permite implementar Access Log Valve...","options":["A. org.apache.catalina.valves.AccessLogValve.","B. org.apache.valves.AccessLogValve.","C. org.catalina.valves.AccessLogValve.","D. org.apache.catalina.AccessLogValve."],"correct":0,"explanation":"La clase es org.apache.catalina.valves.AccessLogValve."}] },
        unidad6: { name: "Unidad 6: Documentación y sistemas de control de versiones", questions: [{"q":"¿Con qué herramienta puedo documentar código en PHP?","options":["A. phpDocumentory.","B. phpDocumentor.","C. phpDocCode.","D. phpDocumentorCode."],"correct":1,"explanation":"phpDocumentor es la herramienta para documentar código PHP."},{"q":"¿Qué es importante documentar en un proyecto de aplicación?","options":["A. Interfaz.","B. Toma de decisiones.","C. Implementación.","D. Todas las respuestas son correctas."],"correct":3,"explanation":"Conviene documentar la interfaz, la toma de decisiones y la implementación."},{"q":"¿Qué podemos afirmar sobre Git?","options":["A. Es un documentador.","B. Es un sistema de control de versiones.","C. Es un gestor de conexiones.","D. Todas las respuestas son correctas."],"correct":1,"explanation":"Git es un sistema de control de versiones."},{"q":"¿Qué podemos afirmar sobre Javadoc?","options":["A. Que es un generador de informes.","B. Que es un generador de documentación.","C. Que es un generador de conexiones.","D. Todas las respuestas son correctas."],"correct":1,"explanation":"Javadoc es un generador de documentación a partir de los comentarios del código Java."},{"q":"Comando para confirmar los cambios realizados sobre una determinada rama:","options":["A. Confirm.","B. Save.","C. Commit","D. Keep."],"correct":2,"explanation":"git commit confirma los cambios realizados."},{"q":"Javadoc es una herramienta para:","options":["A. Javadoc no es una herramienta.","B. Describir una la instalación del programa.","C. Describir una conexión a BBDD.","D. Describir una clase, método o API."],"correct":3,"explanation":"Javadoc sirve para describir clases, métodos o APIs."},{"q":"Microsoft Office 365 es:","options":["A. Gratuito, una herramienta puntera y permite el trabajo simultáneo.","B. De pago, una herramienta puntera y permite el trabajo simultáneo.","C. Gratuito, una herramienta obsoleta y permite el trabajo simultáneo.","D. De pago, una herramienta puntera y no permite el trabajo simultáneo."],"correct":1,"explanation":"Microsoft Office 365 es de pago, una herramienta puntera y permite el trabajo simultáneo."},{"q":"Si existe conflicto entre versiones en un determinado fichero, Git colorea el nombre de color:","options":["A. Rojo.","B. Amarillo.","C. Azul.","D. Verde."],"correct":0,"explanation":"Git marca en rojo los ficheros con conflicto."},{"q":"Si quiero escribir un comentario en código en Java, usaré...","options":["A. /**.","B. //*.","C. //+.","D. /+."],"correct":0,"explanation":"Los comentarios de documentación (Javadoc) en Java empiezan por /**."},{"q":"Un sistema de control de versiones puede presentar una arquitectura:","options":["A. Centralizada, online y distribuida.","B. Online y distribuida.","C. Centralizada y online.","D. Centralizada y distribuida."],"correct":3,"explanation":"Un sistema de control de versiones puede ser centralizado o distribuido."}] }
      }
    },
    asignatura7: {
      name: "Desarrollo web en entorno cliente",
      description: "Tests de JavaScript, DOM, AJAX y React",
      exams: {
        semestral: { name: "Prueba Semestral", questions: [{"q":"¿Javascript es case-sensitive (Sensible a mayúsculas y minúsculas)?","options":["A. No. Es lo mismo var nombre; que var Nombre;","B. Si. No es lo mismo var nombre; que var Nombre;","C. Según el contexto, solo es case-sensitive para datos númericos","D. Ningúna de las anteriores es correcta."],"correct":1,"explanation":"La respuesta correcta es la B. Si. No es lo mismo var nombre; que var Nombre;\n\nJavaScript distingue mayúsculas y minúsculas: nombre y Nombre son variables distintas."},{"q":"¿Qué característica tiene los componentes de React?","options":["A. Poseen un estado (state)","B. Poseen propiedades (props)","C. Su nombre empieza con la primera letra en mayúsculas","D. Todas son correctas."],"correct":3,"explanation":"La respuesta correcta es la D. Todas son correctas.\n\nLos componentes de React tienen state, props y su nombre empieza por mayúscula."},{"q":"¿Qué elemento se tiene que cargar al principio de la aplicación de React?","options":["A. root","B. menu","C. layout","D. button"],"correct":0,"explanation":"La respuesta correcta es la A. root\n\nEl HTML genera un div con id=\"root\" donde React monta la aplicación."},{"q":"¿Qué es jQuery?","options":["A. Es una biblioteca de Javascript con funciones de manipular el DOM.","B. Es un lenguaje de base de datos.","C. Es un elemento del DOM","D. Ninguna de las anteriores."],"correct":0,"explanation":"La respuesta correcta es la A. Es una biblioteca de Javascript con funciones de manipular el DOM.\n\njQuery es una biblioteca de JavaScript con funciones para CSS, efectos, eventos, formularios, DOM y AJAX."},{"q":"¿Qué es localStorage?","options":["A. Cookies","B. Almacenamiento local","C. Un tipo de variable","D. Una ubicación de memoria"],"correct":1,"explanation":"La respuesta correcta es la B. Almacenamiento local\n\nlocalStorage es el almacenamiento local de HTML5. Se usa con setItem() y getItem()."},{"q":"¿Qué es un evento?","options":["A. Un acción concreta que se produce sobre un elemento","B. Un cambio de valor en una variable en un momento dado.","C. Una llamada a una función","D. Un tipo de instrucción en javascript"],"correct":0,"explanation":"La respuesta correcta es la A. Un acción concreta que se produce sobre un elemento\n\nUn evento es cualquier acción que puede ocurrir, como pulsar un botón, modificar un texto o cargar la página."},{"q":"¿Qué hace el método getElementById()?","options":["A. Obtiene un elemento según su identificador","B. Obtiene un elemento según el nombre de su etiqueta","C. Obtiene un elemento según el tipo de clase de estilo que utiliza","D. Ninguno de los anteriores."],"correct":0,"explanation":"La respuesta correcta es la A. Obtiene un elemento según su identificador\n\ngetElementById() obtiene un elemento por su id. Por etiqueta es getElementsByTagName() y por clase getElementsByClassName()."},{"q":"¿Qué hace el objeto history del BOM?","options":["A. Muestra un histórico de cambios sobre la página HTML","B. Permite cargar la página anterior o siguiente","C. Muestra información del navegador","D. Permite manejar la ventana del navegador."],"correct":1,"explanation":"La respuesta correcta es la B. Permite cargar la página anterior o siguiente\n\nhistory permite cargar la página anterior y la siguiente con back() y forward()."},{"q":"¿Qué hace la función alert(\"\");?","options":["A. Crea una alarma del reloj","B. Muestra por el navegador un mensaje en un cuadro emergente.","C. Genera código HTML.","D. Muestra por el navegador la fecha y hora."],"correct":1,"explanation":"La respuesta correcta es la B. Muestra por el navegador un mensaje en un cuadro emergente.\n\nalert() muestra un mensaje en una ventana emergente."},{"q":"¿Qué hace la función load(url) de jQuery?","options":["A. Refresca la página web","B. Carga datos del servidor","C. Construye un objeto http","D. Ninguna de las anteriores."],"correct":1,"explanation":"La respuesta correcta es la B. Carga datos del servidor\n\nload() de jQuery carga datos directamente del servidor."},{"q":"¿Qué objeto tenemos que utilizar en una petición de AJAX?","options":["A. XMLHttpRequest","B. AJAXRequest","C. JSONRequest","D. DOMRequest"],"correct":0,"explanation":"La respuesta correcta es la A. XMLHttpRequest\n\nAJAX utiliza el objeto XMLHttpRequest para el intercambio asíncrono de datos."},{"q":"¿Qué resultado da la siguiente instrucción \"HOLA\".toLowerCase();?","options":["A. hola","B. Hola","C. HOLA","D. HoLa"],"correct":0,"explanation":"La respuesta correcta es la A. hola\n\ntoLowerCase() convierte todo el texto a minúsculas."},{"q":"¿Qué significa la etiqueta <script>?","options":["A. El inicio de instrucciones de javascript","B. Permite crear un enlace a otro fichero html","C. El inicio de un archivo multimedia","D. El inicio de una macro."],"correct":0,"explanation":"La respuesta correcta es la A. El inicio de instrucciones de javascript\n\nLa etiqueta <script> delimita el código JavaScript dentro de un HTML."},{"q":"¿Qué tipo de componentes nos encontramos en React según su uso?","options":["A. Contenedor y Presentación.","B. Stateful, Stateless, Container, Presentational","C. Stateful y Container.","D. No hay tipos de componentes todos son iguales."],"correct":1,"explanation":"La respuesta correcta es la B. Stateful, Stateless, Container, Presentational\n\nSegún su uso hay componentes stateful, stateless, container y presentational."},{"q":"¿Qué tipo es la siguiente línea de código? var contacto = {nombre:\"José\", edad:\"20\"}","options":["A. Es un array unidimensional","B. Es un array multidimensional","C. Es un objeto","D. Es un enumerando"],"correct":2,"explanation":"La respuesta correcta es la C. Es un objeto\n\nLas llaves con pares clave:valor definen un objeto."},{"q":"AJAX es empleado por:","options":["A. JavaScript para la comunicación asíncrona con el servidor.","B. XML como hoja de estilo.","C. HTML para la comunicación entre servidores.","D. W3C para la creación de estándares CSS."],"correct":0,"explanation":"La respuesta correcta es la A. JavaScript para la comunicación asíncrona con el servidor.\n\nAJAX es la forma de JavaScript para la comunicación asíncrona con el servidor."},{"q":"Appendchild() nos permite:","options":["A. Crear nodo tipo Element.","B. Crear nodo tipo Text.","C. Asociar nodos Element y Text.","D. Ninguna de las anteriores."],"correct":2,"explanation":"La respuesta correcta es la C. Asociar nodos Element y Text.\n\nappendChild() asocia nodos Element y Text."},{"q":"Con JavaScript se pueden realizar diferentes funciones como:","options":["A. Modificar el contenido HTML de una web","B. Cambiar atributos de objetos HTML","C. Modificar el estilo de CSS","D. Todas son correctas"],"correct":3,"explanation":"La respuesta correcta es la D. Todas son correctas\n\nJavaScript modifica contenido HTML, atributos y estilos CSS."},{"q":"DOM hace referencia a:","options":["A. Development Of Model.","B. Development Object Model","C. Document Of Model.","D. Document Object Model"],"correct":3,"explanation":"La respuesta correcta es la D. Document Object Model\n\nDOM es Document Object Model."},{"q":"El código de javascript nos lo podemos encontrar","options":["A. En el mismo fichero HTML","B. En ficheros separados","C. La opción A y B son correctas.","D. Ninguna es correcta."],"correct":2,"explanation":"La respuesta correcta es la C. La opción A y B son correctas.\n\nEl código JavaScript puede ir dentro del HTML o en ficheros .js separados."},{"q":"El siguiente código que representa:","options":["A. Un XML.","B. Un JSON.","C. Instrucciones de javascript.","D. Etiquetas HTML."],"correct":1,"explanation":"La respuesta correcta es la B. Un JSON.\n\nPares nombre/valor, objetos entre llaves y arrays entre corchetes: es la sintaxis de JSON.","image":"/img/cliente_json.png"},{"q":"En AJAX, DOM permite:","options":["A. La interacción y manipulación dinámica de la presentación.","B. Crear una presentación basada en estándares.","C. El intercambio y la manipulación de información.","D. Ninguna de las anteriores."],"correct":0,"explanation":"La respuesta correcta es la A. La interacción y manipulación dinámica de la presentación.\n\nEn AJAX el DOM permite la interacción y manipulación dinámica de la presentación."},{"q":"Existen una serie de funciones globales en JavaScript como:","options":["A. setl().","B. cedfer().","C. eval().","D. Ninguna de las anteriores."],"correct":2,"explanation":"La respuesta correcta es la C. eval().\n\neval() es una función global."},{"q":"Indica que tipo de evento no es correcto","options":["A. Mover el ratón","B. Pulsar una tecla","C. Cerrar el navegador","D. Cargar la página web"],"correct":2,"explanation":"La respuesta correcta es la C. Cerrar el navegador\n\nMover el ratón (onmousemove), pulsar una tecla y cargar la página (onload) son eventos. Cerrar el navegador no lo es."},{"q":"Indica si el objeto es un array:","options":["A. isArray().","B. slice().","C. push().","D. shift()."],"correct":0,"explanation":"La respuesta correcta es la A. isArray().\n\nArray.isArray() comprueba si el objeto es un array."},{"q":"JSON es:","options":["A. Una alternativa a XML.","B. Un formato de texto para el intercambio de datos.","C. Un formato de texto de JavaScript.","D. Todas las anteriores son correctas."],"correct":3,"explanation":"La respuesta correcta es la D. Todas las anteriores son correctas.\n\nJSON cumple las tres descripciones."},{"q":"JSX:","options":["A. Crea elementos React mediante el manejo de eventos.","B. No permite la valoración de datos.","C. No posee mensajes de error.","D. Solo la primera y segunda son correctas."],"correct":0,"explanation":"La respuesta correcta es la A. Crea elementos React mediante el manejo de eventos.\n\nJSX crea elementos React mediante el manejo de eventos."},{"q":"Las cookies se definen como:","options":["A. Función que recurre continuamente a ella misma hasta obtener una solución.","B. Elementos que se definen e interactúan en la función.","C. Almacenamiento de información generada por la navegación en una página web cuyas funciones consisten en recordar el acceso a una página web y la evaluación de los hábitos de navegación.","D. Adquisición de la actividad en la web de forma diferente a las cookies."],"correct":2,"explanation":"La respuesta correcta es la C. Almacenamiento de información generada por la navegación en una página web cuyas funciones consisten en recordar el acceso a una página web y la evaluación de los hábitos de navegación.\n\nLas cookies almacenan información generada por la navegación."},{"q":"Las instrucciones de JavaScript terminan en:","options":["A. Comillas","B. Punto y coma","C. Sin nada","D. Coma"],"correct":1,"explanation":"La respuesta correcta es la B. Punto y coma\n\nLas instrucciones terminan en punto y coma."},{"q":"Los comentarios se pueden definir en JavaScript como:","options":["A. //Comentario","B. /*Comentario*/","C. A y B son correctas","D. <!--Comentario-->"],"correct":2,"explanation":"La respuesta correcta es la C. A y B son correctas\n\n// y /* */ son los comentarios de JavaScript."},{"q":"Los identificadores de las variables ¿Cómo deben empezar?","options":["A. Letra","B. Barra baja (_)","C. Símbolo dólar ($)","D. Todas las anteriores son correctas"],"correct":3,"explanation":"La respuesta correcta es la D. Todas las anteriores son correctas\n\nLos identificadores pueden empezar por letra, barra baja o símbolo de dólar."},{"q":"Nodo de cada etiqueta. Pueden tener atributos y otros nodos:","options":["A. Element.","B. Browser.","C. Location.","D. Ninguna de las anteriores."],"correct":0,"explanation":"La respuesta correcta es la A. Element.\n\nElement es el nodo de cada etiqueta."},{"q":"Para eliminar un nodo podemos emplear:","options":["A. Eliminatechild().","B. Ridchild()","C. removechild().","D. Ninguno de los anteriores."],"correct":2,"explanation":"La respuesta correcta es la C. removechild().\n\nremoveChild() elimina un nodo desde su nodo padre."},{"q":"React es para JavaScript:","options":["A. Una librería.","B. Una hoja de estilo.","C. Un programa de compilación.","D. Ninguna de las anteriores."],"correct":0,"explanation":"La respuesta correcta es la A. Una librería.\n\nReact es una librería de JavaScript."},{"q":"Si se quiere obtener solo la hora ¿Qué método emplearías?","options":["A. new Date()","B. new Time()","C. getHours()","D. getHora()"],"correct":2,"explanation":"La respuesta correcta es la C. getHours()\n\ngetHours() extrae la hora de un objeto Date. new Date() da la fecha completa."},{"q":"Un comando para obtener un mensaje en la consola web desde JavaScript es:","options":["A. Console.log()","B. Document.write()","C. Windows.alert()","D. Alert()"],"correct":0,"explanation":"La respuesta correcta es la A. Console.log()\n\nconsole.log() escribe en la consola."},{"q":"Un lenguaje de programación que da dinamismo a la web y se combina con el código HTML es:","options":["A. CSS","B. HTML","C. JavaScript","D. Ninguno"],"correct":2,"explanation":"La respuesta correcta es la C. JavaScript\n\nJavaScript da dinamismo a la web."},{"q":"Un objeto en JavaScript es:","options":["A. Una forma de organización de elementos en JS","B. Un valor que no existe","C. Un código definido por el elemento function","D. Ninguna es correcta"],"correct":0,"explanation":"La respuesta correcta es la A. Una forma de organización de elementos en JS\n\nUn objeto organiza los elementos en atributos y métodos."},{"q":"Una variable en JavaScript se puede definir con la/s etiqueta/s:","options":["A. Var","B. Let","C. Const","D. Todas"],"correct":3,"explanation":"La respuesta correcta es la D. Todas\n\nLas variables se definen con var, let y const."},{"q":"Virtual DOM es un concepto de:","options":["A. JavaScript.","B. React.","C. C++.","D. Ninguna de las anteriores."],"correct":1,"explanation":"La respuesta correcta es la B. React.\n\nEl Virtual DOM es un concepto de React."}] },
        unidad1: { name: "Unidad 1: Selección de arquitecturas y herramientas de programación", questions: [{"q":"Con JavaScript se pueden realizar diferentes funciones como:","options":["A. Modificar el contenido HTML de una web","B. Cambiar atributos de objetos HTML","C. Modificar el estilo de CSS","D. Todas son correctas"],"correct":3,"explanation":"La respuesta correcta es la D. Todas son correctas\n\nJavaScript puede modificar el contenido HTML, cambiar los atributos de los elementos y cambiar su estilo CSS."},{"q":"El comando innerHTML es:","options":["A. Permite leer un dato y asignarlo al contenido para modificar un elemento HTML","B. Genera código HTML de forma directa y añade etiquetas","C. Crea un cuadro emergente en el navegador con texto","D. Genera datos en la consola"],"correct":0,"explanation":"La respuesta correcta es la A. Permite leer un dato y asignarlo al contenido para modificar un elemento HTML\n\ninnerHTML lee y modifica el contenido de un elemento HTML. La B es document.write(), la C es alert() y la D es console.log()."},{"q":"El desarrollo front-end se define como:","options":["A. La creación del diseño visual de la web que requiere del uso de diversos lenguajes de programación y el uso de frameworks","B. Desarrollo de la estructura, scripts y bases de datos, la parte no visible de la web","C. Incluye el diseño y la estructura de la web al completo","D. Requiere del uso de lenguajes de programación como PHP y bases de datos como MySQL"],"correct":0,"explanation":"La respuesta correcta es la A. La creación del diseño visual de la web que requiere del uso de diversos lenguajes de programación y el uso de frameworks\n\nEl front-end es la parte visible de la web (HTML, CSS, JS y frameworks). La B y la D describen el back-end."},{"q":"Es un ejemplo de entorno IDE (Integrated Development Environment):","options":["A. Visual Studio Code","B. Brackets","C. Atom","D. Todas son correctas"],"correct":3,"explanation":"La respuesta correcta es la D. Todas son correctas\n\nVisual Studio Code, Brackets y Atom son entornos de desarrollo integrados."},{"q":"HTML o Hypertext markup language es:","options":["A. El estilo y diseño gráfico de la web","B. Un lenguaje de marcado que define el contenido de una página web","C. Un lenguaje de programación que añade dinamismo a la web","D. Un framework programado con TypeScript"],"correct":1,"explanation":"La respuesta correcta es la B. Un lenguaje de marcado que define el contenido de una página web\n\nHTML es un lenguaje de marcado que define el contenido. La A es CSS y la C es JavaScript."},{"q":"Indica cuáles son las partes fundamentales del desarrollo web:","options":["A. Front-end","B. Back-end","C. Full stack","D. Front-end y back-end"],"correct":3,"explanation":"La respuesta correcta es la D. Front-end y back-end\n\nEl desarrollo web se divide en dos grandes bloques: front-end y back-end."},{"q":"La adaptación de la interfaz visual de la página web a diferentes dispositivos (móviles, tablets y ordenadores) se conoce como:","options":["A. Back-end","B. Front-end","C. Responsive web design o diseño responsivo de la web","D. Design-end"],"correct":2,"explanation":"La respuesta correcta es la C. Responsive web design o diseño responsivo de la web\n\nEl diseño responsivo adapta la página a los distintos dispositivos."},{"q":"Para programar en JavaScript se pueden aplicar frameworks de JavaScript como son:","options":["A. Angular","B. ReactJS","C. Vue.js","D. Todas son correctas"],"correct":3,"explanation":"La respuesta correcta es la D. Todas son correctas\n\nAngular, ReactJS y Vue.js son frameworks de JavaScript."},{"q":"Un comando para obtener un mensaje en la consola web desde JavaScript es:","options":["A. Console.log()","B. Document.write()","C. Windows.alert()","D. Alert()"],"correct":0,"explanation":"La respuesta correcta es la A. Console.log()\n\nconsole.log() escribe el mensaje en la consola. alert() lanza una ventana emergente y document.write() genera HTML."},{"q":"Un lenguaje de programación que da dinamismo a la web y se combina con el código HTML es:","options":["A. CSS","B. HTML","C. JavaScript","D. Ninguno"],"correct":2,"explanation":"La respuesta correcta es la C. JavaScript\n\nJavaScript añade dinamismo a la web y se combina con HTML."}] },
        unidad2: { name: "Unidad 2: Sintaxis del lenguaje JavaScript", questions: [{"q":"Las fechas usan el método:","options":["A. Date() o new Date()","B. Fecha()","C. Hours()","D. Ninguna"],"correct":0,"explanation":"La respuesta correcta es la A. Date() o new Date()\n\nLas fechas se manejan con el objeto Date(), creado con new Date()."},{"q":"Las instrucciones de JavaScript terminan en:","options":["A. Comillas","B. Punto y coma","C. Sin nada","D. Coma"],"correct":1,"explanation":"La respuesta correcta es la B. Punto y coma\n\nLas instrucciones de JavaScript terminan en punto y coma (;)."},{"q":"Los comentarios se pueden definir en JavaScript como:","options":["A. //Comentario","B. /*Comentario*/","C. A y B son correctas","D. <!--Comentario-->"],"correct":2,"explanation":"La respuesta correcta es la C. A y B son correctas\n\n// es de una línea y /* */ de varias. <!-- --> es de HTML."},{"q":"Los datos en JavaScript se clasifican en:","options":["A. String, números, booleanos, arrays y objetos","B. Únicamente cadenas de texto","C. Valor null","D. No hay tipos"],"correct":0,"explanation":"La respuesta correcta es la A. String, números, booleanos, arrays y objetos\n\nLos datos son string, números, booleanos, arrays, objetos y el valor null."},{"q":"Un bucle for que se define como:","options":["A. Ejecución de un bloque de código que se ejecuta un número concreto de veces","B. Ejecución de un bloque de código que se ejecuta mientras se cumple la condición","C. Ejecución de un bloque de código 2 veces","D. Ninguna es correcta"],"correct":0,"explanation":"La respuesta correcta es la A. Ejecución de un bloque de código que se ejecuta un número concreto de veces\n\nEl for repite un número concreto de veces. La B describe el while."},{"q":"Un bucle o loop se define como:","options":["A. Todo código cuya aplicación se repite un número finito o infinito de veces","B. Hay dos tipos de bucles: for y while","C. A y B son correctas","D. Una definición de una condición que ejecuta un código siempre que se cumpla"],"correct":2,"explanation":"La respuesta correcta es la C. A y B son correctas\n\nUn bucle repite código un número finito o infinito de veces, y existen dos tipos: for y while."},{"q":"Un condicional se puede definir con los parámetros:","options":["A. If","B. Else","C. Else if","D. Todas"],"correct":3,"explanation":"La respuesta correcta es la D. Todas\n\nUn condicional se define con if, else, else if y también switch."},{"q":"Un conjunto de elementos organizados entre corchetes [ ] en JavaScript es:","options":["A. Array","B. Objeto","C. String","D. Número"],"correct":0,"explanation":"La respuesta correcta es la A. Array\n\nLos arrays se definen entre corchetes [ ] o con new Array()."},{"q":"Un objeto en JavaScript es:","options":["A. Una forma de organización de elementos en JS","B. Un valor que no existe","C. Un código definido por el elemento function","D. Ninguna es correcta"],"correct":0,"explanation":"La respuesta correcta es la A. Una forma de organización de elementos en JS\n\nUn objeto organiza los elementos en atributos y métodos. Un valor que no existe es null y el código definido con function es una función."},{"q":"Una variable en JavaScript se puede definir con la/s etiqueta/s:","options":["A. Var","B. Let","C. Const","D. Todas"],"correct":3,"explanation":"La respuesta correcta es la D. Todas\n\nLas variables se definen con var, let y const."}] },
        unidad3: { name: "Unidad 3: Utilización de objetos predefinidos del lenguaje", questions: [{"q":"clearInterval() nos permite:","options":["A. Ejecutar setinterval().","B. Parar setinterval().","C. Reiniciar setinterval().","D. Ninguna de las anteriores."],"correct":1,"explanation":"La respuesta correcta es la B. Parar setinterval().\n\nclearInterval() para la ejecución de setInterval()."},{"q":"decodeURIComponent() permite:","options":["A. Codificar números en HTML.","B. Decodificar caracteres especiales en HTML.","C. Decodificar números en HTML.","D. Ninguna de las anteriores."],"correct":1,"explanation":"La respuesta correcta es la B. Decodificar caracteres especiales en HTML.\n\ndecodeURIComponent() decodifica los caracteres especiales que encodeURIComponent() había codificado."},{"q":"Existen una serie de funciones globales en JavaScript como:","options":["A. setl().","B. cedfer().","C. eval().","D. Ninguna de las anteriores."],"correct":2,"explanation":"La respuesta correcta es la C. eval().\n\neval() es una función global, igual que encodeURI() o decodeURI()."},{"q":"Indica si el objeto es un array:","options":["A. isArray().","B. slice().","C. push().","D. shift()."],"correct":0,"explanation":"La respuesta correcta es la A. isArray().\n\nArray.isArray() comprueba si un objeto es un array. slice(), push() y shift() son métodos que operan sobre arrays."},{"q":"JavaScript es relativamente sencillo gracias a:","options":["A. Que no recarga el servidor y el objeto Date().","B. Que emplea hojas de estilo.","C. Al empleo de cookies.","D. Ninguna de las anteriores es correcta."],"correct":0,"explanation":"La respuesta correcta es la A. Que no recarga el servidor y el objeto Date().\n\nTrabajar con el tiempo es sencillo y eficaz gracias a que no recarga el servidor y al objeto Date()."},{"q":"La fecha se muestra en formato:","options":["A. UTP.","B. UTC.","C. DD/MM/YYYY.","D. DD/MM/YY."],"correct":2,"explanation":"La respuesta correcta es la C. DD/MM/YYYY.\n\nLa fecha se muestra en formato DD/MM/YYYY."},{"q":"La recursividad se define como:","options":["A. Función que recurre continuamente a ella misma hasta obtener una solución.","B. Elementos que se definen e interactúan en la función.","C. Almacenamiento de información generada por la navegación en una página web cuyas funciones consisten en recordar el acceso a una página web y la evaluación de los hábitos de navegación.","D. Adquisición de la actividad en la web de forma diferente a las cookies."],"correct":0,"explanation":"La respuesta correcta es la A. Función que recurre continuamente a ella misma hasta obtener una solución.\n\nUna función recursiva se llama a sí misma hasta obtener una solución."},{"q":"Las cookies se definen como:","options":["A. Función que recurre continuamente a ella misma hasta obtener una solución.","B. Elementos que se definen e interactúan en la función.","C. Almacenamiento de información generada por la navegación en una página web cuyas funciones consisten en recordar el acceso a una página web y la evaluación de los hábitos de navegación.","D. Adquisición de la actividad en la web de forma diferente a las cookies."],"correct":2,"explanation":"La respuesta correcta es la C. Almacenamiento de información generada por la navegación en una página web cuyas funciones consisten en recordar el acceso a una página web y la evaluación de los hábitos de navegación.\n\nUna cookie almacena información generada por la navegación en una página web."},{"q":"Las funciones principales de las cookies son:","options":["A. Acceso y hábitos de navegación.","B. Acceso y seguridad.","C. Recopilación de información y seguridad.","D. Acceso y seguridad."],"correct":0,"explanation":"La respuesta correcta es la A. Acceso y hábitos de navegación.\n\nLas cookies sirven para recordar el acceso a una página web y evaluar los hábitos de navegación."},{"q":"Pop() nos permite:","options":["A. Añade un elemento al final del array.","B. Elimina el primer elemento del array.","C. Ordena los elementos del array.","D. Ninguno de los anteriores."],"correct":3,"explanation":"La respuesta correcta es la D. Ninguno de los anteriores.\n\npop() elimina el último elemento del array. La A es push() y la B es shift()."}] },
        unidad4: { name: "Unidad 4: El DOM y el BOM", questions: [{"q":"Appendchild() nos permite:","options":["A. Crear nodo tipo Element.","B. Crear nodo tipo Text.","C. Asociar nodos Element y Text.","D. Ninguna de las anteriores."],"correct":2,"explanation":"La respuesta correcta es la C. Asociar nodos Element y Text.\n\nappendChild() asocia nodos Element y Text. Los nodos se crean con createElement() y createTextNode()."},{"q":"Atributos de las etiquetas asociados a un valor:","options":["A. Attr.","B. Atr.","C. Atri.","D. Attri."],"correct":0,"explanation":"La respuesta correcta es la A. Attr.\n\nEl nodo de atributos del DOM es Attr."},{"q":"DOM hace referencia a","options":["A. Development Of Model.","B. Development Object Model","C. Document Of Model.","D. Document Object Model"],"correct":3,"explanation":"La respuesta correcta es la D. Document Object Model\n\nDOM es Document Object Model."},{"q":"Es un elemento del BOM:","options":["A. Dimensión de la ventana del navegador.","B. Propiedades de la página y la pantalla de usuario.","C. Gestión de cookies.","D. Todas las anteriores son correctas."],"correct":3,"explanation":"La respuesta correcta es la D. Todas las anteriores son correctas.\n\nEl BOM incluye la dimensión de la ventana, la información del navegador, las propiedades de página y pantalla, y la gestión de cookies."},{"q":"Hace referencia al objeto que se representa en el navegador:","options":["A. Bom.","B. Dom.","C. Nodo.","D. CDR."],"correct":0,"explanation":"La respuesta correcta es la A. Bom.\n\nEl BOM (Browser Object Model) hace referencia al objeto que se representa en el navegador."},{"q":"Método para capturar eventos:","options":["A. Document.onclick.","B. Document.funcionclick.","C. Document.inclick.","D. Ninguna de las anteriores."],"correct":0,"explanation":"La respuesta correcta es la A. Document.onclick.\n\ndocument.onclick captura el evento de clic. Existen otros como onfocus, onchange o onload."},{"q":"Nodo de cada etiqueta. Pueden tener atributos y otros nodos:","options":["A. Element.","B. Browser.","C. Location.","D. Ninguna de las anteriores."],"correct":0,"explanation":"La respuesta correcta es la A. Element.\n\nElement es el nodo de cada etiqueta."},{"q":"Objeto navigator permite:","options":["A. Permite manejar un navegador.","B. Permite obtener información sobre el navegador.","C. Eliminar las cookies del navegador.","D. Ninguno de los anteriores."],"correct":1,"explanation":"La respuesta correcta es la B. Permite obtener información sobre el navegador.\n\nEl objeto navigator sirve para obtener información sobre el navegador."},{"q":"Para eliminar un nodo podemos emplear:","options":["A. Eliminatechild().","B. Ridchild()","C. removechild().","D. Ninguno de los anteriores."],"correct":2,"explanation":"La respuesta correcta es la C. removechild().\n\nremoveChild() se invoca desde el nodo padre indicando el nodo que se quiere borrar."},{"q":"resizeTo(x, y), permite:","options":["A. Redimensiona la ventana hasta que aumenta o disminuye su ancho y altura el número de valores definido por x e y. Se puede redimensionar para ampliar (valores positivos) o reducir (valores negativos) su tamaño.","B. redimensiona la ventana hasta que su ancho es igual a x y su alto igual a y. No hay valores negativos.","C. Mueve la ventana hasta la posición indicada.","D. Ninguna de las anteriores."],"correct":1,"explanation":"La respuesta correcta es la B. redimensiona la ventana hasta que su ancho es igual a x y su alto igual a y. No hay valores negativos.\n\nresizeTo() fija el ancho en x y el alto en y. La A describe resizeBy() y la C describe moveTo()."}] },
        unidad5: { name: "Unidad 5: Mecanismos de comunicación asíncrona", questions: [{"q":"AJAX es empleado por:","options":["A. JavaScript para la comunicación asíncrona con el servidor.","B. XML como hoja de estilo.","C. HTML para la comunicación entre servidores.","D. W3C para la creación de estándares CSS."],"correct":0,"explanation":"La respuesta correcta es la A. JavaScript para la comunicación asíncrona con el servidor.\n\nAJAX es la forma de JavaScript para la comunicación asíncrona con el servidor."},{"q":"AJAX son las siglas de:","options":["A. Asynchronous Java and XSLT.","B. Asynchronous JavaScript and XSLT.","C. Asynchronous JavaScript and XML.","D. Ninguna de las anteriores."],"correct":2,"explanation":"La respuesta correcta es la C. Asynchronous JavaScript and XML.\n\nAJAX es Asynchronous JavaScript and XML."},{"q":"AJAX suele acompañarse de:","options":["A. XPath.","B. JQuery.","C. Un archivo XMLH.","D. Ninguna de las anteriores."],"correct":1,"explanation":"La respuesta correcta es la B. JQuery.\n\nEs habitual combinar AJAX con jQuery, que incluye las funciones load(), get() y post()."},{"q":"Característica común entre JSON y XML.","options":["A. Autodescriptivo.","B. Jerárquico.","C. XMLHttpRequest.","D. Todas de las anteriores son correctas."],"correct":3,"explanation":"La respuesta correcta es la D. Todas de las anteriores son correctas.\n\nEl temario lista como similitudes entre JSON y XML ser autodescriptivos, jerárquicos y el uso de XMLHttpRequest."},{"q":"En AJAX, DOM permite:","options":["A. La interacción y manipulación dinámica de la presentación.","B. Crear una presentación basada en estándares.","C. El intercambio y la manipulación de información.","D. Ninguna de las anteriores."],"correct":0,"explanation":"La respuesta correcta es la A. La interacción y manipulación dinámica de la presentación.\n\nEn AJAX el DOM permite la interacción y manipulación dinámica de la presentación."},{"q":"En JQuery $(\"p\"); permite:","options":["A. Permite manejar contenido.","B. Permite obtener información de un contenido.","C. Seleccionar contenido.","D. Añadir contenido."],"correct":2,"explanation":"La respuesta correcta es la C. Seleccionar contenido.\n\n$(\"p\") es un selector de jQuery y selecciona los elementos <p>."},{"q":"Esta función de JQuery permite enviar y cargar datos desde una URL externa de forma asíncrona con AJAX.","options":["A. xampp().","B. send().","C. onready().","D. post()."],"correct":3,"explanation":"La respuesta correcta es la D. post().\n\nLa función post() envía y carga datos desde una URL externa de forma asíncrona."},{"q":"JSON es:","options":["A. Una alternativa a XML.","B. Un formato de texto para el intercambio de datos.","C. Un formato de texto de JavaScript.","D. Todas las anteriores son correctas."],"correct":3,"explanation":"La respuesta correcta es la D. Todas las anteriores son correctas.\n\nJSON es una alternativa a XML y un formato de texto de JavaScript para el intercambio de datos."},{"q":"JSON son las siglas de:","options":["A. Junction set object Note.","B. Jects object Notation.","C. Ejection seat object Note.","D. Ninguna de las anteriores."],"correct":3,"explanation":"La respuesta correcta es la D. Ninguna de las anteriores.\n\nJSON es JavaScript Object Notation. Ninguna de las opciones lo escribe correctamente."},{"q":"XML son las siglas de:","options":["A. Extensible Markup Language","B. Extensible Mark Law.","C. Extensible Mark lawful.","D. Todas las anteriores son incorrectas."],"correct":0,"explanation":"La respuesta correcta es la A. Extensible Markup Language\n\nXML es Extensible Markup Language."}] },
        unidad6: { name: "Unidad 6: ReactJS: un framework de JavaScript", questions: [{"q":"El estado o state es:","options":["A. Una librería de JavaScript.","B. Un formato de texto para el intercambio de datos.","C. Es la información local registrada controlada por el componente exclusivamente, no puede accederse por otros componentes.","D. Todas las anteriores son correctas."],"correct":2,"explanation":"La respuesta correcta es la C. Es la información local registrada controlada por el componente exclusivamente, no puede accederse por otros componentes.\n\nEl state es información local controlada exclusivamente por el componente."},{"q":"JSX son las siglas de:","options":["A. JavaScript Syntacsis eXtension.","B. Java Syntax eXtension","C. JavaScript Syntaxis eXtension","D. Todas las anteriores son incorrectas."],"correct":3,"explanation":"La respuesta correcta es la D. Todas las anteriores son incorrectas.\n\nJSX es JavaScript Syntax eXtension (o JavaScript XML). Todas las opciones tienen errores."},{"q":"JSX:","options":["A. Crea elementos React mediante el manejo de eventos.","B. No permite la valoración de datos.","C. No posee mensajes de error.","D. Solo la primera y segunda son correctas."],"correct":0,"explanation":"La respuesta correcta es la A. Crea elementos React mediante el manejo de eventos.\n\nJSX crea elementos React mediante el manejo de eventos y permite valorar el estado de los componentes."},{"q":"La sintaxis de componentes en React posee normas:","options":["A. Nombre con la primera letra en minúscula.","B. Compilar con el método React.createElement().","C. Etiquetas en mayúscula son etiquetas del DOM.","D. Todas de las anteriores son correctas."],"correct":1,"explanation":"La respuesta correcta es la B. Compilar con el método React.createElement().\n\nLos componentes se compilan con React.createElement(). El nombre empieza en mayúscula y las etiquetas en minúscula son del DOM."},{"q":"Los parámetros que intercambian un componente principal con un componente subordinado son:","options":["A. Props.","B. State.","C. Info.","D. Post."],"correct":0,"explanation":"La respuesta correcta es la A. Props.\n\nLas props son los parámetros que intercambian el componente principal y el subordinado."},{"q":"Los Presentational component son:","options":["A. Componentes que contiene un estado.","B. Componente que no contienen estado.","C. Componentes que se encargan de que la aplicación funcione.","D. Ninguna de las anteriores."],"correct":3,"explanation":"La respuesta correcta es la D. Ninguna de las anteriores.\n\nLos presentational component son los componentes visuales. Ninguna de las opciones lo describe tal cual."},{"q":"React es para JavaScript:","options":["A. Una librería.","B. Una hoja de estilo.","C. Un programa de compilación.","D. Ninguna de las anteriores."],"correct":0,"explanation":"La respuesta correcta es la A. Una librería.\n\nReact es una librería de JavaScript para construir interfaces de usuario."},{"q":"React nos permite:","options":["A. Crear aplicaciones.","B. Depurar código.","C. Ejecutar diagnósticos en nuestro equipo.","D. Ninguna de las anteriores."],"correct":0,"explanation":"La respuesta correcta es la A. Crear aplicaciones.\n\nReact permite crear aplicaciones web con una arquitectura de componentes."},{"q":"Un componente React es un elemento de software visual:","options":["A. Esta afirmación es cierta.","B. Esta afirmación es falsa.","C. Esta afirmación es falsa, pues posee su propia lógica de uso.","D. Esta afirmación es falsa, solo será verdadera si se combina React Native."],"correct":0,"explanation":"La respuesta correcta es la A. Esta afirmación es cierta.\n\nUn componente React es un elemento de software visual con propiedades y su propia lógica de uso."},{"q":"Virtual DOM es un concepto de:","options":["A. JavaScript.","B. React.","C. C++.","D. Ninguna de las anteriores."],"correct":1,"explanation":"La respuesta correcta es la B. React.\n\nEl Virtual DOM es un concepto de React."}] }
      }
    }
  };

  const handleAnswerSelect = (questionIndex, optionIndex) => {
    if (showExplanation) return;
    
    setAnswers({
      ...answers,
      [questionIndex]: optionIndex
    });
  };

  const checkAnswer = () => {
    if (answers[currentQuestion] === undefined) {
      alert("Por favor, selecciona una respuesta");
      return;
    }
    setShowExplanation(true);
  };

  const nextQuestion = () => {
    const exams = subjects[selectedSubject].exams;
    const exam = exams[selectedExam];
    if (currentQuestion < exam.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setShowExplanation(false);
    }
  };

  const previousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setShowExplanation(Object.keys(answers).includes(String(currentQuestion - 1)));
    }
  };

  const handleSubmit = () => {
    const exams = subjects[selectedSubject].exams;
    const exam = exams[selectedExam];
    let correctCount = 0;

    exam.questions.forEach((q, i) => {
      if (answers[i] === q.correct) correctCount++;
    });

    setScore(correctCount);
    setShowResults(true);
  };

  const resetExam = () => {
    setAnswers({});
    setShowResults(false);
    setShowExplanation(false);
    setScore(0);
    setCurrentQuestion(0);
  };

  const selectExam = (examKey) => {
    setSelectedExam(examKey);
    resetExam();
  };

  const selectSubject = (subjectKey) => {
    setSelectedSubject(subjectKey);
    setSelectedExam(null);
    resetExam();
  };

  const backToSubjects = () => {
    setSelectedSubject(null);
    setSelectedExam(null);
    resetExam();
  };

  const backToExams = () => {
    setSelectedExam(null);
    resetExam();
  };

  // Pantalla de selección de asignatura
  if (!selectedSubject) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <BookOpen className="w-20 h-20 mx-auto mb-6 text-indigo-600" />
            <h1 className="text-5xl font-bold text-gray-800 mb-4">
              Exámenes
            </h1>
            <p className="text-xl text-gray-600">Selecciona una asignatura para comenzar</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Object.entries(subjects).map(([key, subject]) => (
              <button
                key={key}
                onClick={() => selectSubject(key)}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all hover:scale-105 text-left border-2 border-transparent hover:border-indigo-400 group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="bg-indigo-100 p-3 rounded-lg group-hover:bg-indigo-200 transition-colors">
                    <BookOpen className="w-8 h-8 text-indigo-600" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                  {subject.name}
                </h3>
                <p className="text-gray-600 mb-4">{subject.description}</p>
                <div className="flex items-center text-indigo-600 font-semibold group-hover:translate-x-2 transition-transform">
                  Acceder <ChevronRight className="ml-2 w-5 h-5" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Pantalla de selección de examen
  if (!selectedExam) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex justify-between items-center mb-6">
              <button
                onClick={backToSubjects}
                className="text-white/90 hover:text-white font-semibold flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-lg transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
                Volver
              </button>
            </div>
            <BookOpen className="w-20 h-20 mx-auto mb-6 text-indigo-600" />
            <h1 className="text-5xl font-bold text-gray-800 mb-4">
              {subjects[selectedSubject].name}
            </h1>
            <p className="text-xl text-gray-600">
              Elige un test para comenzar
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Object.entries(subjects[selectedSubject].exams).map(([key, exam]) => (
              <button
                key={key}
                onClick={() => selectExam(key)}
                disabled={exam.questions.length === 0}
                className="disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all hover:scale-105 text-left border-2 border-transparent hover:border-indigo-400 group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="bg-indigo-100 p-3 rounded-lg group-hover:bg-indigo-200 transition-colors">
                    <BookOpen className="w-8 h-8 text-indigo-600" />
                  </div>
                  <span className="text-sm font-semibold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
                    {exam.questions.length} preguntas
                  </span>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  {exam.name}
                </h3>
                <div className="flex items-center text-indigo-600 font-semibold group-hover:translate-x-2 transition-transform">
                  {exam.questions.length ? "Comenzar test" : "Próximamente"} <ChevronRight className="ml-2 w-5 h-5" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Pantalla de examen (preguntas)
  const exams = subjects[selectedSubject].exams;
  const exam = exams[selectedExam];
  const currentQ = exam.questions[currentQuestion];
  const isAnswered = answers[currentQuestion] !== undefined;
  const isCorrect = isAnswered && answers[currentQuestion] === currentQ.correct;
  const allQuestionsAnswered = Object.keys(answers).length === exam.questions.length;

  if (showResults) {
    const percentage = ((score / exam.questions.length) * 100).toFixed(1);
    const passed = percentage >= 50;

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl shadow-2xl p-12">
            <div className="text-center mb-10">
              <div className={`inline-block p-6 rounded-full mb-6 ${passed ? 'bg-green-100' : 'bg-orange-100'}`}>
                <Award className={`w-24 h-24 ${passed ? "text-green-500" : "text-orange-500"}`} />
              </div>
              <h2 className="text-4xl font-bold text-gray-800 mb-4">
                {passed ? "¡Excelente trabajo!" : "Sigue practicando"}
              </h2>
              <p className={`text-7xl font-bold mb-6 ${passed ? 'text-green-500' : 'text-orange-500'}`}>
                {percentage}%
              </p>
              <p className="text-2xl text-gray-600 mb-2">
                {score} de {exam.questions.length} respuestas correctas
              </p>
              <p className="text-gray-500">
                {passed ? "¡Has aprobado el test!" : "Necesitas al menos 50% para aprobar"}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="bg-green-50 p-6 rounded-xl text-center">
                <Check className="w-8 h-8 text-green-600 mx-auto mb-2" />
                <p className="text-3xl font-bold text-green-600 mb-1">{score}</p>
                <p className="text-sm text-gray-600">Correctas</p>
              </div>
              <div className="bg-red-50 p-6 rounded-xl text-center">
                <X className="w-8 h-8 text-red-600 mx-auto mb-2" />
                <p className="text-3xl font-bold text-red-600 mb-1">
                  {exam.questions.length - score}
                </p>
                <p className="text-sm text-gray-600">Incorrectas</p>
              </div>
              <div className="bg-indigo-50 p-6 rounded-xl text-center">
                <BookOpen className="w-8 h-8 text-indigo-600 mx-auto mb-2" />
                <p className="text-3xl font-bold text-indigo-600 mb-1">
                  {exam.questions.length}
                </p>
                <p className="text-sm text-gray-600">Total</p>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={resetExam}
                className="flex-1 bg-indigo-600 text-white py-4 px-6 rounded-xl hover:bg-indigo-700 transition-colors font-semibold flex items-center justify-center gap-3 shadow-lg hover:shadow-xl"
              >
                <RotateCcw className="w-5 h-5" />
                Reintentar examen
              </button>
              <button
                onClick={() => setSelectedExam(null)}
                className="flex-1 bg-gray-600 text-white py-4 px-6 rounded-xl hover:bg-gray-700 transition-colors font-semibold shadow-lg hover:shadow-xl"
              >
                Elegir otro examen
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6">
      <div className="max-w-5xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-8 text-white">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-3xl font-bold">{exam.name}</h2>
              <button
                onClick={() => setSelectedExam(null)}
                className="text-white/90 hover:text-white font-semibold flex items-center gap-2 bg-white/10 px-4 py-2 rounded-lg hover:bg-white/20 transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
                Volver
              </button>
            </div>
            
            <div className="flex justify-between items-center text-sm mb-3">
              <span className="bg-white/20 px-4 py-2 rounded-lg">
                Pregunta {currentQuestion + 1} de {exam.questions.length}
              </span>
              <span className="bg-white/20 px-4 py-2 rounded-lg">
                {Object.keys(answers).length} respondidas
              </span>
            </div>
            
            <div className="w-full bg-white/20 rounded-full h-3">
              <div
                className="bg-white h-3 rounded-full transition-all duration-500 shadow-lg"
                style={{
                  width: `${((currentQuestion + 1) / exam.questions.length) * 100}%`
                }}
              />
            </div>
          </div>

          {/* Question Content */}
          <div className="p-10">
            <h3 className="text-2xl font-bold text-gray-800 mb-8 leading-relaxed">
              {currentQ.q}
            </h3>
            
            {currentQ.image && (
              <div className="mb-8 flex justify-center">
                <img 
                  src={currentQ.image} 
                  alt="Código de ejemplo" 
                  className="max-w-full h-auto rounded-lg shadow-lg border-2 border-gray-200"
                />
              </div>
            )}
            
            <div className="space-y-4 mb-8">
              {currentQ.options.map((option, i) => {
                const isSelected = answers[currentQuestion] === i;
                const isCorrectOption = i === currentQ.correct;
                const showCorrect = showExplanation && isCorrectOption;
                const showIncorrect = showExplanation && isSelected && !isCorrectOption;

                return (
                  <button
                    key={i}
                    onClick={() => handleAnswerSelect(currentQuestion, i)}
                    disabled={showExplanation}
                    className={`w-full text-left p-6 rounded-xl border-2 transition-all ${
                      showCorrect
                        ? "border-green-500 bg-green-50 shadow-lg"
                        : showIncorrect
                        ? "border-red-500 bg-red-50 shadow-lg"
                        : isSelected
                        ? "border-indigo-600 bg-indigo-50 shadow-md scale-105"
                        : "border-gray-200 hover:border-indigo-300 hover:bg-gray-50 hover:shadow-md"
                    } ${showExplanation ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className={`flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-full font-bold text-lg ${
                          showCorrect
                            ? "bg-green-500 text-white"
                            : showIncorrect
                            ? "bg-red-500 text-white"
                            : isSelected
                            ? "bg-indigo-600 text-white"
                            : "bg-gray-200 text-gray-700"
                        }`}
                      >
                        {String.fromCharCode(65 + i)}
                      </span>
                      <span className={`flex-1 text-lg ${isSelected && !showExplanation ? 'font-semibold' : ''}`}>
                        {option}
                      </span>
                      {showCorrect && (
                        <Check className="w-6 h-6 text-green-600 flex-shrink-0" />
                      )}
                      {showIncorrect && (
                        <X className="w-6 h-6 text-red-600 flex-shrink-0" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Explanation */}
            {showExplanation && (
              <div className={`p-6 rounded-xl border-l-4 mb-8 ${
                isCorrect 
                  ? 'bg-green-50 border-green-500' 
                  : 'bg-orange-50 border-orange-500'
              }`}>
                <div className="flex items-start gap-3 mb-3">
                  {isCorrect ? (
                    <Check className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  ) : (
                    <X className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
                  )}
                  <div>
                    <h4 className={`text-lg font-bold mb-2 ${
                      isCorrect ? 'text-green-800' : 'text-orange-800'
                    }`}>
                      {isCorrect ? '¡Correcto!' : 'Respuesta incorrecta'}
                    </h4>
                    <p className="text-gray-700 leading-relaxed">
                      <strong>Respuesta correcta:</strong> {String.fromCharCode(65 + currentQ.correct)}) {currentQ.options[currentQ.correct]}
                    </p>
                  </div>
                </div>
                <div className="ml-9 mt-4 p-4 bg-white rounded-lg">
                  <p className="text-gray-700 leading-relaxed">
                    <strong className="text-indigo-600">📖 Explicación:</strong> {currentQ.explanation}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className="bg-gray-50 p-8 flex justify-between items-center border-t-2 border-gray-100">
            <button
              onClick={previousQuestion}
              disabled={currentQuestion === 0}
              className="bg-gray-600 text-white py-3 px-8 rounded-xl hover:bg-gray-700 transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 shadow-md hover:shadow-lg"
            >
              <ChevronLeft className="w-5 h-5" />
              Anterior
            </button>

            <div className="flex gap-4">
              {!showExplanation && isAnswered && (
                <button
                  onClick={checkAnswer}
                  className="bg-green-600 text-white py-3 px-8 rounded-xl hover:bg-green-700 transition-colors font-semibold flex items-center gap-2 shadow-md hover:shadow-lg"
                >
                  <Check className="w-5 h-5" />
                  Comprobar
                </button>
              )}

              {showExplanation && currentQuestion < exam.questions.length - 1 && (
                <button
                  onClick={nextQuestion}
                  className="bg-indigo-600 text-white py-3 px-8 rounded-xl hover:bg-indigo-700 transition-colors font-semibold flex items-center gap-2 shadow-md hover:shadow-lg"
                >
                  Siguiente
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}

              {showExplanation && currentQuestion === exam.questions.length - 1 && allQuestionsAnswered && (
                <button
                  onClick={handleSubmit}
                  className="bg-purple-600 text-white py-3 px-8 rounded-xl hover:bg-purple-700 transition-colors font-semibold flex items-center gap-2 shadow-md hover:shadow-lg"
                >
                  <Award className="w-5 h-5" />
                  Ver Resultados
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExamTestApp;
