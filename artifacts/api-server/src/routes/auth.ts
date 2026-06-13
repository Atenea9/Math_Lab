import { Router } from "express";
import { LoginBody } from "@workspace/api-zod";

const router = Router();

const VALID_ROLES = ["estudiante", "profesor"] as const;

router.post("/auth/login", (req, res) => {
  const parsed = LoginBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Datos de login inválidos" });
    return;
  }
  const { username, role, codigo, curso } = parsed.data;
  if (!VALID_ROLES.includes(role as (typeof VALID_ROLES)[number])) {
    res.status(400).json({ error: "Rol inválido" });
    return;
  }
  if (role === "estudiante") {
    if (!codigo || !codigo.trim()) {
      res.status(400).json({ error: "El código es requerido para estudiantes" });
      return;
    }
    if (!curso) {
      res.status(400).json({ error: "El curso es requerido para estudiantes" });
      return;
    }
  }
  const user = {
    id: `${role}-${username.trim().toLowerCase().replace(/\s+/g, "-")}`,
    username: username.trim(),
    role,
    ...(codigo ? { codigo: codigo.trim() } : {}),
    ...(curso ? { curso } : {}),
  };
  res.cookie("user_session", JSON.stringify(user), {
    httpOnly: false,
    maxAge: 24 * 60 * 60 * 1000,
    sameSite: "lax",
  });
  res.json(user);
});

router.get("/auth/me", (req, res) => {
  const cookieVal = req.cookies?.user_session;
  if (!cookieVal) {
    res.status(401).json({ error: "No autenticado" });
    return;
  }
  try {
    const user = JSON.parse(cookieVal);
    res.json(user);
  } catch {
    res.status(401).json({ error: "Sesión inválida" });
  }
});

router.post("/auth/logout", (_req, res) => {
  res.clearCookie("user_session");
  res.json({ success: true });
});

export default router;
