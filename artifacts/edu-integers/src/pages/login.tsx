import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { LoginInputRole } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, GraduationCap, Gamepad2, User, Hash, School } from "lucide-react";

const CURSOS = ["Sexto", "Septimo", "Octavo"] as const;

export default function Login() {
  const { login, isLoading } = useAuth();
  const [fullName, setFullName] = useState("");
  const [codigo, setCodigo] = useState("");
  const [curso, setCurso] = useState<string>("");
  const [role, setRole] = useState<LoginInputRole>("estudiante");

  const isEstudiante = role === "estudiante";

  const isFormValid =
    fullName.trim().length >= 3 &&
    (!isEstudiante || (codigo.trim().length > 0 && curso !== ""));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;
    login(fullName.trim(), role, isEstudiante ? codigo.trim() : undefined, isEstudiante ? curso : undefined);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-blue-50/50 p-4 relative overflow-hidden">
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-[20%] right-[10%] w-[20%] h-[20%] bg-accent/20 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, type: "spring", bounce: 0.4 }}
        className="w-full max-w-md"
      >
        <Card className="shadow-xl border-primary/20 bg-white/90 backdrop-blur-sm">
          <CardHeader className="text-center space-y-2">
            <div className="mx-auto w-16 h-16 bg-primary text-white rounded-2xl flex items-center justify-center shadow-lg shadow-primary/30 mb-2 transform rotate-3">
              <Gamepad2 size={32} />
            </div>
            <CardTitle className="text-3xl font-extrabold text-foreground tracking-tight">
              MathLab Enteros
            </CardTitle>
            <CardDescription className="text-base">
              Tu aventura matemática comienza aquí
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Role selector */}
              <div className="space-y-3">
                <Label className="text-sm font-bold text-foreground">Selecciona tu rol</Label>
                <RadioGroup
                  value={role}
                  onValueChange={(val) => setRole(val as LoginInputRole)}
                  className="grid grid-cols-2 gap-4"
                >
                  <div>
                    <RadioGroupItem value="estudiante" id="estudiante" className="peer sr-only" data-testid="radio-estudiante" />
                    <Label
                      htmlFor="estudiante"
                      className="flex flex-col items-center justify-center rounded-xl border-2 border-muted bg-white p-4 hover:bg-primary/5 peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/10 cursor-pointer transition-all"
                    >
                      <GraduationCap className="mb-2 h-7 w-7 text-primary" />
                      <span className="font-bold text-sm">Estudiante</span>
                    </Label>
                  </div>
                  <div>
                    <RadioGroupItem value="profesor" id="profesor" className="peer sr-only" data-testid="radio-profesor" />
                    <Label
                      htmlFor="profesor"
                      className="flex flex-col items-center justify-center rounded-xl border-2 border-muted bg-white p-4 hover:bg-secondary/5 peer-data-[state=checked]:border-secondary peer-data-[state=checked]:bg-secondary/10 cursor-pointer transition-all"
                    >
                      <BookOpen className="mb-2 h-7 w-7 text-secondary" />
                      <span className="font-bold text-sm">Profesor</span>
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              {/* Full name */}
              <div className="space-y-2">
                <Label htmlFor="fullName" className="text-sm font-bold text-foreground flex items-center gap-1.5">
                  <User size={14} className="text-primary" />
                  Nombre completo
                </Label>
                <Input
                  id="fullName"
                  placeholder="Ej: María García López"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="h-11 border-2 border-primary/20 focus-visible:ring-primary bg-white"
                  required
                  data-testid="input-fullname"
                />
                {fullName.trim().length > 0 && fullName.trim().length < 3 && (
                  <p className="text-xs text-destructive">Ingresa tu nombre y apellido completo</p>
                )}
              </div>

              {/* Student-only fields */}
              <AnimatePresence>
                {isEstudiante && (
                  <motion.div
                    key="student-fields"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-4 overflow-hidden"
                  >
                    <div className="space-y-2">
                      <Label htmlFor="codigo" className="text-sm font-bold text-foreground flex items-center gap-1.5">
                        <Hash size={14} className="text-primary" />
                        Código de estudiante
                      </Label>
                      <Input
                        id="codigo"
                        placeholder="Ej: 2024-001"
                        value={codigo}
                        onChange={(e) => setCodigo(e.target.value)}
                        className="h-11 border-2 border-primary/20 focus-visible:ring-primary bg-white"
                        required={isEstudiante}
                        data-testid="input-codigo"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-bold text-foreground flex items-center gap-1.5">
                        <School size={14} className="text-primary" />
                        Curso
                      </Label>
                      <Select value={curso} onValueChange={setCurso}>
                        <SelectTrigger
                          className="h-11 border-2 border-primary/20 focus:ring-primary bg-white"
                          data-testid="select-curso"
                        >
                          <SelectValue placeholder="Selecciona tu curso" />
                        </SelectTrigger>
                        <SelectContent>
                          {CURSOS.map((c) => (
                            <SelectItem key={c} value={c} data-testid={`option-curso-${c}`}>
                              {c} Grado
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <Button
                type="submit"
                className="w-full h-13 text-base font-bold shadow-lg shadow-primary/20 transition-transform active:scale-95 mt-2"
                disabled={!isFormValid || isLoading}
                data-testid="button-submit"
              >
                {isLoading ? "Ingresando..." : isEstudiante ? "¡Empezar Aventura!" : "Entrar al Panel"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
