export interface Question {
  id: number;
  enunciado: string;
  opciones: string[];
  respuesta_correcta: string;
  tema_asociado: string;
}

export const TOPICS = {
  SUMA: "Suma de números enteros",
  RESTA: "Resta de números enteros",
  MULTIPLICACION: "Multiplicación de números enteros",
  DIVISION: "División de números enteros",
} as const;

export type TopicKey = keyof typeof TOPICS;
export type TopicValue = (typeof TOPICS)[TopicKey];

export const questions: Question[] = [
  // ── SUMA (12) ──────────────────────────────────────────────────────────────
  {
    id: 1,
    enunciado: "¿Cuánto es (-5) + 3?",
    opciones: ["-8", "-2", "2", "8"],
    respuesta_correcta: "-2",
    tema_asociado: TOPICS.SUMA,
  },
  {
    id: 2,
    enunciado: "¿Cuánto es (-7) + (-4)?",
    opciones: ["-11", "-3", "3", "11"],
    respuesta_correcta: "-11",
    tema_asociado: TOPICS.SUMA,
  },
  {
    id: 3,
    enunciado: "¿Cuánto es 8 + (-12)?",
    opciones: ["-4", "4", "-20", "20"],
    respuesta_correcta: "-4",
    tema_asociado: TOPICS.SUMA,
  },
  {
    id: 4,
    enunciado: "¿Cuánto es (-15) + 15?",
    opciones: ["-30", "30", "0", "-15"],
    respuesta_correcta: "0",
    tema_asociado: TOPICS.SUMA,
  },
  {
    id: 5,
    enunciado: "¿Cuánto es 6 + (-2)?",
    opciones: ["8", "4", "-4", "-8"],
    respuesta_correcta: "4",
    tema_asociado: TOPICS.SUMA,
  },
  {
    id: 6,
    enunciado: "¿Cuánto es (-3) + (-9)?",
    opciones: ["-12", "-6", "6", "12"],
    respuesta_correcta: "-12",
    tema_asociado: TOPICS.SUMA,
  },
  {
    id: 7,
    enunciado: "¿Cuánto es (-10) + 4?",
    opciones: ["14", "-14", "-6", "6"],
    respuesta_correcta: "-6",
    tema_asociado: TOPICS.SUMA,
  },
  {
    id: 8,
    enunciado: "¿Cuánto es 7 + (-7)?",
    opciones: ["14", "-14", "0", "7"],
    respuesta_correcta: "0",
    tema_asociado: TOPICS.SUMA,
  },
  {
    id: 9,
    enunciado: "¿Cuánto es (-20) + 8?",
    opciones: ["-12", "12", "-28", "28"],
    respuesta_correcta: "-12",
    tema_asociado: TOPICS.SUMA,
  },
  {
    id: 10,
    enunciado: "¿Cuánto es (-4) + 10?",
    opciones: ["-14", "14", "6", "-6"],
    respuesta_correcta: "6",
    tema_asociado: TOPICS.SUMA,
  },
  {
    id: 11,
    enunciado: "¿Cuánto es 0 + (-5)?",
    opciones: ["5", "-5", "0", "-10"],
    respuesta_correcta: "-5",
    tema_asociado: TOPICS.SUMA,
  },
  {
    id: 12,
    enunciado: "En un juego, Juan tiene -8 puntos y gana 13 puntos más. ¿Cuál es su puntaje final?",
    opciones: ["-5", "5", "21", "-21"],
    respuesta_correcta: "5",
    tema_asociado: TOPICS.SUMA,
  },

  // ── RESTA (13) ─────────────────────────────────────────────────────────────
  {
    id: 13,
    enunciado: "¿Cuánto es 8 - (-3)?",
    opciones: ["5", "11", "-5", "-11"],
    respuesta_correcta: "11",
    tema_asociado: TOPICS.RESTA,
  },
  {
    id: 14,
    enunciado: "¿Cuánto es (-6) - 2?",
    opciones: ["-4", "-8", "4", "8"],
    respuesta_correcta: "-8",
    tema_asociado: TOPICS.RESTA,
  },
  {
    id: 15,
    enunciado: "¿Cuánto es (-5) - (-5)?",
    opciones: ["-10", "10", "0", "-5"],
    respuesta_correcta: "0",
    tema_asociado: TOPICS.RESTA,
  },
  {
    id: 16,
    enunciado: "¿Cuánto es 10 - (-4)?",
    opciones: ["6", "14", "-6", "-14"],
    respuesta_correcta: "14",
    tema_asociado: TOPICS.RESTA,
  },
  {
    id: 17,
    enunciado: "¿Cuánto es (-3) - 7?",
    opciones: ["4", "-4", "-10", "10"],
    respuesta_correcta: "-10",
    tema_asociado: TOPICS.RESTA,
  },
  {
    id: 18,
    enunciado: "¿Cuánto es 0 - (-8)?",
    opciones: ["-8", "8", "0", "16"],
    respuesta_correcta: "8",
    tema_asociado: TOPICS.RESTA,
  },
  {
    id: 19,
    enunciado: "¿Cuánto es (-12) - (-6)?",
    opciones: ["-18", "18", "-6", "6"],
    respuesta_correcta: "-6",
    tema_asociado: TOPICS.RESTA,
  },
  {
    id: 20,
    enunciado: "¿Cuánto es 15 - (-5)?",
    opciones: ["10", "20", "-10", "-20"],
    respuesta_correcta: "20",
    tema_asociado: TOPICS.RESTA,
  },
  {
    id: 21,
    enunciado: "¿Cuánto es (-7) - (-3)?",
    opciones: ["-10", "10", "-4", "4"],
    respuesta_correcta: "-4",
    tema_asociado: TOPICS.RESTA,
  },
  {
    id: 22,
    enunciado: "¿Cuánto es 4 - 9?",
    opciones: ["13", "-13", "5", "-5"],
    respuesta_correcta: "-5",
    tema_asociado: TOPICS.RESTA,
  },
  {
    id: 23,
    enunciado: "¿Cuánto es (-2) - (-10)?",
    opciones: ["-12", "12", "-8", "8"],
    respuesta_correcta: "8",
    tema_asociado: TOPICS.RESTA,
  },
  {
    id: 24,
    enunciado: "¿Cuánto es (-1) - 1?",
    opciones: ["0", "-2", "2", "-1"],
    respuesta_correcta: "-2",
    tema_asociado: TOPICS.RESTA,
  },
  {
    id: 25,
    enunciado: "La temperatura era -3°C y bajó 7 grados más. ¿Cuál es la temperatura final?",
    opciones: ["4°C", "-4°C", "10°C", "-10°C"],
    respuesta_correcta: "-10°C",
    tema_asociado: TOPICS.RESTA,
  },

  // ── MULTIPLICACIÓN (13) ───────────────────────────────────────────────────
  {
    id: 26,
    enunciado: "¿Cuánto es (-4) × (-3)?",
    opciones: ["-12", "12", "-7", "7"],
    respuesta_correcta: "12",
    tema_asociado: TOPICS.MULTIPLICACION,
  },
  {
    id: 27,
    enunciado: "¿Cuánto es 5 × (-6)?",
    opciones: ["30", "-30", "11", "-11"],
    respuesta_correcta: "-30",
    tema_asociado: TOPICS.MULTIPLICACION,
  },
  {
    id: 28,
    enunciado: "¿Cuánto es (-7) × 2?",
    opciones: ["14", "-14", "-9", "9"],
    respuesta_correcta: "-14",
    tema_asociado: TOPICS.MULTIPLICACION,
  },
  {
    id: 29,
    enunciado: "¿Cuánto es (-3) × (-3)?",
    opciones: ["-9", "9", "-6", "6"],
    respuesta_correcta: "9",
    tema_asociado: TOPICS.MULTIPLICACION,
  },
  {
    id: 30,
    enunciado: "¿Cuánto es 8 × (-1)?",
    opciones: ["8", "-8", "0", "-9"],
    respuesta_correcta: "-8",
    tema_asociado: TOPICS.MULTIPLICACION,
  },
  {
    id: 31,
    enunciado: "¿Cuánto es (-2) × (-5)?",
    opciones: ["-10", "10", "-7", "7"],
    respuesta_correcta: "10",
    tema_asociado: TOPICS.MULTIPLICACION,
  },
  {
    id: 32,
    enunciado: "¿Cuánto es (-6) × 0?",
    opciones: ["6", "-6", "0", "1"],
    respuesta_correcta: "0",
    tema_asociado: TOPICS.MULTIPLICACION,
  },
  {
    id: 33,
    enunciado: "¿Cuánto es 4 × (-9)?",
    opciones: ["-36", "36", "-13", "13"],
    respuesta_correcta: "-36",
    tema_asociado: TOPICS.MULTIPLICACION,
  },
  {
    id: 34,
    enunciado: "¿Cuánto es (-5) × (-4)?",
    opciones: ["-20", "20", "-9", "9"],
    respuesta_correcta: "20",
    tema_asociado: TOPICS.MULTIPLICACION,
  },
  {
    id: 35,
    enunciado: "¿Cuánto es (-3) × 7?",
    opciones: ["21", "-21", "10", "-10"],
    respuesta_correcta: "-21",
    tema_asociado: TOPICS.MULTIPLICACION,
  },
  {
    id: 36,
    enunciado: "¿Cuánto es 2 × (-8)?",
    opciones: ["16", "-16", "-6", "6"],
    respuesta_correcta: "-16",
    tema_asociado: TOPICS.MULTIPLICACION,
  },
  {
    id: 37,
    enunciado: "¿Cuánto es (-1) × (-1)?",
    opciones: ["-1", "1", "0", "2"],
    respuesta_correcta: "1",
    tema_asociado: TOPICS.MULTIPLICACION,
  },
  {
    id: 38,
    enunciado: "Un submarino baja 6 metros por minuto durante 5 minutos. ¿Cuánto bajó en total? (negativo = abajo)",
    opciones: ["30 m", "-30 m", "11 m", "-11 m"],
    respuesta_correcta: "-30 m",
    tema_asociado: TOPICS.MULTIPLICACION,
  },

  // ── DIVISIÓN (12) ─────────────────────────────────────────────────────────
  {
    id: 39,
    enunciado: "¿Cuánto es (-20) ÷ (-4)?",
    opciones: ["-5", "5", "-80", "80"],
    respuesta_correcta: "5",
    tema_asociado: TOPICS.DIVISION,
  },
  {
    id: 40,
    enunciado: "¿Cuánto es 18 ÷ (-3)?",
    opciones: ["6", "-6", "54", "-54"],
    respuesta_correcta: "-6",
    tema_asociado: TOPICS.DIVISION,
  },
  {
    id: 41,
    enunciado: "¿Cuánto es (-36) ÷ 9?",
    opciones: ["4", "-4", "-27", "27"],
    respuesta_correcta: "-4",
    tema_asociado: TOPICS.DIVISION,
  },
  {
    id: 42,
    enunciado: "¿Cuánto es (-15) ÷ (-5)?",
    opciones: ["-3", "3", "-10", "10"],
    respuesta_correcta: "3",
    tema_asociado: TOPICS.DIVISION,
  },
  {
    id: 43,
    enunciado: "¿Cuánto es 24 ÷ (-6)?",
    opciones: ["4", "-4", "18", "-18"],
    respuesta_correcta: "-4",
    tema_asociado: TOPICS.DIVISION,
  },
  {
    id: 44,
    enunciado: "¿Cuánto es (-48) ÷ (-8)?",
    opciones: ["-6", "6", "-40", "40"],
    respuesta_correcta: "6",
    tema_asociado: TOPICS.DIVISION,
  },
  {
    id: 45,
    enunciado: "¿Cuánto es (-30) ÷ 6?",
    opciones: ["5", "-5", "24", "-24"],
    respuesta_correcta: "-5",
    tema_asociado: TOPICS.DIVISION,
  },
  {
    id: 46,
    enunciado: "¿Cuánto es 0 ÷ (-7)?",
    opciones: ["-7", "7", "0", "1"],
    respuesta_correcta: "0",
    tema_asociado: TOPICS.DIVISION,
  },
  {
    id: 47,
    enunciado: "¿Cuánto es (-28) ÷ 7?",
    opciones: ["4", "-4", "-21", "21"],
    respuesta_correcta: "-4",
    tema_asociado: TOPICS.DIVISION,
  },
  {
    id: 48,
    enunciado: "¿Cuánto es (-42) ÷ (-6)?",
    opciones: ["-7", "7", "-48", "48"],
    respuesta_correcta: "7",
    tema_asociado: TOPICS.DIVISION,
  },
  {
    id: 49,
    enunciado: "¿Cuánto es 45 ÷ (-9)?",
    opciones: ["5", "-5", "36", "-36"],
    respuesta_correcta: "-5",
    tema_asociado: TOPICS.DIVISION,
  },
  {
    id: 50,
    enunciado: "Si repartes -56 puntos entre 8 jugadores de igual manera, ¿cuántos puntos recibe cada jugador?",
    opciones: ["-7", "7", "-48", "63"],
    respuesta_correcta: "-7",
    tema_asociado: TOPICS.DIVISION,
  },
];

/** Returns a random subset of `count` questions. Optionally filtered by topic. */
export function sampleQuestions(count: number, topic?: string): Question[] {
  const pool = topic ? questions.filter((q) => q.tema_asociado === topic) : questions;
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}
