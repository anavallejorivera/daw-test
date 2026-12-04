import React, { useState, useEffect } from "react";
import { Check, X, RotateCcw, BookOpen, Award, ChevronLeft, ChevronRight } from "lucide-react";
import { entornoServidorExams } from "./data/entornoServidor";
import { inglesExams } from "./data/ingles";
import { ampliacionEmpresasExams } from "./data/ampliacionEmpresas";
import { programacionExams } from "./data/programacion";
import { disenoInterfacesExams } from "./data/disenoInterfaces";
import { despliegueExams } from "./data/despliegue";
import { entornoClienteExams } from "./data/entornoCliente";

// ---- Progreso guardado en el dispositivo (localStorage) ----
const STORAGE_KEY = "tests-daw-progreso-v1";
const EMPTY_PROGRESS = { results: {}, failed: {}, shuffle: false };
const loadProgress = () => {
  try {
    return { ...EMPTY_PROGRESS, ...(JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}) };
  } catch {
    return { ...EMPTY_PROGRESS };
  }
};
const shuffleArray = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const RANDOM_TEST_SIZE = 20;

const ExamTestApp = () => {
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [selectedExam, setSelectedExam] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [activeExam, setActiveExam] = useState(null); // test en curso (puede ser aleatorio o de falladas)
  const [progress, setProgress] = useState(loadProgress);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      /* sin almacenamiento disponible: la app sigue funcionando */
    }
  }, [progress]);

  const subjects = {
    ingles: {
      name: "Inglés",
      description: "Tests de gramática y vocabulario en inglés",
      exams: inglesExams
    },
    asignatura2: {
      name: "Ampliación y planificación de empresas",
      description: "Tests de Ampliación y planificación de empresas",
      exams: ampliacionEmpresasExams
    },
    asignatura3: {
      name: "Programación",
      description: "Tests de Programación - 15 Unidades",
      exams: programacionExams
    },
    asignatura4: {
      name: "Desarrollo web en entorno servidor",
      description: "Tests de PHP, AJAX, ORM y Symfony",
      exams: entornoServidorExams
    },
    asignatura5: {
      name: "Diseño de interfaces web",
      description: "Tests de HTML, CSS, accesibilidad y usabilidad",
      exams: disenoInterfacesExams
    },
    asignatura6: {
      name: "Despliegue de aplicaciones web",
      description: "Tests de servidores web, FTP y control de versiones",
      exams: despliegueExams
    },
    asignatura7: {
      name: "Desarrollo web en entorno cliente",
      description: "Tests de JavaScript, DOM, AJAX y React",
      exams: entornoClienteExams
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
    if (currentQuestion < activeExam.questions.length - 1) {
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
    const exam = activeExam;
    let correctCount = 0;

    exam.questions.forEach((q, i) => {
      if (answers[i] === q.correct) correctCount++;
    });

    // Guardar resultado y preguntas falladas
    setProgress((prev) => {
      const failedSet = new Set(prev.failed[selectedSubject] || []);
      exam.questions.forEach((q, i) => {
        if (answers[i] === q.correct) failedSet.delete(q.q);
        else failedSet.add(q.q);
      });
      const results = { ...prev.results };
      if (!exam.id.startsWith("__")) {
        const key = selectedSubject + "/" + exam.id;
        const pct = Math.round((correctCount / exam.questions.length) * 100);
        const old = results[key] || { best: 0, attempts: 0 };
        results[key] = { best: Math.max(old.best, pct), last: pct, attempts: old.attempts + 1, date: Date.now() };
      }
      return { ...prev, results, failed: { ...prev.failed, [selectedSubject]: [...failedSet] } };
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

  const beginRun = (id, name, questions) => {
    setActiveExam({ id, name, questions });
    setSelectedExam(id);
    resetExam();
  };

  const selectExam = (examKey) => {
    const exam = subjects[selectedSubject].exams[examKey];
    beginRun(examKey, exam.name, progress.shuffle ? shuffleArray(exam.questions) : exam.questions);
  };

  // Todas las preguntas de la asignatura (sin repetir), útil para test aleatorio y falladas
  const subjectPool = () => {
    const seen = new Map();
    Object.values(subjects[selectedSubject].exams).forEach((e) =>
      e.questions.forEach((q) => { if (!seen.has(q.q)) seen.set(q.q, q); })
    );
    return [...seen.values()];
  };

  const startRandom = () => {
    const picked = shuffleArray(subjectPool()).slice(0, RANDOM_TEST_SIZE);
    beginRun("__aleatorio", "Test aleatorio", picked);
  };

  const failedQuestions = () => {
    const failed = new Set(progress.failed[selectedSubject] || []);
    return subjectPool().filter((q) => failed.has(q.q));
  };

  const startFailed = () => {
    const qs = failedQuestions();
    if (qs.length) beginRun("__falladas", "Repaso de falladas", progress.shuffle ? shuffleArray(qs) : qs);
  };

  const restart = () => {
    const id = activeExam.id;
    if (id === "__aleatorio") startRandom();
    else if (id === "__falladas") startFailed();
    else selectExam(id);
  };

  const clearSubjectProgress = () => {
    if (!window.confirm("¿Borrar resultados y falladas de esta asignatura?")) return;
    setProgress((prev) => {
      const results = Object.fromEntries(
        Object.entries(prev.results).filter(([k]) => !k.startsWith(selectedSubject + "/"))
      );
      const failed = { ...prev.failed };
      delete failed[selectedSubject];
      return { ...prev, results, failed };
    });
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

  // Asignaturas agrupadas por bloque (el más reciente primero)
  const blocks = [
    { name: "Bloque 3", keys: ["asignatura4", "asignatura5", "asignatura6", "asignatura7"] },
    { name: "Bloque 2", keys: ["ingles", "asignatura2", "asignatura3"] }
  ];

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

          {blocks.map((block) => (
          <section key={block.name} className="mb-12">
          <h2 className="text-3xl font-bold text-indigo-700 mb-6 border-b-2 border-indigo-200 pb-2">{block.name}</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {block.keys.filter((key) => subjects[key]).map((key) => { const subject = subjects[key]; return (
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
            ); })}
          </div>
          </section>
          ))}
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

          <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 flex flex-wrap items-center gap-4">
            <button
              onClick={startRandom}
              disabled={subjectPool().length === 0}
              className="bg-indigo-600 text-white py-3 px-6 rounded-xl hover:bg-indigo-700 transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Test aleatorio ({Math.min(RANDOM_TEST_SIZE, subjectPool().length)} preguntas)
            </button>
            <button
              onClick={startFailed}
              disabled={failedQuestions().length === 0}
              className="bg-orange-500 text-white py-3 px-6 rounded-xl hover:bg-orange-600 transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Repasar falladas ({failedQuestions().length})
            </button>
            <label className="flex items-center gap-2 text-gray-700 font-medium cursor-pointer">
              <input
                type="checkbox"
                className="w-5 h-5"
                checked={progress.shuffle}
                onChange={(e) => setProgress((p) => ({ ...p, shuffle: e.target.checked }))}
              />
              Mezclar el orden de las preguntas
            </label>
            <button
              onClick={clearSubjectProgress}
              className="ml-auto text-sm text-gray-500 underline hover:text-red-600"
            >
              Borrar progreso
            </button>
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
                {progress.results[selectedSubject + "/" + key] && (
                  <p className="text-sm text-gray-500 mb-3">
                    Mejor nota: <span className="font-semibold text-green-600">{progress.results[selectedSubject + "/" + key].best}%</span>
                    {" · "}Último: {progress.results[selectedSubject + "/" + key].last}%
                    {" · "}{progress.results[selectedSubject + "/" + key].attempts} {progress.results[selectedSubject + "/" + key].attempts === 1 ? "intento" : "intentos"}
                  </p>
                )}
                {exam.questions.some((q) => q.unverified) && (
                  <p className="text-xs font-semibold text-amber-700 mb-3">
                    ⚠ {exam.questions.filter((q) => q.unverified).length} con respuesta sin verificar
                  </p>
                )}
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
  const exam = activeExam;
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
              <p className="text-gray-600 mb-2">
                Nota con penalización (−0,33 por fallo):{" "}
                <span className="font-bold text-gray-800">
                  {Math.max(0, ((score - (exam.questions.length - score) * 0.33) / exam.questions.length) * 10).toFixed(2).replace(".", ",")} / 10
                </span>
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
                onClick={restart}
                className="flex-1 bg-indigo-600 text-white py-4 px-6 rounded-xl hover:bg-indigo-700 transition-colors font-semibold flex items-center justify-center gap-3 shadow-lg hover:shadow-xl"
              >
                <RotateCcw className="w-5 h-5" />
                Reintentar examen
              </button>
              {exam.questions.some((q, i) => answers[i] !== q.correct) && (
                <button
                  onClick={() => {
                    const wrong = exam.questions.filter((q, i) => answers[i] !== q.correct);
                    beginRun("__falladas", "Repaso de falladas", wrong);
                  }}
                  className="flex-1 bg-orange-500 text-white py-4 px-6 rounded-xl hover:bg-orange-600 transition-colors font-semibold shadow-lg hover:shadow-xl"
                >
                  Repasar solo las falladas
                </button>
              )}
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
            {currentQ.unverified && (
              <p className="inline-block mb-4 text-sm font-semibold bg-amber-100 text-amber-800 px-3 py-1 rounded-full">
                ⚠ Respuesta sin verificar
              </p>
            )}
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
