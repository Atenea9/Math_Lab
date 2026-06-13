import { createContext, useContext, useState, ReactNode } from "react";
import { AuthUser, useLogin, useLogout, LoginInputRole } from "@workspace/api-client-react";
import { useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";

interface AuthContextType {
  user: AuthUser | null;
  isLoading: boolean;
  login: (username: string, role: LoginInputRole, codigo?: string, curso?: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => {
    const saved = localStorage.getItem("mathlab_user");
    return saved ? JSON.parse(saved) : null;
  });
  const [isLoading, setIsLoading] = useState(false);
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const loginMutation = useLogin();
  const logoutMutation = useLogout();

  const login = async (username: string, role: LoginInputRole, codigo?: string, curso?: string) => {
    setIsLoading(true);
    try {
      const res = await loginMutation.mutateAsync({
        data: {
          username,
          role,
          ...(codigo ? { codigo } : {}),
          ...(curso ? { curso: curso as "Sexto" | "Septimo" | "Octavo" } : {}),
        },
      });
      setUser(res);
      localStorage.setItem("mathlab_user", JSON.stringify(res));
      setLocation(role === "estudiante" ? "/student" : "/teacher");
      toast({
        title: "¡Bienvenido/a!",
        description: role === "estudiante"
          ? `Hola ${res.username}, curso ${res.curso}`
          : `Hola ${res.username}, bienvenido al panel del profesor`,
      });
    } catch {
      toast({
        title: "Error al ingresar",
        description: "Verifica que todos los campos estén completos e intenta de nuevo.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      await logoutMutation.mutateAsync(undefined as unknown as void);
    } finally {
      setUser(null);
      localStorage.removeItem("mathlab_user");
      setLocation("/");
    }
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
