import { useEffect, useState, useMemo } from "react";
import { useAuth } from "@/context/AuthContext";
import { useLocation } from "wouter";
import { useGetQuestions, useSubmitResult, Question, EvaluationResult, getGetQuestionsQueryKey } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Progress } from "@/components/ui/progress";
import { motion, AnimatePresence } from "framer-motion";
import { 
  LogOut, BookOpen, PenTool, Gamepad2, FileCheck2, 
  BrainCircuit, ArrowRight, CheckCircle2, XCircle, 
  Trophy, Plus, Minus, X, Divide, AlertCircle
} from "lucide-react";

// Types
type Tab = "learn" | "practice" | "game" | "evaluation";
type Topic = "Suma de números enteros" | "Resta de números enteros" | "Multiplicación de números enteros" | "División de números enteros";

const TOPICS: Record<Topic, { title: string, color: string, icon: any, shortName: string }> = {
  "Suma de números enteros": { title: "Suma de enteros", color: "bg-blue-100 text-blue-900 border-blue-300", icon: Plus, shortName: "Suma" },
  "Resta de números enteros": { title: "Resta de enteros", color: "bg-red-100 text-red-900 border-red-300", icon: Minus, shortName: "Resta" },
  "Multiplicación de números enteros": { title: "Multiplicación", color: "bg-green-100 text-green-900 border-green-300", icon: X, shortName: "Multiplicación" },
  "División de números enteros": { title: "División", color: "bg-purple-100 text-purple-900 border-purple-300", icon: Divide, shortName: "División" }
};

