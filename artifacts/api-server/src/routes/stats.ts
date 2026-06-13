import { Router } from "express";
import { db, resultsTable } from "@workspace/db";

const router = Router();

router.get("/stats/summary", async (req, res) => {
  try {
    const rows = await db.select().from(resultsTable);

    if (rows.length === 0) {
      res.json({
        total_students: 0,
        average_score: 0,
        top_failing_topics: [],
        score_distribution: [
          { range: "0-49", count: 0 },
          { range: "50-69", count: 0 },
          { range: "70-89", count: 0 },
          { range: "90-100", count: 0 },
        ],
      });
      return;
    }

    const totalStudents = rows.length;
    const averageScore = Math.round(rows.reduce((sum, r) => sum + r.score, 0) / totalStudents);

    const topicCounts: Record<string, number> = {};
    for (const row of rows) {
      const topics = JSON.parse(row.topics_to_reinforce) as string[];
      for (const topic of topics) {
        topicCounts[topic] = (topicCounts[topic] ?? 0) + 1;
      }
    }
    const topFailingTopics = Object.entries(topicCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([topic]) => topic);

    const scoreDistribution = [
      { range: "0-49", count: rows.filter((r) => r.score < 50).length },
      { range: "50-69", count: rows.filter((r) => r.score >= 50 && r.score < 70).length },
      { range: "70-89", count: rows.filter((r) => r.score >= 70 && r.score < 90).length },
      { range: "90-100", count: rows.filter((r) => r.score >= 90).length },
    ];

    res.json({
      total_students: totalStudents,
      average_score: averageScore,
      top_failing_topics: topFailingTopics,
      score_distribution: scoreDistribution,
    });
  } catch (err) {
    req.log.error({ err }, "Error fetching stats");
    res.status(500).json({ error: "Error al obtener estadísticas" });
  }
});

export default router;
