import { GRAMMAR as RAW } from "./datasample.js";

export type Grammar = {
  id: string;
  pattern: string;
  meaningVi: string;
  structure: string;
  explanationVi: string;
  examples: { ja: string; kana: string; vi: string }[];
  mistake: string;
  confusable: string;
  exercises: { question: string; vi: string; options: string[]; answer: string; explain: string }[];
  level: string;
  source: string;
  license: string;
  reviewStatus: string;
};

export const GRAMMAR: Grammar[] = RAW;
