import { Router } from "express";
import { questions, sampleQuestions, TOPICS } from "../data/questions";

const router = Router();

router.get("/questions", (req, res) => {
  const { topic, count } = req.query as { topic?: string; count?: string };

  if (!topic && !count) {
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

  const result = sampleQuestions(n ?? questions.length, topic);
  res.json(result);
});

export default router;
