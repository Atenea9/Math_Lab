import { Router } from "express";
import { questions, sampleQuestions, TOPICS } from "../data/questions";

const router = Router();

router.get("/questions", (req, res) => {
  const { topic, count, tipo } = req.query as { topic?: string; count?: string; tipo?: string };

  if (!topic && !count && !tipo) {
    res.json(questions);
    return;
  }

  const n = count ? parseInt(count, 10) : undefined;
  if (n !== undefined && (isNaN(n) || n < 1)) {
    res.status(400).json({ error: "Parámetro count inválido" });
    return;
  }

  if (topic && !Object.values(TOPICS).includes(topic as any)) {
    res.status(400).json({ error: "Tema no reconocido" });
    return;
  }

  if (tipo && tipo !== "operacion" && tipo !== "contexto") {
    res.status(400).json({ error: "Tipo no reconocido" });
    return;
  }

  const result = sampleQuestions(n ?? questions.length, topic, tipo);
  res.json(result);
});

export default router;
