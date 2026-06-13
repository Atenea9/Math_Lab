import { Router } from "express";
import { questions } from "../data/questions";

const router = Router();

router.get("/questions", (_req, res) => {
  res.json(questions);
});

export default router;
