import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useLocation } from "wouter";
import { useGetQuestions, useSubmitResult, Question, EvaluationResult } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";
import { LogOut, Book, Trophy, Play, CheckCircle2, XCircle, ArrowRight, BrainCircuit } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";

type Tab = "study" | "quiz" | "results";

const studyCards = [
  { id: 1, title: "Suma de Enteros", content: "Si tienen el mismo signo, se suman y se mantiene el signo. Ej: (+3) + (+5) = +8 | (-2) + (-4) = -6", color: "bg-blue-100 text-blue-900 border-blue-300" },
  { id: 2, title: "Resta de Enteros", content: "Restar un número es igual a sumar su opuesto. Ej: (+5) - (+3) = (+5) + (-3) = +2 | (-4) - (-2) = (-4) + (+2) = -2", color: "bg-red-100 text-red-900 border-red-300" },
  { id: 3, title: "Multiplicación", content: "Mismos signos = Resultado Positivo (+). Signos diferentes = Resultado Negativo (-). Ej: (+3) * (-4) = -12", color: "bg-green-100 text-green-900 border-green-300" },
  { id: 4, title: "División", content: "Sigue la misma regla que la multiplicación. Ej: (-10) / (-2) = +5 | (+15) / (-3) = -5", color: "bg-purple-100 text-purple-900 border-purple-300" }
];

export default function StudentPanel() {
  const { user, logout } = useAuth();
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState<Tab>("study");

  useEffect(() => {
    if (!user) {
      setLocation("/");
    } else if (user.role !== "estudiante") {
      setLocation("/teacher");
    }
  }, [user, setLocation]);

  if (!user) return null;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="bg-white border-b sticky top-0 z-10 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary text-white rounded-xl flex items-center justify-center font-bold">
              <BrainCircuit size={24} />
            </div>
            <h1 className="text-xl font-bold text-slate-800">Hola, {user.username}!</h1>
          </div>
          <Button variant="ghost" size="sm" onClick={logout} className="text-slate-500 hover:text-slate-800">
            <LogOut className="w-4 h-4 mr-2" /> Salir
          </Button>
        </div>
      </header>

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-8 flex flex-col gap-6">
        <div className="flex gap-2 p-1 bg-white rounded-2xl shadow-sm border mx-auto w-full sm:w-fit">
          <TabButton active={activeTab === "study"} onClick={() => setActiveTab("study")} icon={<Book />} label="Aprender" />
          <TabButton active={activeTab === "quiz"} onClick={() => setActiveTab("quiz")} icon={<Play />} label="Jugar" />
        </div>

        <div className="flex-1">
          {activeTab === "study" && <StudyModule onStartQuiz={() => setActiveTab("quiz")} />}
          {activeTab === "quiz" && <InteractiveGuide userName={user.username} onFinish={(res) => {}} />}
        </div>
      </main>
    </div>
  );
}

