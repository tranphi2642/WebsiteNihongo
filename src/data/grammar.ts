import { GRAMMAR as RAW } from "./datasample.js";

export type Grammar = {
  id: string;
  pattern: string;
  meaningVi: string;
  explanationVi: string;
  exampleKana: string;
  exampleJa: string;
  exampleVi: string;
  level: string;
  source: string;
  license: string;
  reviewStatus: string;
};

export const GRAMMAR: Grammar[] = RAW;
