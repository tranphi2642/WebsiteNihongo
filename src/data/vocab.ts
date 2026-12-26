import { VOCAB as RAW } from "./datasample.js";

export type Vocab = {
  id: string;
  lemma: string;
  reading: string;
  romaji: string;
  pos: string;
  meaningVi: string;
  exampleJa: string;
  exampleVi: string;
  level: string;
};

export const VOCAB: Vocab[] = RAW;
