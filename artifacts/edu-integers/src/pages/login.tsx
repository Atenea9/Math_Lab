import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { LoginInputRole } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { motion } from "framer-motion";
import { BookOpen, GraduationCap, Gamepad2 } from "lucide-react";

export default function Login() {
  const { login, isLoading } = useAuth();
  const [username, setUsername] = useState("");
  const [role, setRole] = useState<LoginInputRole>("estudiante");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) return;
    login(username, role);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-blue-50/50 p-4 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-[20%] right-[10%] w-[20%] h-[20%] bg-accent/20 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, type: "spring", bounce: 0.4 }}
      >
        <Card className="w-full max-w-md shadow-xl border-primary/20 bg-white/90 backdrop-blur-sm">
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
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="username" className="text-sm font-bold text-foreground">
                  Tu Nombre
                </Label>
                <Input
                  id="username"
                  placeholder="Ej: Alex"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="h-12 text-lg border-2 border-primary/20 focus-visible:ring-primary bg-white"
                  required
                />
              </div>

              <div className="space-y-3">
                <Label className="text-sm font-bold text-foreground">Selecciona tu rol</Label>
                <RadioGroup 
                  value={role} 
                  onValueChange={(val) => setRole(val as LoginInputRole)}
                  className="grid grid-cols-2 gap-4"
                >
                  <div>
                    <RadioGroupItem value="estudiante" id="estudiante" className="peer sr-only" />
                    <Label
                      htmlFor="estudiante"
                      className="flex flex-col items-center justify-between rounded-xl border-2 border-muted bg-white p-4 hover:bg-primary/5 peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/10 cursor-pointer transition-all"
                    >
                      <GraduationCap className="mb-2 h-8 w-8 text-primary" />
                      <span className="font-bold">Estudiante</span>
                    </Label>
                  </div>
                  <div>
                    <RadioGroupItem value="profesor" id="profesor" className="peer sr-only" />
                    <Label
                      htmlFor="profesor"
                      className="flex flex-col items-center justify-between rounded-xl border-2 border-muted bg-white p-4 hover:bg-secondary/5 peer-data-[state=checked]:border-secondary peer-data-[state=checked]:bg-secondary/10 cursor-pointer transition-all"
                    >
                      <BookOpen className="mb-2 h-8 w-8 text-secondary" />
                      <span className="font-bold">Profesor</span>
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <Button 
                type="submit" 
                className="w-full h-14 text-lg font-bold shadow-lg shadow-primary/20 transition-transform active:scale-95"
                disabled={!username.trim() || isLoading}
              >
                {isLoading ? "Cargando..." : "¡Empezar Aventura!"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