function TabButton({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${
        active 
          ? "bg-primary text-white shadow-md" 
          : "text-slate-500 hover:bg-slate-100"
      }`}
    >
      <span className="w-5 h-5">{icon}</span>
      {label}
    </button>
  );
}

function StudyModule({ onStartQuiz }: { onStartQuiz: () => void }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="text-center space-y-2 mb-8">
        <h2 className="text-3xl font-extrabold text-slate-800">Módulo de Estudio</h2>
        <p className="text-slate-500">Repasa las reglas antes de comenzar el desafío.</p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {studyCards.map((card) => (
          <motion.div key={card.id} whileHover={{ scale: 1.02 }} className={`p-6 rounded-2xl border-2 ${card.color}`}>
            <h3 className="text-xl font-bold mb-2">{card.title}</h3>
            <p className="font-medium opacity-90">{card.content}</p>
          </motion.div>
        ))}
      </div>

      <div className="flex justify-center pt-8">
        <Button size="lg" onClick={onStartQuiz} className="h-14 px-8 text-lg font-bold shadow-lg shadow-primary/20 rounded-2xl">
          <Play className="w-5 h-5 mr-2" /> ¡Estoy listo para jugar!
        </Button>
      </div>
    </motion.div>
  );
}

function InteractiveGuide({ userName, onFinish }: { userName: string, onFinish: (res: EvaluationResult) => void }) {
  const { data: questions, isLoading } = useGetQuestions();
  const submitMutation = useSubmitResult();
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<{ question_id: number, selected_option: string }[]>([]);
  const [evaluation, setEvaluation] = useState<EvaluationResult | null>(null);

  if (isLoading) {
    return <div className="text-center py-20 font-bold text-slate-400">Cargando preguntas...</div>;
  }

  if (!questions || questions.length === 0) {
    return <div className="text-center py-20 font-bold text-slate-400">No hay preguntas disponibles.</div>;
  }

  if (evaluation) {
    return <ResultsView evaluation={evaluation} onRetry={() => {
      setEvaluation(null);
      setCurrentIndex(0);
      setAnswers([]);
    }} />;
  }

  const question = questions[currentIndex];
  const progress = ((currentIndex) / questions.length) * 100;

  const handleSelect = (option: string) => {
    const newAnswers = [...answers, { question_id: question.id, selected_option: option }];
    setAnswers(newAnswers);

    if (currentIndex < questions.length - 1) {
      setTimeout(() => setCurrentIndex(currentIndex + 1), 300);
    } else {
      // Submit
      submitMutation.mutate({ data: { student_name: userName, answers: newAnswers } }, {
        onSuccess: (res) => {
          setEvaluation(res);
        }
      });
    }
  };

  return (
    <div className="max-w-2xl mx-auto w-full">
      <div className="mb-8 space-y-2">
        <div className="flex justify-between text-sm font-bold text-slate-500">
          <span>Pregunta {currentIndex + 1} de {questions.length}</span>
        </div>
        <Progress value={progress} className="h-3" />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <Card className="border-2 border-slate-100 shadow-xl overflow-hidden rounded-3xl">
            <CardHeader className="bg-slate-50 border-b p-8 text-center">
              <CardTitle className="text-2xl sm:text-3xl font-extrabold text-slate-800 leading-tight">
                {question.enunciado}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <div className="grid gap-4">
                {question.opciones.map((option, i) => (
                  <Button
                    key={i}
                    variant="outline"
                    className="h-16 text-lg sm:text-xl font-bold border-2 hover:border-primary hover:bg-primary/5 hover:text-primary transition-all rounded-2xl justify-start px-6"
                    onClick={() => handleSelect(option)}
                    disabled={submitMutation.isPending}
                  >
                    <span className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center mr-4 text-slate-500 text-sm">
                      {String.fromCharCode(65 + i)}
                    </span>
                    {option}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function ResultsView({ evaluation, onRetry }: { evaluation: EvaluationResult, onRetry: () => void }) {
  const isPerfect = evaluation.score === evaluation.total;
  const isGood = evaluation.score >= evaluation.total / 2;

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
      className="max-w-lg mx-auto w-full text-center space-y-8 py-8"
    >
      <div className={`w-32 h-32 mx-auto rounded-full flex items-center justify-center shadow-xl ${isPerfect ? 'bg-yellow-400 text-white shadow-yellow-400/30' : isGood ? 'bg-green-500 text-white shadow-green-500/30' : 'bg-red-500 text-white shadow-red-500/30'}`}>
        {isPerfect ? <Trophy size={64} /> : isGood ? <CheckCircle2 size={64} /> : <XCircle size={64} />}
      </div>

      <div className="space-y-2">
        <h2 className="text-4xl font-extrabold text-slate-800">
          {isPerfect ? "¡Perfecto!" : isGood ? "¡Buen trabajo!" : "¡Puedes mejorar!"}
        </h2>
        <p className="text-xl text-slate-500 font-medium">
          Obtuviste {evaluation.score} de {evaluation.total} puntos correctos.
        </p>
      </div>

      <Card className="border-2 bg-slate-50">
        <CardContent className="p-6">
          <p className="text-lg font-bold text-slate-700 mb-4">{evaluation.feedback}</p>
          
          {evaluation.topics_to_reinforce.length > 0 && (
            <div className="text-left mt-6 bg-white p-4 rounded-xl border">
              <h4 className="font-bold text-red-500 mb-2 flex items-center gap-2">
                <Book className="w-4 h-4" /> Temas a repasar:
              </h4>
              <ul className="list-disc pl-5 space-y-1 font-medium text-slate-600">
                {evaluation.topics_to_reinforce.map(t => <li key={t}>{t}</li>)}
              </ul>
            </div>
          )}
        </CardContent>
      </Card>

      <Button size="lg" onClick={onRetry} className="h-14 px-8 text-lg font-bold rounded-2xl w-full">
        Volver a intentar
      </Button>
    </motion.div>
  );
}
