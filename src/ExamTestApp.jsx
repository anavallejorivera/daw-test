import React, { useState, useEffect } from "react";
import { Check, X, RotateCcw, Shuffle, AlertTriangle, Flag, ChevronLeft, ChevronRight } from "lucide-react";
import { Pictogram, glyphFor } from "./ui/art";
import { LINES } from "./ui/lines";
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

  const lineNumber = (key) => {
    const block = blocks.find((b) => b.keys.includes(key));
    return block ? block.keys.indexOf(key) + 1 : "";
  };

  // Tests de una asignatura en orden de recorrido: unidades, extras y, al final, la semestral
  const orderedExams = (key) => {
    const entries = Object.entries(subjects[key].exams);
    const units = entries.filter(([k]) => k !== "semestral" && !/^extras/.test(k));
    const extras = entries.filter(([k]) => /^extras/.test(k));
    const semestral = entries.filter(([k]) => k === "semestral");
    return [...units, ...extras, ...semestral].map(([k, exam]) => {
      const kind = k === "semestral" ? "terminus" : /^extras/.test(k) ? "extra" : "unit";
      const m = exam.name.match(/^Unidad (\d+)/);
      return { key: k, exam, kind, num: m ? m[1] : null };
    });
  };

  const statusOf = (subjectKey, examKey) => {
    const r = progress.results[subjectKey + "/" + examKey];
    if (!r) return "none";
    return r.best >= 50 ? "pass" : "try";
  };

  const subjectSummary = (key) => {
    const list = orderedExams(key).filter((e) => e.exam.questions.length > 0);
    const passed = list.filter((e) => statusOf(key, e.key) === "pass").length;
    return { total: list.length, passed };
  };

  const lineVars = (key) => ({
    "--lc": LINES[key].c,
    "--lcd": LINES[key].d,
    "--lon": LINES[key].on
  });

  const stripPrefix = (name) => name.replace(/^Unidad \d+:\s*/, "");

  // ---------- Portada: la red ----------
  if (!selectedSubject) {
    const all = Object.keys(subjects).map(subjectSummary);
    const totalAll = all.reduce((a, s) => a + s.total, 0);
    const passedAll = all.reduce((a, s) => a + s.passed, 0);

    return (
      <main className="app">
        <header className="topbar">
          <span className="wordmark">
            <span className="mark">T</span>Tests DAW
          </span>
        </header>

        <section className="intro">
          <h1>Elige tu línea</h1>
          <p>
            Cada asignatura es una línea y cada test, una estación. Supera el 50 % para dejarla
            recorrida.{" "}
            <b className="tnum">
              {passedAll} de {totalAll}
            </b>{" "}
            estaciones recorridas.
          </p>
        </section>

        {blocks.map((block) => (
          <section key={block.name} className="network">
            <div className="network-head">
              <h2>{block.name}</h2>
              <div className="bars" aria-hidden="true">
                {block.keys.map((k) => (
                  <i key={k} className="ls" style={lineVars(k)} />
                ))}
              </div>
            </div>

            <div className="line-grid">
              {block.keys
                .filter((key) => subjects[key])
                .map((key) => {
                  const subject = subjects[key];
                  const list = orderedExams(key);
                  const { total, passed } = subjectSummary(key);
                  return (
                    <button
                      key={key}
                      onClick={() => selectSubject(key)}
                      className="linecard ls"
                      style={lineVars(key)}
                    >
                      <span className="lc-head">
                        <span className="roundel">{lineNumber(key)}</span>
                        <h3>{subject.name}</h3>
                        <Pictogram glyph={glyphFor(key, subject.name)} size={44} />
                      </span>
                      <span className="lc-body">
                        <p>{subject.description}</p>
                        <span className="route" aria-hidden="true">
                          {list.map((e) => (
                            <i key={e.key} className={`dot ${statusOf(key, e.key)}`} />
                          ))}
                        </span>
                        <span className="lc-meta tnum">
                          {passed} de {total} estaciones <span>recorridas</span>
                        </span>
                      </span>
                    </button>
                  );
                })}
            </div>
          </section>
        ))}
      </main>
    );
  }

  // ---------- Línea: estaciones de la asignatura ----------
  if (!selectedExam) {
    const subject = subjects[selectedSubject];
    const list = orderedExams(selectedSubject);
    const { total, passed } = subjectSummary(selectedSubject);
    const poolSize = subjectPool().length;
    const failedCount = failedQuestions().length;

    return (
      <main className="app ls" style={lineVars(selectedSubject)}>
        <header className="topbar">
          <button className="btn ghost" onClick={backToSubjects}>
            <ChevronLeft /> Líneas
          </button>
        </header>

        <section className="linehead">
          <span className="roundel">{lineNumber(selectedSubject)}</span>
          <div>
            <h1>{subject.name}</h1>
            <p className="tnum">
              {passed} de {total} estaciones recorridas
            </p>
          </div>
          <span className="hero-art">
            <Pictogram glyph={glyphFor(selectedSubject, subject.name)} size={84} />
          </span>
        </section>

        <div className="tools">
          <button className="btn primary" onClick={startRandom} disabled={poolSize === 0}>
            <Shuffle /> Test aleatorio · {Math.min(RANDOM_TEST_SIZE, poolSize)}
          </button>
          <button className="btn" onClick={startFailed} disabled={failedCount === 0}>
            <RotateCcw /> Repasar falladas · {failedCount}
          </button>
          <label className="switch">
            <input
              type="checkbox"
              checked={progress.shuffle}
              onChange={(e) => setProgress((p) => ({ ...p, shuffle: e.target.checked }))}
            />
            <span className="track" />
            Mezclar preguntas
          </label>
          <button className="linkbtn" onClick={clearSubjectProgress}>
            Borrar progreso
          </button>
        </div>

        <ol className="rail">
          {list.map((e, idx) => {
            const st = statusOf(selectedSubject, e.key);
            const r = progress.results[selectedSubject + "/" + e.key];
            const n = e.exam.questions.length;
            const unverified = e.exam.questions.filter((q) => q.unverified).length;
            const title = e.kind === "unit" ? stripPrefix(e.exam.name) : e.exam.name;
            return (
              <li
                key={e.key}
                className={`stn ${st} ${e.kind === "terminus" ? "terminus" : ""}`}
                style={{ "--i": Math.min(idx, 14) }}
              >
                <span className="stn-dot" aria-hidden="true">
                  {st === "pass" ? (
                    <Check />
                  ) : e.kind === "terminus" ? (
                    <Flag />
                  ) : e.kind === "extra" ? (
                    "+"
                  ) : (
                    e.num || idx + 1
                  )}
                </span>
                <button className="stn-card" onClick={() => selectExam(e.key)} disabled={n === 0}>
                  <span className="art">
                    <Pictogram glyph={glyphFor(selectedSubject, e.exam.name)} size={46} />
                  </span>
                  <span className="txt">
                    <h3>{title}</h3>
                    <span className="meta tnum">
                      {n === 0 ? (
                        "Próximamente"
                      ) : (
                        <>
                          {n} preguntas
                          {r ? (
                            <>
                              {" · "}Mejor <b>{r.best}%</b>
                              {" · "}
                              {r.attempts} {r.attempts === 1 ? "intento" : "intentos"}
                            </>
                          ) : (
                            " · Sin intentos"
                          )}
                          {e.kind === "terminus" && " · Fin de línea"}
                        </>
                      )}
                    </span>
                    {unverified > 0 && (
                      <span className="warn">
                        <AlertTriangle /> {unverified} sin verificar
                      </span>
                    )}
                  </span>
                  <ChevronRight className="chev" aria-hidden="true" />
                </button>
              </li>
            );
          })}
        </ol>
      </main>
    );
  }

  // ---------- Test en curso ----------
  const exam = activeExam;
  const currentQ = exam.questions[currentQuestion];
  const isAnswered = answers[currentQuestion] !== undefined;
  const isCorrect = isAnswered && answers[currentQuestion] === currentQ.correct;
  const allQuestionsAnswered = Object.keys(answers).length === exam.questions.length;
  const letterOf = (i) => String.fromCharCode(65 + i);
  const cleanOption = (text) => text.replace(/^[A-H]\.\s*/, "");

  if (showResults) {
    const n = exam.questions.length;
    const percentage = Math.round((score / n) * 100);
    const passed = percentage >= 50;
    const penalised = Math.max(0, ((score - (n - score) * 0.33) / n) * 10);
    const hasWrong = exam.questions.some((q, i) => answers[i] !== q.correct);

    return (
      <main className="app ls" style={lineVars(selectedSubject)}>
        <header className="topbar">
          <button className="btn ghost" onClick={() => setSelectedExam(null)}>
            <ChevronLeft /> Estaciones
          </button>
        </header>

        <section className="endline">
          <p className="sub" style={{ margin: "0 0 12px" }}>
            <b>{exam.name}</b>
          </p>
          <span className={`verdict ${passed ? "pass" : "fail"}`}>
            {passed ? <Check /> : <RotateCcw />}
            {passed ? "Estación superada" : "Sigue practicando"}
          </span>
          <p className="big tnum">{percentage}%</p>
          <p className="sub tnum">
            <b>
              {score} de {n}
            </b>{" "}
            correctas. Nota con penalización (−0,33 por fallo):{" "}
            <b>{penalised.toFixed(2).replace(".", ",")} / 10</b>
          </p>
          {!passed && <p className="sub">Necesitas al menos un 50 % para dejar la estación recorrida.</p>}

          <div className="res-dots" aria-label="Resultado pregunta a pregunta">
            {exam.questions.map((q, i) =>
              answers[i] === q.correct ? (
                <span key={i} className="y" title={`Pregunta ${i + 1}: correcta`}>
                  <Check />
                </span>
              ) : (
                <span key={i} className="n" title={`Pregunta ${i + 1}: fallada`}>
                  <X />
                </span>
              )
            )}
          </div>

          <div className="actions">
            <button className="btn primary" onClick={restart}>
              <RotateCcw /> Reintentar
            </button>
            {hasWrong && (
              <button
                className="btn"
                onClick={() => {
                  const wrong = exam.questions.filter((q, i) => answers[i] !== q.correct);
                  beginRun("__falladas", "Repaso de falladas", wrong);
                }}
              >
                Repasar solo las falladas
              </button>
            )}
            <button className="btn" onClick={() => setSelectedExam(null)}>
              Elegir otra estación
            </button>
          </div>
        </section>
      </main>
    );
  }

  const isLast = currentQuestion === exam.questions.length - 1;

  return (
    <main className="app ls has-dock" style={lineVars(selectedSubject)}>
      <div className="qtop">
        <div className="qtop-row">
          <button
            className="btn ghost"
            onClick={() => setSelectedExam(null)}
            aria-label="Salir del test"
            style={{ padding: "0 10px" }}
          >
            <ChevronLeft />
          </button>
          <span className="name">{exam.name}</span>
          <span className="count tnum">
            {currentQuestion + 1} / {exam.questions.length}
          </span>
        </div>
        <div className="seg" aria-hidden="true">
          {exam.questions.map((_, i) => (
            <i
              key={i}
              className={i === currentQuestion ? "now" : answers[i] !== undefined ? "done" : ""}
            />
          ))}
        </div>
      </div>

      <section className="qcard">
        {currentQ.unverified && (
          <p className="unv">
            <AlertTriangle /> Respuesta sin verificar
          </p>
        )}
        <h2 className="qtext">{currentQ.q}</h2>

        {currentQ.image && <img className="qimg" src={currentQ.image} alt="Imagen de la pregunta" />}

        <div className="opts" role="group" aria-label="Opciones">
          {currentQ.options.map((option, i) => {
            const isSelected = answers[currentQuestion] === i;
            const showCorrect = showExplanation && i === currentQ.correct;
            const showIncorrect = showExplanation && isSelected && i !== currentQ.correct;
            const cls = showCorrect ? "ok" : showIncorrect ? "ko" : isSelected ? "sel" : "";
            return (
              <button
                key={i}
                className={`opt ${cls}`}
                onClick={() => handleAnswerSelect(currentQuestion, i)}
                disabled={showExplanation}
                aria-pressed={isSelected}
              >
                <span className="letter">{letterOf(i)}</span>
                <span className="label">{cleanOption(option)}</span>
                {showCorrect && <Check className="mark" aria-label="Correcta" />}
                {showIncorrect && <X className="mark" aria-label="Incorrecta" />}
              </button>
            );
          })}
        </div>

        {showExplanation && (
          <div className={`expl ${isCorrect ? "good" : "bad"}`} role="status">
            <div className="verdict">
              {isCorrect ? <Check /> : <X />}
              {isCorrect ? "¡Correcto!" : "Respuesta incorrecta"}
            </div>
            <p className="answer">
              Correcta: {letterOf(currentQ.correct)}) {cleanOption(currentQ.options[currentQ.correct])}
            </p>
            {currentQ.explanation && <p className="why">{currentQ.explanation}</p>}
          </div>
        )}
      </section>

      <div className="dock">
        <div className="dock-in">
          <button className="btn" onClick={previousQuestion} disabled={currentQuestion === 0}>
            <ChevronLeft /> Anterior
          </button>
          {!showExplanation ? (
            <button className="btn primary" onClick={checkAnswer} disabled={!isAnswered}>
              <Check /> Comprobar
            </button>
          ) : !isLast ? (
            <button className="btn primary" onClick={nextQuestion}>
              Siguiente <ChevronRight />
            </button>
          ) : (
            <button className="btn primary" onClick={handleSubmit} disabled={!allQuestionsAnswered}>
              <Flag /> Ver resultado
            </button>
          )}
        </div>
      </div>
    </main>
  );
};

export default ExamTestApp;
