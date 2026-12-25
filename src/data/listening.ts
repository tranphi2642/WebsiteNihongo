import { LISTENING as RAW } from "./datasample.js";

export type Question = { question: string; vi?: string; options: string[]; answer: string; explain: string };
export type Line = { speaker: string; text: string; vi: string };
export type Listening = {
  id: string;
  title: string;
  kind: string;
  lines: Line[];
  questions: Question[];
  level: string;
  source: string;
  license: string;
  reviewStatus: string;
};

export const LISTENING: Listening[] = RAW;
