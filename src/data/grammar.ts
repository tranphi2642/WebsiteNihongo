import { GRAMMAR as RAW } from "./datasample.js";
import type { Question } from "./listening.ts";

export type Grammar = {
  id: string;
  pattern: string;
  meaningVi: string;
  structure: string;
  explanationVi: string;
  examples: { ja: string; kana: string; vi: string }[];
  mistake: string;
  confusable: string;
  exercises: Question[];
  level: string;
  source: string;
  license: string;
  reviewStatus: string;
};

export const GRAMMAR: Grammar[] = RAW;
