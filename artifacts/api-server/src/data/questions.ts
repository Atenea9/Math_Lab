export interface Question {
  id: number;
  enunciado: string;
  opciones: string[];
  respuesta_correcta: string;
  tema_asociado: string;
}

export const questions: Question[] = [
  {
    id: 1,
    enunciado: "¿Cuánto es (-5) + 3?",
    opciones: ["-8", "-2", "2", "8"],
    respuesta_correcta: "-2",
    tema_asociado: "Suma de números con distinto signo",
  },
  {
    id: 2,
    enunciado: "¿Cuánto es (-7) + (-4)?",
    opciones: ["-11", "-3", "3", "11"],
    respuesta_correcta: "-11",
    tema_asociado: "Suma de números negativos",
  },
  {
    id: 3,
    enunciado: "¿Cuánto es 8 - (-3)?",
    opciones: ["5", "11", "-5", "-11"],
    respuesta_correcta: "11",
    tema_asociado: "Resta de números negativos",
  },
  {
    id: 4,
    enunciado: "¿Cuánto es (-6) - 2?",
    opciones: ["-4", "-8", "4", "8"],
    respuesta_correcta: "-8",
    tema_asociado: "Resta de números negativos",
  },
  {
    id: 5,
    enunciado: "¿Cuánto es (-4) × (-3)?",
    opciones: ["-12", "12", "-7", "7"],
    respuesta_correcta: "12",
    tema_asociado: "Ley de signos en multiplicación",
  },
  {
    id: 6,
    enunciado: "¿Cuánto es 5 × (-6)?",
    opciones: ["30", "-30", "11", "-11"],
    respuesta_correcta: "-30",
    tema_asociado: "Ley de signos en multiplicación",
  },
  {
    id: 7,
    enunciado: "¿Cuánto es (-20) ÷ (-4)?",
    opciones: ["-5", "5", "-80", "80"],
    respuesta_correcta: "5",
    tema_asociado: "Ley de signos en división",
  },
  {
    id: 8,
    enunciado: "¿Cuánto es 18 ÷ (-3)?",
    opciones: ["6", "-6", "54", "-54"],
    respuesta_correcta: "-6",
    tema_asociado: "Ley de signos en división",
  },
  {
    id: 9,
    enunciado: "¿Cuánto es (-2) + (-3) + 10?",
    opciones: ["5", "-5", "15", "-15"],
    respuesta_correcta: "5",
    tema_asociado: "Suma de varios números enteros",
  },
  {
    id: 10,
    enunciado: "En una ciudad la temperatura era -3°C y bajó 7 grados más. ¿Cuál es la temperatura final?",
    opciones: ["-10°C", "-4°C", "4°C", "10°C"],
    respuesta_correcta: "-10°C",
    tema_asociado: "Problemas de contexto con enteros",
  },
];