export default function StudentPanel() {
  const { user, logout } = useAuth();
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState<Tab>("learn");
  const [activeLearnTopic, setActiveLearnTopic] = useState<string>("Suma de números enteros");

  // State to disable evaluation after one try
  const [hasCompletedEvaluation, setHasCompletedEvaluation] = useState(false);

  useEffect(() => {
    if (!user) {
      setLocation("/");
    } else if (user.role !== "estudiante") {
      setLocation("/teacher");
    }
  }, [user, setLocation]);

  if (!user) return null;

  const navigateToLearnTopic = (topic: string) => {
    setActiveLearnTopic(topic);
    setActiveTab("learn");
  };

  return (
    <div className="min-h-[100dvh] bg-slate-50 flex flex-col">
      <header className="bg-white border-b sticky top-0 z-10 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary text-white rounded-xl flex items-center justify-center font-bold shadow-sm">
              <BrainCircuit size={24} />
            </div>
            <h1 className="text-xl font-bold text-slate-800 hidden sm:block">¡Hola, {user.username}!</h1>
          </div>
          <Button variant="ghost" size="sm" onClick={logout} data-testid="button-logout" className="text-slate-500 hover:text-slate-800">
            <LogOut className="w-4 h-4 mr-2" /> Salir
          </Button>
        </div>
      </header>

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-8 flex flex-col gap-6">
        <div className="flex flex-wrap gap-2 p-1 bg-white rounded-2xl shadow-sm border mx-auto w-full justify-center">
          <TabButton active={activeTab === "learn"} onClick={() => setActiveTab("learn")} icon={<BookOpen />} label="Aprender" testId="tab-learn" />
          <TabButton active={activeTab === "practice"} onClick={() => setActiveTab("practice")} icon={<PenTool />} label="Practicar" testId="tab-practice" />
          <TabButton active={activeTab === "game"} onClick={() => setActiveTab("game")} icon={<Gamepad2 />} label="Jugar" testId="tab-game" />
          <TabButton active={activeTab === "evaluation"} onClick={() => setActiveTab("evaluation")} icon={<FileCheck2 />} label="Evaluación" testId="tab-evaluation" />
        </div>

        <div className="flex-1 w-full">
          <AnimatePresence mode="wait">
            {activeTab === "learn" && (
              <motion.div key="learn" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                <LearnModule 
                  activeTopic={activeLearnTopic} 
                  onTopicChange={setActiveLearnTopic}
                  onPracticeTopic={(topic) => { setActiveLearnTopic(topic); setActiveTab("practice"); }}
                />
              </motion.div>
            )}
            
            {activeTab === "practice" && (
              <motion.div key="practice" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                <PracticeModule onGoToTheory={navigateToLearnTopic} defaultTopic={activeLearnTopic as Topic} />
              </motion.div>
            )}

            {activeTab === "game" && (
              <motion.div key="game" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                <GameModule userName={user.username} onGoToTheory={navigateToLearnTopic} />
              </motion.div>
            )}

            {activeTab === "evaluation" && (
              <motion.div key="evaluation" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                <EvaluationModule 
                  userName={user.username} 
                  hasCompleted={hasCompletedEvaluation}
                  setHasCompleted={setHasCompletedEvaluation}
                  onStudyTopic={navigateToLearnTopic} 
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

function TabButton({ active, onClick, icon, label, testId }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string, testId: string }) {
  return (
    <button
      data-testid={testId}
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-2 sm:px-6 sm:py-3 rounded-xl font-bold transition-all text-sm sm:text-base ${
        active 
          ? "bg-primary text-white shadow-md hover-elevate-2" 
          : "text-slate-500 hover:bg-slate-100"
      }`}
    >
      <span className="w-4 h-4 sm:w-5 sm:h-5">{icon}</span>
      {label}
    </button>
  );
}

// ---------------------------------------------------------------------------
// LEARN MODULE
// ---------------------------------------------------------------------------

function LearnModule({ activeTopic, onTopicChange, onPracticeTopic }: { activeTopic: string, onTopicChange: (val: string) => void, onPracticeTopic: (topic: Topic) => void }) {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2 mb-6">
        <h2 className="text-3xl font-extrabold text-slate-800">Aprende las reglas</h2>
        <p className="text-slate-500">Domina las operaciones con números enteros antes de practicar.</p>
      </div>

      <Accordion type="single" value={activeTopic} onValueChange={(val) => { if (val) onTopicChange(val); }} className="space-y-4">
        
        {/* SUMA */}
        <AccordionItem value="Suma de números enteros" className="border rounded-2xl bg-white shadow-sm overflow-hidden px-2">
          <AccordionTrigger className="hover:no-underline px-4 py-4 data-[state=open]:text-blue-600">
            <div className="flex items-center gap-3 text-lg font-bold">
              <div className="p-2 bg-blue-100 text-blue-600 rounded-lg"><Plus size={20} /></div>
              Suma de números enteros
            </div>
          </AccordionTrigger>
          <AccordionContent className="px-4 pb-6 space-y-4 text-slate-700 text-base">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="bg-blue-50 border border-blue-200 p-4 rounded-xl">
                <h4 className="font-bold text-blue-800 mb-1">Regla 1 – Mismo signo</h4>
                <p>Se suman los valores absolutos y se conserva el signo.</p>
                <div className="mt-2 text-sm font-mono bg-white p-2 rounded border border-blue-100">
                  (+5) + (+3) = +8 <br/>
                  (-4) + (-2) = -6
                </div>
              </div>
              <div className="bg-blue-50 border border-blue-200 p-4 rounded-xl">
                <h4 className="font-bold text-blue-800 mb-1">Regla 2 – Distinto signo</h4>
                <p>Se restan los valores absolutos y se pone el signo del mayor.</p>
                <div className="mt-2 text-sm font-mono bg-white p-2 rounded border border-blue-100">
                  (+7) + (-3) = +4 <br/>
                  (-8) + (+5) = -3
                </div>
              </div>
            </div>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Suma con cero:</strong> cualquier número sumado con 0 es él mismo. Ej: (-9) + 0 = -9</li>
              <li><strong>Conmutativa:</strong> a+b = b+a. Ej: (-3)+(+5) = (+5)+(-3) = +2</li>
              <li><strong>Asociativa:</strong> (a+b)+c = a+(b+c)</li>
            </ul>
            <p className="italic text-slate-500 text-sm">💡 Contexto: Piensa en sumar temperaturas, agrupar deudas o combinar altitudes.</p>
            <Button className="w-full mt-4" variant="outline" onClick={() => onPracticeTopic("Suma de números enteros")} data-testid="btn-practice-suma">
              <PenTool className="w-4 h-4 mr-2" /> Practicar este tema
            </Button>
          </AccordionContent>
        </AccordionItem>

        {/* RESTA */}
        <AccordionItem value="Resta de números enteros" className="border rounded-2xl bg-white shadow-sm overflow-hidden px-2">
          <AccordionTrigger className="hover:no-underline px-4 py-4 data-[state=open]:text-red-600">
            <div className="flex items-center gap-3 text-lg font-bold">
              <div className="p-2 bg-red-100 text-red-600 rounded-lg"><Minus size={20} /></div>
              Resta de números enteros
            </div>
          </AccordionTrigger>
          <AccordionContent className="px-4 pb-6 space-y-4 text-slate-700 text-base">
            <div className="bg-red-50 border border-red-200 p-4 rounded-xl">
              <h4 className="font-bold text-red-800 mb-1">Regla fundamental</h4>
              <p>Restar un número es igual a sumar su opuesto: <strong>a - b = a + (-b)</strong></p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="border p-4 rounded-xl">
                <h4 className="font-bold mb-1">Regla 1</h4>
                <p className="text-sm mb-2">(+a) - (-b) = (+a) + (+b) → siempre positivo si a,b&gt;0.</p>
                <div className="font-mono bg-slate-100 p-2 rounded text-sm">5 - (-3) = 5 + 3 = 8</div>
              </div>
              <div className="border p-4 rounded-xl">
                <h4 className="font-bold mb-1">Regla 2</h4>
                <p className="text-sm mb-2">(-a) - (+b) = (-a) + (-b) → suma de negativos.</p>
                <div className="font-mono bg-slate-100 p-2 rounded text-sm">(-4) - (+2) = -6</div>
              </div>
              <div className="border p-4 rounded-xl sm:col-span-2">
                <h4 className="font-bold mb-1">Regla 3</h4>
                <p className="text-sm mb-2">(-a) - (-b) = (-a) + (+b) → se convierten signos.</p>
                <div className="font-mono bg-slate-100 p-2 rounded text-sm">(-5) - (-3) = (-5) + (+3) = -2</div>
              </div>
            </div>
            <p className="italic font-bold text-red-600 bg-red-50 p-2 rounded text-sm">
              ✨ Tip visual: "doble negativo = positivo" — restar un negativo cambia el signo a suma.
            </p>
            <Button className="w-full mt-4" variant="outline" onClick={() => onPracticeTopic("Resta de números enteros")} data-testid="btn-practice-resta">
              <PenTool className="w-4 h-4 mr-2" /> Practicar este tema
            </Button>
          </AccordionContent>
        </AccordionItem>

        {/* MULTIPLICACION */}
        <AccordionItem value="Multiplicación de números enteros" className="border rounded-2xl bg-white shadow-sm overflow-hidden px-2">
          <AccordionTrigger className="hover:no-underline px-4 py-4 data-[state=open]:text-green-600">
            <div className="flex items-center gap-3 text-lg font-bold">
              <div className="p-2 bg-green-100 text-green-600 rounded-lg"><X size={20} /></div>
              Multiplicación de números enteros
            </div>
          </AccordionTrigger>
          <AccordionContent className="px-4 pb-6 space-y-4 text-slate-700 text-base">
            <div className="bg-green-50 border border-green-200 p-4 rounded-xl flex flex-col sm:flex-row gap-4 items-center justify-between">
              <div>
                <h4 className="font-bold text-green-800 mb-1">Ley de signos</h4>
                <ul className="text-sm space-y-1 font-mono">
                  <li>(+) × (+) = <span className="font-bold text-green-600">+</span></li>
                  <li>(-) × (-) = <span className="font-bold text-green-600">+</span></li>
                  <li>(+) × (-) = <span className="font-bold text-red-600">-</span></li>
                  <li>(-) × (+) = <span className="font-bold text-red-600">-</span></li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded-lg border border-green-200 shadow-sm text-center">
                <p className="font-bold text-green-800">Regla nemotécnica:</p>
                <p className="text-sm">"Iguales = Positivo,<br/>Diferentes = Negativo"</p>
              </div>
            </div>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Por 0:</strong> cualquier número × 0 = 0</li>
              <li><strong>Por 1:</strong> cualquier número × 1 = ese mismo número</li>
              <li><strong>Por -1:</strong> cualquier número × (-1) = su opuesto</li>
              <li><strong>Múltiples negativos:</strong> cantidad par = +, cantidad impar = -</li>
            </ul>
            <Button className="w-full mt-4" variant="outline" onClick={() => onPracticeTopic("Multiplicación de números enteros")} data-testid="btn-practice-multi">
              <PenTool className="w-4 h-4 mr-2" /> Practicar este tema
            </Button>
          </AccordionContent>
        </AccordionItem>

        {/* DIVISION */}
        <AccordionItem value="División de números enteros" className="border rounded-2xl bg-white shadow-sm overflow-hidden px-2">
          <AccordionTrigger className="hover:no-underline px-4 py-4 data-[state=open]:text-purple-600">
            <div className="flex items-center gap-3 text-lg font-bold">
              <div className="p-2 bg-purple-100 text-purple-600 rounded-lg"><Divide size={20} /></div>
              División de números enteros
            </div>
          </AccordionTrigger>
          <AccordionContent className="px-4 pb-6 space-y-4 text-slate-700 text-base">
            <div className="bg-purple-50 border border-purple-200 p-4 rounded-xl">
              <h4 className="font-bold text-purple-800 mb-1">Ley de signos (misma que multiplicación)</h4>
              <div className="grid grid-cols-2 gap-2 text-sm font-mono mt-2">
                <div>(+) ÷ (+) = <span className="text-purple-600 font-bold">+</span></div>
                <div>(-) ÷ (-) = <span className="text-purple-600 font-bold">+</span></div>
                <div>(+) ÷ (-) = <span className="text-red-600 font-bold">-</span></div>
                <div>(-) ÷ (+) = <span className="text-red-600 font-bold">-</span></div>
              </div>
            </div>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>Restricción:</strong> No se puede dividir por 0 (indefinido).</li>
              <li><strong>Cero como dividendo:</strong> 0 ÷ cualquier número (que no sea 0) = 0.</li>
              <li><strong>Relación con multiplicación:</strong> si a × b = c, entonces c ÷ b = a.</li>
            </ul>
            <Button className="w-full mt-4" variant="outline" onClick={() => onPracticeTopic("División de números enteros")} data-testid="btn-practice-div">
              <PenTool className="w-4 h-4 mr-2" /> Practicar este tema
            </Button>
          </AccordionContent>
        </AccordionItem>

      </Accordion>
    </div>
  );
}

// ---------------------------------------------------------------------------
// PRACTICE MODULE
// ---------------------------------------------------------------------------

function PracticeModule({ onGoToTheory, defaultTopic }: { onGoToTheory: (topic: string) => void, defaultTopic: Topic }) {
  // If we came from Learn by clicking practice, defaultTopic is set but activePracticeTopic might not be initialized
  const [activePracticeTopic, setActivePracticeTopic] = useState<Topic | null>(null);

  if (activePracticeTopic) {
    return (
      <PracticeQuiz 
        topic={activePracticeTopic} 
        onBack={() => setActivePracticeTopic(null)} 
        onGoToTheory={() => onGoToTheory(activePracticeTopic)} 
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2 mb-6">
        <h2 className="text-3xl font-extrabold text-slate-800">Práctica por Tema</h2>
        <p className="text-slate-500">Elige un tema para hacer un mini-quiz de 5 preguntas con corrección inmediata.</p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {(Object.keys(TOPICS) as Topic[]).map((topic) => {
          const info = TOPICS[topic];
          const Icon = info.icon;
          return (
            <Card key={topic} className={`border-2 hover-elevate cursor-pointer transition-all ${info.color.split(" ")[0]} border-${info.color.split("-")[1]}-200`} onClick={() => setActivePracticeTopic(topic)} data-testid={`card-practice-${info.shortName}`}>
              <CardContent className="p-6 flex flex-col items-center text-center gap-3">
                <div className={`p-4 rounded-2xl bg-white shadow-sm text-${info.color.split("-")[1]}-600`}>
                  <Icon size={32} />
                </div>
                <h3 className={`text-xl font-bold text-${info.color.split("-")[1]}-900`}>{info.title}</h3>
                <p className="text-sm opacity-80">5 preguntas de práctica</p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

function PracticeQuiz({ topic, onBack, onGoToTheory }: { topic: Topic, onBack: () => void, onGoToTheory: () => void }) {
  const { data: questions, isLoading } = useGetQuestions({ topic, count: 5 }, { query: { queryKey: getGetQuestionsQueryKey({ topic, count: 5 }) } });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showFeedback, setShowFeedback] = useState<"correct" | "incorrect" | null>(null);
  const [isFinished, setIsFinished] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  if (isLoading) return <div className="py-20 text-center text-slate-500 font-bold">Cargando práctica...</div>;
  if (!questions || questions.length === 0) return <div className="py-20 text-center text-slate-500">No se encontraron preguntas para este tema.</div>;

  if (isFinished) {
    return (
      <div className="max-w-lg mx-auto bg-white p-8 rounded-3xl shadow-sm border text-center space-y-6">
        <div className={`w-24 h-24 mx-auto rounded-full flex items-center justify-center ${score >= 3 ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'}`}>
          <Trophy size={48} />
        </div>
        <div>
          <h2 className="text-3xl font-extrabold text-slate-800 mb-2">¡Práctica Terminada!</h2>
          <p className="text-slate-500 text-lg">Puntuación: <span className="font-bold text-slate-800">{score} / 5</span></p>
        </div>
        <div className="flex flex-col gap-3 pt-4">
          <Button onClick={() => { setCurrentIndex(0); setScore(0); setIsFinished(false); }} size="lg" data-testid="btn-practice-retry">Volver a practicar</Button>
          <Button onClick={onGoToTheory} variant="outline" size="lg" data-testid="btn-practice-theory">Ir a la teoría</Button>
        </div>
      </div>
    );
  }

  const question = questions[currentIndex];
  const progress = ((currentIndex) / 5) * 100;

  const handleAnswer = (option: string) => {
    if (showFeedback) return;
    
    setSelectedOption(option);
    const isCorrect = option === question.respuesta_correcta;
    if (isCorrect) setScore(s => s + 1);
    
    setShowFeedback(isCorrect ? "correct" : "incorrect");

    setTimeout(() => {
      setShowFeedback(null);
      setSelectedOption(null);
      if (currentIndex < 4) {
        setCurrentIndex(c => c + 1);
      } else {
        setIsFinished(true);
      }
    }, 2000);
  };

  return (
    <div className="max-w-2xl mx-auto w-full relative">
      <div className="flex justify-between items-center mb-6">
        <Button variant="ghost" size="sm" onClick={onBack} className="text-slate-500">
          <ArrowRight className="w-4 h-4 mr-2 rotate-180" /> Temas
        </Button>
      </div>

      <div className="mb-8 space-y-2">
        <div className="flex justify-between text-sm font-bold text-slate-500">
          <span>Pregunta {currentIndex + 1} de 5</span>
          <span>{topic}</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <Card className="border-2 shadow-sm rounded-3xl overflow-hidden">
            <CardHeader className="bg-slate-50 border-b p-8 text-center">
              <CardTitle className="text-2xl font-extrabold text-slate-800 leading-tight">
                {question.enunciado}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <div className="grid gap-3">
                {question.opciones.map((option, i) => {
                  let btnVariant = "outline" as const;
                  let btnClass = "h-16 text-lg font-bold border-2 hover:border-slate-400 justify-start px-6 transition-all";
                  
                  if (showFeedback) {
                    if (option === question.respuesta_correcta) {
                      btnClass += " border-green-500 bg-green-50 text-green-700";
                    } else if (option === selectedOption && showFeedback === "incorrect") {
                      btnClass += " border-red-500 bg-red-50 text-red-700";
                    } else {
                      btnClass += " opacity-50";
                    }
                  }

                  return (
                    <Button
                      key={i}
                      variant={btnVariant}
                      className={btnClass}
                      onClick={() => handleAnswer(option)}
                      disabled={showFeedback !== null}
                      data-testid={`btn-option-${i}`}
                    >
                      <span className="w-8 h-8 rounded-full bg-white border flex items-center justify-center mr-4 text-slate-500 text-sm">
                        {String.fromCharCode(65 + i)}
                      </span>
                      {option}
                    </Button>
                  );
                })}
              </div>

              {showFeedback && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`mt-6 p-4 rounded-xl flex items-center justify-center gap-2 font-bold text-lg ${showFeedback === 'correct' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                  {showFeedback === 'correct' ? <><CheckCircle2 /> ¡Correcto!</> : <><XCircle /> Incorrecto. La respuesta era: {question.respuesta_correcta}</>}
                </motion.div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </AnimatePresence>

      <div className="mt-8 flex justify-center">
        <Button variant="outline" size="sm" onClick={onGoToTheory} className="text-primary border-primary/20 hover:bg-primary/5 rounded-full px-6 shadow-sm hover-elevate" data-testid="btn-float-theory">
          <BookOpen className="w-4 h-4 mr-2" /> Ver teoría de este tema
        </Button>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// GAME MODULE
// ---------------------------------------------------------------------------

function GameModule({ userName, onGoToTheory }: { userName: string, onGoToTheory: (topic: string) => void }) {
  const [gameId, setGameId] = useState<number | null>(null);

  if (!gameId) {
    return (
      <div className="max-w-xl mx-auto text-center space-y-8 py-12">
        <div className="w-32 h-32 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto">
          <Gamepad2 size={64} />
        </div>
        <div>
          <h2 className="text-4xl font-extrabold text-slate-800 mb-4">Desafío Enteros</h2>
          <p className="text-lg text-slate-600 mb-8">
            Pon a prueba tu agilidad mental. <strong>15 preguntas</strong>: 5 de operaciones y 10 de problemas de contexto. ¡Suma puntos y registra tu récord!
          </p>
          <Button size="lg" onClick={() => setGameId(Date.now())} className="h-14 px-8 text-lg font-bold rounded-2xl w-full sm:w-auto shadow-lg shadow-primary/20 hover-elevate-2" data-testid="btn-start-game">
            <Gamepad2 className="mr-2" /> Comenzar Juego
          </Button>
        </div>
      </div>
    );
  }

  return <GameActive userName={userName} onGoToTheory={onGoToTheory} gameId={gameId} onRestart={() => setGameId(null)} />;
}

function GameActive({ userName, onGoToTheory, onRestart, gameId }: { userName: string, onGoToTheory: (topic: string) => void, onRestart: () => void, gameId: number }) {
  const { data: opQuestions, isLoading: loadingOp } = useGetQuestions(
    { count: 5, tipo: "operacion" },
    { query: { queryKey: [...getGetQuestionsQueryKey({ count: 5, tipo: "operacion" }), gameId] } }
  );
  const { data: ctxQuestions, isLoading: loadingCtx } = useGetQuestions(
    { count: 10, tipo: "contexto" },
    { query: { queryKey: [...getGetQuestionsQueryKey({ count: 10, tipo: "contexto" }), gameId] } }
  );
  const submitMutation = useSubmitResult();

  const questions = useMemo<Question[]>(() => {
    if (!opQuestions || !ctxQuestions) return [];
    return [...opQuestions, ...ctxQuestions].sort(() => Math.random() - 0.5);
  }, [opQuestions, ctxQuestions]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<{ question_id: number, selected_option: string }[]>([]);
  const [evaluation, setEvaluation] = useState<EvaluationResult | null>(null);
  
  const [showFeedback, setShowFeedback] = useState<"correct" | "incorrect" | null>(null);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const isLoading = loadingOp || loadingCtx;
  const totalQuestions = 15;

  if (isLoading) return <div className="py-20 text-center font-bold text-slate-500">Preparando desafío...</div>;
  if (!questions || questions.length === 0) return <div className="py-20 text-center text-slate-500">Error cargando preguntas.</div>;

  if (evaluation) {
    return <GameResults evaluation={evaluation} onRestart={onRestart} onGoToTheory={onGoToTheory} />;
  }

  const question = questions[currentIndex];
  const progress = ((currentIndex) / totalQuestions) * 100;
  const currentScore = answers.filter((a, i) => a.selected_option === questions[i].respuesta_correcta).length;

  const handleAnswer = (option: string) => {
    if (showFeedback || submitMutation.isPending) return;
    
    setSelectedOption(option);
    const isCorrect = option === question.respuesta_correcta;
    setShowFeedback(isCorrect ? "correct" : "incorrect");

    const newAnswers = [...answers, { question_id: question.id, selected_option: option }];
    
    setTimeout(() => {
      setAnswers(newAnswers);
      setShowFeedback(null);
      setSelectedOption(null);
      
      if (currentIndex < totalQuestions - 1) {
        setCurrentIndex(c => c + 1);
      } else {
        submitMutation.mutate({ data: { student_name: userName, answers: newAnswers, mode: "game" } }, {
          onSuccess: (res) => setEvaluation(res)
        });
      }
    }, 1500);
  };

  return (
    <div className="max-w-2xl mx-auto w-full pt-4">
      <div className="flex justify-between items-end mb-4">
        <div className="bg-white px-4 py-2 rounded-xl shadow-sm border font-bold text-slate-700 flex items-center gap-2">
          <Trophy className="w-5 h-5 text-yellow-500" />
          Puntos: {currentScore}
        </div>
        <div className="text-right text-sm font-bold text-slate-500">
          Pregunta {currentIndex + 1} de {totalQuestions}
        </div>
      </div>
      <Progress value={progress} className="h-3 mb-8 rounded-full bg-slate-200" />

      <AnimatePresence mode="wait">
        <motion.div key={currentIndex} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.05 }} transition={{ duration: 0.2 }}>
          <Card className="border-2 shadow-xl rounded-3xl overflow-hidden bg-white">
            <CardHeader className="bg-slate-800 text-white p-8 text-center min-h-[160px] flex items-center justify-center relative">
              <div className="absolute top-4 left-4 text-xs font-bold px-2 py-1 rounded bg-white/20 text-white/80">
                {question.tema_asociado}
              </div>
              <CardTitle className="text-3xl sm:text-4xl font-extrabold leading-tight">
                {question.enunciado}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 sm:p-8 bg-slate-50">
              <div className="grid sm:grid-cols-2 gap-4">
                {question.opciones.map((option, i) => {
                  let btnClass = "h-20 text-xl font-bold border-2 rounded-2xl bg-white hover:border-slate-400 hover:bg-slate-100 transition-all";
                  if (showFeedback) {
                    if (option === question.respuesta_correcta) btnClass += " border-green-500 bg-green-100 text-green-800 shadow-md shadow-green-500/20";
                    else if (option === selectedOption) btnClass += " border-red-500 bg-red-100 text-red-800";
                    else btnClass += " opacity-40 grayscale";
                  }

                  return (
                    <Button
                      key={i} variant="outline" className={btnClass}
                      onClick={() => handleAnswer(option)}
                      disabled={showFeedback !== null || submitMutation.isPending}
                      data-testid={`game-btn-option-${i}`}
                    >
                      {option}
                    </Button>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function GameResults({ evaluation, onRestart, onGoToTheory }: { evaluation: EvaluationResult, onRestart: () => void, onGoToTheory: (topic: string) => void }) {
  const isGreat = evaluation.score >= 12;
  const isGood = evaluation.score >= 8;

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-lg mx-auto w-full text-center space-y-8 py-8">
      <div className={`w-32 h-32 mx-auto rounded-full flex items-center justify-center shadow-xl ${isGreat ? 'bg-yellow-400 text-white shadow-yellow-400/30' : isGood ? 'bg-blue-500 text-white shadow-blue-500/30' : 'bg-slate-500 text-white shadow-slate-500/30'}`}>
        <Trophy size={64} />
      </div>

      <div className="space-y-2">
        <h2 className="text-4xl font-extrabold text-slate-800">
          {isGreat ? "¡Puntuación Épica!" : isGood ? "¡Buen Juego!" : "¡Sigue practicando!"}
        </h2>
        <p className="text-2xl text-slate-500 font-medium">
          <span className="text-slate-800 font-black">{evaluation.score}</span> / {evaluation.total}
        </p>
      </div>

      <Card className="border-2 bg-white text-left shadow-sm">
        <CardContent className="p-6">
          <p className="text-lg font-bold text-slate-700 mb-4">{evaluation.feedback}</p>
          
          {evaluation.topics_to_reinforce.length > 0 && (
            <div className="mt-4 bg-red-50 p-4 rounded-xl border border-red-100">
              <h4 className="font-bold text-red-600 mb-3 flex items-center gap-2">
                <AlertCircle className="w-5 h-5" /> Temas débiles detectados:
              </h4>
              <div className="flex flex-wrap gap-2">
                {evaluation.topics_to_reinforce.map(t => (
                  <Button key={t} size="sm" variant="outline" className="border-red-200 text-red-700 hover:bg-red-100" onClick={() => onGoToTheory(t)}>
                    Repasar {TOPICS[t as Topic]?.shortName || t}
                  </Button>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Button size="lg" onClick={onRestart} className="h-14 px-8 text-lg font-bold rounded-2xl w-full" data-testid="btn-game-restart">
        Jugar de nuevo
      </Button>
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// EVALUATION MODULE
// ---------------------------------------------------------------------------

function EvaluationModule({ userName, hasCompleted, setHasCompleted, onStudyTopic }: { userName: string, hasCompleted: boolean, setHasCompleted: (v: boolean) => void, onStudyTopic: (topic: string) => void }) {
  const [isStarted, setIsStarted] = useState(false);

  if (hasCompleted) {
    return (
      <div className="max-w-xl mx-auto text-center py-20 space-y-6">
        <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
          <CheckCircle2 size={48} />
        </div>
        <h2 className="text-3xl font-bold text-slate-800">Evaluación Completada</h2>
        <p className="text-slate-500 text-lg">Ya has realizado la evaluación oficial por esta sesión. Tus resultados han sido guardados.</p>
      </div>
    );
  }

  if (!isStarted) {
    return (
      <div className="max-w-xl mx-auto text-center space-y-8 py-12">
        <div className="w-32 h-32 bg-slate-800 text-white rounded-full flex items-center justify-center mx-auto shadow-lg shadow-slate-800/20">
          <FileCheck2 size={64} />
        </div>
        <div>
          <h2 className="text-4xl font-extrabold text-slate-800 mb-4">Evaluación Final</h2>
          <p className="text-lg text-slate-600 mb-8 px-4">
            Prueba formal de 20 preguntas. Sin feedback inmediato. Tus resultados serán enviados al profesor. Solo tienes un intento por sesión.
          </p>
          <Button size="lg" onClick={() => setIsStarted(true)} className="h-14 px-10 text-lg font-bold rounded-2xl bg-slate-800 hover:bg-slate-900 text-white shadow-lg hover-elevate-2" data-testid="btn-start-eval">
            Iniciar Evaluación
          </Button>
        </div>
      </div>
    );
  }

  return <EvaluationActive userName={userName} onFinish={(res) => setHasCompleted(true)} onStudyTopic={onStudyTopic} />;
}

function EvaluationActive({ userName, onFinish, onStudyTopic }: { userName: string, onFinish: (res: EvaluationResult) => void, onStudyTopic: (topic: string) => void }) {
  const { data: questions, isLoading } = useGetQuestions({ count: 20 }, { query: { queryKey: getGetQuestionsQueryKey({ count: 20 }) } });
  const submitMutation = useSubmitResult();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<{ question_id: number, selected_option: string }[]>([]);
  const [evaluation, setEvaluation] = useState<EvaluationResult | null>(null);

  if (isLoading) return <div className="py-20 text-center font-bold text-slate-500">Cargando evaluación...</div>;
  if (!questions || questions.length === 0) return <div className="py-20 text-center text-slate-500">Error cargando evaluación.</div>;

  if (evaluation) {
    return (
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl mx-auto w-full space-y-8 py-8">
        <Card className="border-2 shadow-xl overflow-hidden">
          <div className="bg-slate-800 text-white p-8 text-center">
            <h2 className="text-3xl font-extrabold mb-2">Resultados de Evaluación</h2>
            <div className="text-6xl font-black mt-6 mb-2">{(evaluation.score / evaluation.total * 100).toFixed(0)}%</div>
            <p className="text-slate-300 font-medium">Calificación Final ({evaluation.score} de {evaluation.total} aciertos)</p>
          </div>
          <CardContent className="p-8 space-y-6">
            <p className="text-xl font-bold text-slate-800 text-center">{evaluation.feedback}</p>
            
            {evaluation.topics_to_reinforce.length > 0 ? (
              <div className="bg-slate-50 p-6 rounded-2xl border">
                <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2 text-lg">
                  <BookOpen className="w-5 h-5 text-primary" /> Plan de Estudio Sugerido
                </h4>
                <div className="space-y-3">
                  {evaluation.topics_to_reinforce.map(t => (
                    <div key={t} className="flex items-center justify-between bg-white p-3 rounded-xl border shadow-sm">
                      <span className="font-medium text-slate-700">{t}</span>
                      <Button size="sm" onClick={() => onStudyTopic(t)} data-testid={`btn-eval-study-${t}`}>Estudiar tema</Button>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="bg-green-50 text-green-800 p-6 rounded-2xl border border-green-200 text-center font-bold">
                ¡Excelente dominio de todos los temas! No se detectaron áreas débiles.
              </div>
            )}
            
            <Button size="lg" className="w-full mt-4" onClick={() => onFinish(evaluation)} data-testid="btn-eval-finish">
              Finalizar y Volver
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  const question = questions[currentIndex];
  const progress = ((currentIndex) / 20) * 100;

  const handleSelect = (option: string) => {
    if (submitMutation.isPending) return;

    const newAnswers = [...answers, { question_id: question.id, selected_option: option }];
    
    if (currentIndex < 19) {
      setAnswers(newAnswers);
      setCurrentIndex(c => c + 1);
    } else {
      setAnswers(newAnswers);
      submitMutation.mutate({ data: { student_name: userName, answers: newAnswers, mode: "evaluation" } }, {
        onSuccess: (res) => setEvaluation(res)
      });
    }
  };

  return (
    <div className="max-w-3xl mx-auto w-full pt-4">
      <div className="mb-8 space-y-4">
        <div className="flex justify-between text-sm font-bold text-slate-500 uppercase tracking-wider">
          <span>Evaluación Oficial</span>
          <span>Pregunta {currentIndex + 1} / 20</span>
        </div>
        <Progress value={progress} className="h-2 rounded-none bg-slate-200" />
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={currentIndex} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2 }}>
          <div className="space-y-8">
            <h3 className="text-3xl sm:text-4xl font-bold text-slate-800 leading-tight">
              {currentIndex + 1}. {question.enunciado}
            </h3>
            
            <div className="space-y-3">
              {question.opciones.map((option, i) => (
                <button
                  key={i}
                  onClick={() => handleSelect(option)}
                  disabled={submitMutation.isPending}
                  data-testid={`eval-option-${i}`}
                  className="w-full text-left p-6 rounded-2xl border-2 border-slate-200 hover:border-slate-400 bg-white hover:bg-slate-50 transition-all font-medium text-lg sm:text-xl flex items-center"
                >
                  <span className="w-10 h-10 shrink-0 rounded-full bg-slate-100 flex items-center justify-center mr-6 text-slate-500 text-base font-bold">
                    {String.fromCharCode(65 + i)}
                  </span>
                  {option}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
