import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { AuthUser, useLogin, useLogout, LoginInputRole } from "@workspace/api-client-react";
import { useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";

interface AuthContextType {
  user: AuthUser | null;
  isLoading: boolean;
  login: (username: string, role: LoginInputRole) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });
  const [isLoading, setIsLoading] = useState(false);
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const loginMutation = useLogin();
  const logoutMutation = useLogout();

  const login = async (username: string, role: LoginInputRole) => {
    setIsLoading(true);
    try {
      const res = await loginMutation.mutateAsync({ data: { username, role } });
      setUser(res);
      localStorage.setItem("user", JSON.stringify(res));
      setLocation(role === "estudiante" ? "/student" : "/teacher");
      toast({
        title: "¡Bienvenido/a!",
        description: `Has iniciado sesión como ${role}.`,
      });
    } catch (err) {
      toast({
        title: "Error",
        description: "No se pudo iniciar sesión. Intenta de nuevo.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      await logoutMutation.mutateAsync({});
    } finally {
      setUser(null);
      localStorage.removeItem("user");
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
