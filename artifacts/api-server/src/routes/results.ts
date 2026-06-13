import { Router } from "express";
import { db, resultsTable } from "@workspace/db";
import { desc } from "drizzle-orm";
import { questions } from "../data/questions";

const router = Router();

router.get("/results", async (req, res) => {
  try {
    const rows = await db.select().from(resultsTable).orderBy(desc(resultsTable.submitted_at));
    const results = rows.map((r) => ({
      id: r.id,
      student_name: r.student_name,
      score: r.score,
      total: r.total,
      topics_to_reinforce: JSON.parse(r.topics_to_reinforce) as string[],
      submitted_at: r.submitted_at.toISOString(),
    }));
    res.json(results);
  } catch (err) {
    req.log.error({ err }, "Error fetching results");
    res.status(500).json({ error: "Error al obtener resultados" });
  }
});

router.post("/results", async (req, res) => {
  const { student_name, answers, mode } = req.body as {
    student_name: string;
    answers: { question_id: number; selected_option: string }[];
    mode?: "practice" | "game" | "evaluation";
  };

  if (!student_name || !Array.isArray(answers)) {
    res.status(400).json({ error: "Datos inválidos" });
    return;
  }

  let correct = 0;
  const topicsToReinforce: string[] = [];

  for (const answer of answers) {
    const question = questions.find((q) => q.id === answer.question_id);
    if (!question) continue;
    if (answer.selected_option === question.respuesta_correcta) {
      correct++;
    } else {
      if (!topicsToReinforce.includes(question.tema_asociado)) {
        topicsToReinforce.push(question.tema_asociado);
      }
    }
  }

  const total = answers.length;
  const scoreOutOf100 = total > 0 ? Math.round((correct / total) * 100) : 0;

  let feedback: string;
  if (topicsToReinforce.length === 0) {
    feedback = `¡Excelente! Obtuviste ${scoreOutOf100}/100. ¡Dominas todos los temas trabajados!`;
  } else {
    const topicList = topicsToReinforce.map((t, i) => `${i + 1}. ${t}`).join(". ");
    feedback = `Obtuviste ${scoreOutOf100}/100. Debes reforzar: ${topicList}.`;
  }

  // Only persist evaluation and game results (not practice)
  if (mode === "evaluation" || mode === "game" || mode === undefined) {
    try {
      await db.insert(resultsTable).values({
        student_name,
        score: scoreOutOf100,
        total,
        topics_to_reinforce: JSON.stringify(topicsToReinforce),
      });
    } catch (err) {
      req.log.error({ err }, "Error saving result");
      res.status(500).json({ error: "Error al guardar resultado" });
      return;
    }
  }

  res.json({
    student_name,
    score: scoreOutOf100,
    total,
    feedback,
    topics_to_reinforce: topicsToReinforce,
  });
});

export default router;
